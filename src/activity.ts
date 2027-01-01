import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { resolveTranscriptPath, safeConversationId, sanitizeTitleText } from "./summary";

export interface RunningTool {
  name: string;
  rawName: string;
  target?: string;
}

export interface ToolCount {
  name: string;
  count: number;
}

export type StepStatus = "pending" | "in_progress" | "done" | "skipped" | "failed";

export interface StepItem {
  title: string;
  status: StepStatus;
}

export interface StepsProgress {
  done: number;
  total: number;
  current?: string;
  items: StepItem[];
}

export type SubagentStatus = "running" | "completed" | "failed";

export interface SubagentActivity {
  id?: string;
  role: string;
  typeName?: string;
  prompt?: string;
  title: string;
  status: SubagentStatus;
  model?: string;
  startedAtMs?: number;
  endedAtMs?: number;
  totalTokens?: number;
  inCurrentTurn?: boolean;
}

export interface ActivitySnapshot {
  runningTools: RunningTool[];
  completedTools: ToolCount[];
  skills: string[];
  mcps: string[];
  steps: StepsProgress | null;
  subagents: SubagentActivity[];
}

export type ToolsScope = "turn" | "session";

export interface CollectActivityOptions {
  homedir?: string;
  brainDir?: string;
  agentState?: string;
  knownMcpServers?: string[];
  toolsScope?: ToolsScope;
  runningSubagentNames?: readonly string[];
  maxBytes?: number;
  prefixCacheDir?: string;
}

interface RawToolCall {
  name?: unknown;
  args?: Record<string, unknown>;
}

const defaultMaxBytes = 2 * 1024 * 1024;
const subagentInitialTailBytes = 64 * 1024;
const subagentMaxBytes = 256 * 1024;
const maxTruncatedStatusBytes = 512 * 1024;
const prefixChunkBytes = 512 * 1024;
const maxPrefixScanBytes = 24 * 1024 * 1024;
const maxEnrichedSubagents = 16;
const maxEnrichedSubagentFiles = 6;
const createdAtRegex = /"created_at"\s*:\s*"([^"]+)"/;

function parseIsoMs(raw: unknown): number | undefined {
  if (typeof raw !== "string" || raw.trim() === "") return undefined;
  const ms = Date.parse(raw);
  return Number.isFinite(ms) ? ms : undefined;
}

function extractCreatedAtMs(line: string, head: string = line.slice(0, 260)): number | undefined {
  const m = head.match(createdAtRegex);
  if (m) return parseIsoMs(m[1]);
  if (line.length <= head.length) return undefined;
  const idx = line.indexOf('"created_at"', Math.max(0, head.length - 16));
  if (idx < 0 || idx > 4096) return undefined;
  const tailMatch = line.slice(idx, idx + 80).match(createdAtRegex);
  return tailMatch ? parseIsoMs(tailMatch[1]) : undefined;
}

function isGenericError(head: string): boolean {
  return /"status"\s*:\s*"(?:ERROR|INVALID)"/.test(head);
}

function shortenPathsInText(text: string): string {
  return text.replace(/(?:~|\/[A-Za-z0-9._-]+)(?:\/[A-Za-z0-9._-]+)+/g, match => {
    const base = path.basename(match);
    return base || match;
  });
}

const genericSubagentRoles = new Set([
  "research",
  "self",
  "worker",
  "agent",
  "subagent",
  "swarm",
  "default",
  "helper"
]);

export function isGenericSubagentRole(role: string): boolean {
  const clean = role.trim().toLowerCase();
  return clean === "" || genericSubagentRoles.has(clean);
}

const genericPromptHeadings = new Set([
  "goal",
  "task",
  "objective",
  "context",
  "background",
  "instructions",
  "overview",
  "summary",
  "prompt",
  "requirements",
  "scope",
  "目标",
  "任务",
  "背景",
  "说明",
  "要求",
  "概览"
]);

function stripHeadingSyntax(line: string): string {
  return line.replace(/^#{1,4}\s+/, "").replace(/[:：]\s*$/, "").trim();
}

export function extractConcisePromptTitle(prompt: string): string {
  const lines = prompt
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l !== "" && !l.startsWith("```"));
  if (lines.length === 0) return "";
  const heading = lines.find(l => {
    if (!/^#{1,4}\s+\S/.test(l)) return false;
    const text = stripHeadingSyntax(l).toLowerCase();
    return text !== "" && !genericPromptHeadings.has(text);
  });
  const firstMeaningful = lines.find(l => {
    const text = stripHeadingSyntax(l).toLowerCase();
    return text !== "" && !genericPromptHeadings.has(text);
  });
  const raw = heading ? heading.replace(/^#{1,4}\s+/, "") : (firstMeaningful ?? lines[0]).replace(/^#{1,4}\s+/, "");
  let cleaned = shortenPathsInText(raw.replace(/https?:\/\/(?:www\.)?/gi, ""));
  // Strip inline markdown emphasis and code ticks so fallback labels stay readable in the HUD.
  cleaned = cleaned.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");
  // Trim trailing explanation after first sentence delimiter so it reads like a title, not a command script.
  cleaned = cleaned.split(/(?:[。；]|(?:\.\s+|;\s+))/)[0] ?? cleaned;
  cleaned = cleaned
    .replace(/^[-*•]\s+/, "")
    .replace(/^(?:(?:task|goal|objective)\s*:\s*|(?:任务|目标)[：:]\s*)/i, "")
    .replace(/^(?:please\s+|you\s+own\s+|your\s+task\s+is\s+(?:to\s+)?|帮我|请你?|麻烦)/i, "")
    .replace(/^[-*•]\s+/, "");
  return sanitizeTitleText(cleaned);
}

function buildSubagentTitle(role: string, typeName: string, prompt: string): string {
  const cleanRole = sanitizeTitleText(role);
  const cleanType = sanitizeTitleText(typeName);
  if (cleanRole && !genericSubagentRoles.has(cleanRole.toLowerCase())) {
    return cleanRole;
  }
  const promptTitle = extractConcisePromptTitle(prompt);
  return promptTitle || cleanRole || cleanType || "subagent";
}

const aliasSubagentModels = new Set(["inherit", "flash_lite", "flash-lite", "flash", "pro"]);

function needsConcreteSubagentModel(model: string | undefined): boolean {
  const clean = model?.trim().toLowerCase() ?? "";
  return clean === "" || aliasSubagentModels.has(clean);
}

function extractSubagentModelFromTail(transcriptText: string): string | undefined {
  const lines = transcriptText.split("\n");
  for (let i = lines.length - 1; i >= 0; i -= 1) {
    const line = lines[i];
    if (line.length < 10) continue;
    const head = line.slice(0, 260);
    if (!/"type"\s*:\s*"PLANNER_RESPONSE"/.test(head)) continue;
    let entry: { model?: unknown };
    try {
      entry = JSON.parse(line) as { model?: unknown };
    } catch {
      continue;
    }
    if (typeof entry.model === "string" && entry.model.trim() !== "") {
      return entry.model.trim();
    }
  }
  return undefined;
}

function readSubagentModel(filePath: string): string | undefined {
  let fd: number | undefined;
  try {
    fd = fs.openSync(filePath, "r");
    const stat = fs.fstatSync(fd);
    if (stat.size <= 0) return undefined;

    const readTailFromFd = (windowBytes: number): string => {
      const readSize = Math.min(stat.size, windowBytes);
      const startOffset = stat.size - readSize;
      const buf = Buffer.allocUnsafe(readSize);
      const bytesRead = fs.readSync(fd!, buf, 0, readSize, startOffset);
      if (bytesRead <= 0) return "";
      const text = buf.toString("utf8", 0, bytesRead);
      if (startOffset > 0) {
        const nl = text.indexOf("\n");
        return nl >= 0 ? text.slice(nl + 1) : "";
      }
      return text;
    };

    const initialText = readTailFromFd(subagentInitialTailBytes);
    const model = initialText ? extractSubagentModelFromTail(initialText) : undefined;
    if (model !== undefined || stat.size <= subagentInitialTailBytes) {
      return model;
    }
    const widerText = readTailFromFd(subagentMaxBytes);
    return widerText ? extractSubagentModelFromTail(widerText) : undefined;
  } catch {
    return undefined;
  } finally {
    if (fd !== undefined) {
      try {
        fs.closeSync(fd);
      } catch {
        // ignore
      }
    }
  }
}

const friendlyToolNames = new Map<string, string>([
  ["run_command", "Bash"],
  ["read_file", "Read"],
  ["view_file", "Read"],
  ["edit_file", "Edit"],
  ["replace_file_content", "Edit"],
  ["multi_replace_file_content", "Edit"],
  ["write_file", "Write"],
  ["write_to_file", "Write"],
  ["search_web", "WebSearch"],
  ["read_url_content", "WebFetch"],
  ["grep_search", "Grep"],
  ["find_by_name", "Glob"],
  ["list_dir", "List"],
  ["invoke_subagent", "Agent"],
  ["define_subagent", "Agent"],
  ["manage_subagents", "Agent"],
  ["manage_task", "Task"],
  ["ask_question", "Ask"],
  ["run_workflow", "Workflow"],
  ["schedule", "Schedule"],
  ["swarm", "Swarm"],
  ["read_board", "Board"],
  ["post_message", "Post"],
  ["swarm_wait", "SwarmWait"],
  ["send_message", "Msg"],
  ["call_mcp_tool", "MCP"],
  ["list_resources", "MCP:resources"],
  ["read_resource", "MCP:resource"]
]);

const skillPathRegex = /(?:^|[/\\])skills[/\\]([^/\\]+)[/\\]SKILL\.md$/i;

const truncatedMarkerRegex = /\r?\n<truncated \d+ bytes>\s*$/;
const validJsonStringPrefix = /^((?:[^"\\\u0000-\u001f]|\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4}))*)/;

function decodeTruncatedJsonString(trimmed: string): string | null {
  if (!trimmed.startsWith('"')) return null;
  const hasMarker = truncatedMarkerRegex.test(trimmed);
  const body = (hasMarker ? trimmed.replace(truncatedMarkerRegex, "") : trimmed).slice(1);
  if (!hasMarker && body.endsWith('"')) return null;
  const match = body.match(validJsonStringPrefix);
  if (!match || match[1].length === 0) return null;
  try {
    const decoded = JSON.parse(`"${match[1]}"`) as string;
    return decoded.replace(/\uFFFD+$/, "");
  } catch {
    return null;
  }
}

export function decodeArg(value: unknown): unknown {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  if (trimmed === "") return "";
  const first = trimmed[0];
  if (first === '"' || first === "[" || first === "{" || trimmed === "true" || trimmed === "false" || trimmed === "null" || /^-?\d/.test(trimmed)) {
    try {
      return JSON.parse(trimmed);
    } catch {
      if (first === '"') {
        const recovered = decodeTruncatedJsonString(trimmed);
        if (recovered !== null) return recovered;
      }
      return value;
    }
  }
  return value;
}

function stringArg(args: Record<string, unknown> | undefined, keys: string[]): string {
  if (!args) return "";
  for (const key of keys) {
    if (!(key in args)) continue;
    const decoded = decodeArg(args[key]);
    if (typeof decoded === "string" && decoded.trim() !== "") {
      return decoded.trim();
    }
  }
  return "";
}

export function extractMcpServer(
  rawName: string,
  knownServers: readonly string[] = [],
  args?: Record<string, unknown>
): string | null {
  const clean = rawName.replace(/^default_api:/, "");
  if (clean === "call_mcp_tool" || clean === "list_resources" || clean === "read_resource") {
    const server = sanitizeTitleText(stringArg(args, ["ServerName", "server_name", "serverName"]));
    return server || null;
  }
  const doubleUnderscore = clean.match(/^mcp__([^_]+)__.+$/);
  if (doubleUnderscore && doubleUnderscore[1]) {
    return doubleUnderscore[1];
  }
  const singleUnderscore = clean.match(/^mcp_([^_]+)_.+$/);
  if (singleUnderscore && singleUnderscore[1]) {
    return singleUnderscore[1];
  }
  const colonSplit = clean.match(/^([A-Za-z0-9][A-Za-z0-9._-]{0,63}):[A-Za-z0-9._-]+$/);
  if (colonSplit && colonSplit[1] && colonSplit[1] !== "default_api") {
    return colonSplit[1];
  }
  for (const server of knownServers) {
    const normalized = server.replace(/[^A-Za-z0-9]/g, "_");
    if (
      clean.startsWith(`${server}_`) ||
      clean.startsWith(`${server}:`) ||
      clean.startsWith(`${server}.`) ||
      (normalized !== "" && clean.startsWith(`mcp_${normalized}_`)) ||
      (normalized !== "" && clean.startsWith(`${normalized}_`))
    ) {
      return server;
    }
  }
  return null;
}

function compactMcpToolLabel(server: string, tool: string): string {
  const cleanServer = sanitizeTitleText(server);
  const cleanTool = sanitizeTitleText(tool);
  if (!cleanServer) return cleanTool || "MCP";
  if (!cleanTool) return cleanServer;
  const lowTool = cleanTool.toLowerCase();
  const normServer = cleanServer.toLowerCase().replace(/[^a-z0-9]+/g, "_");
  for (const prefix of [`${cleanServer.toLowerCase()}_`, `${cleanServer.toLowerCase()}-`, `${cleanServer.toLowerCase()}:`, `${normServer}_`]) {
    if (prefix.length > 1 && lowTool.startsWith(prefix) && cleanTool.length > prefix.length) {
      return `${cleanServer}:${cleanTool.slice(prefix.length)}`;
    }
  }
  return `${cleanServer}:${cleanTool}`;
}

export function displayToolName(
  rawName: string,
  knownServers: readonly string[] = [],
  args?: Record<string, unknown>
): string {
  const clean = rawName.replace(/^default_api:/, "");
  if (clean === "call_mcp_tool") {
    const server = stringArg(args, ["ServerName", "server_name", "serverName"]);
    const tool = stringArg(args, ["ToolName", "tool_name", "toolName"]);
    if (server || tool) return compactMcpToolLabel(server, tool);
    return "MCP";
  }
  if (clean === "list_resources") {
    const server = sanitizeTitleText(stringArg(args, ["ServerName", "server_name", "serverName"]));
    return server ? `${server}:resources` : "MCP:resources";
  }
  if (clean === "read_resource") {
    const server = sanitizeTitleText(stringArg(args, ["ServerName", "server_name", "serverName"]));
    return server ? `${server}:resource` : "MCP:resource";
  }
  const known = friendlyToolNames.get(clean);
  if (known) return known;
  const mcpServer = extractMcpServer(clean, knownServers, args);
  if (mcpServer) {
    const prefixPatterns = [
      `mcp__${mcpServer}__`,
      `mcp_${mcpServer}_`,
      `${mcpServer}:`,
      `${mcpServer}_`,
      `${mcpServer}.`
    ];
    for (const prefix of prefixPatterns) {
      if (clean.startsWith(prefix) && clean.length > prefix.length) {
        return `${mcpServer}:${clean.slice(prefix.length)}`;
      }
    }
    return mcpServer;
  }
  return clean;
}

function summarizeCommand(commandLine: string): string {
  const clean = sanitizeTitleText(commandLine);
  if (!clean) return "";
  // Drop leading env assignments or cd prefixes so the visible token names the command itself.
  const withoutCd = clean.replace(/^cd\s+\S+\s*&&\s*/, "");
  const firstClause = withoutCd.split(/\s*(?:&&|\|\||;|\|)\s*/)[0] ?? withoutCd;
  const tokens = firstClause.split(/\s+/).filter(Boolean);
  let i = 0;
  while (i < tokens.length && /^[A-Za-z_][A-Za-z0-9_]*=/.test(tokens[i])) {
    i += 1;
  }
  const cmd = tokens[i] ? path.basename(tokens[i]) : "";
  const arg = tokens[i + 1] && !tokens[i + 1].startsWith("-") && !tokens[i + 1].includes("/") ? tokens[i + 1] : "";
  return sanitizeTitleText(arg ? `${cmd} ${arg}` : cmd);
}

export function extractToolTarget(rawName: string, args: Record<string, unknown> | undefined): string {
  if (!args) return "";
  const clean = rawName.replace(/^default_api:/, "");
  if (
    clean === "read_file" ||
    clean === "view_file" ||
    clean === "edit_file" ||
    clean === "write_file" ||
    clean === "write_to_file" ||
    clean === "replace_file_content" ||
    clean === "multi_replace_file_content"
  ) {
    const p = stringArg(args, ["Path", "path", "TargetFile", "AbsolutePath"]);
    if (!p) return "";
    const skillMatch = p.match(skillPathRegex);
    if (skillMatch && skillMatch[1]) return `${skillMatch[1]}/SKILL.md`;
    return sanitizeTitleText(path.basename(p));
  }
  if (clean === "run_command") {
    const summary = stringArg(args, ["toolSummary"]);
    if (summary) return sanitizeTitleText(summary);
    const cmd = stringArg(args, ["CommandLine", "command"]);
    return cmd ? summarizeCommand(cmd) : "";
  }
  if (clean === "search_web") {
    return sanitizeTitleText(stringArg(args, ["query", "Query"]));
  }
  if (clean === "grep_search") {
    return sanitizeTitleText(stringArg(args, ["Query", "query", "pattern"]));
  }
  if (clean === "find_by_name") {
    return sanitizeTitleText(stringArg(args, ["Pattern", "pattern"]));
  }
  if (clean === "invoke_subagent") {
    return sanitizeTitleText(stringArg(args, ["Role", "TypeName"]));
  }
  if (clean === "manage_task") {
    return sanitizeTitleText(stringArg(args, ["Action"]));
  }
  if (clean === "manage_subagents") {
    return sanitizeTitleText(stringArg(args, ["Action", "action"]));
  }
  if (clean === "read_board") {
    const seqs = decodeArg(args.seqs);
    if (Array.isArray(seqs) && seqs.length > 0) {
      const nums = seqs.filter(n => typeof n === "number" || typeof n === "string").slice(0, 3).map(n => `#${String(n).trim()}`);
      if (nums.length > 0) return sanitizeTitleText(nums.join(","));
    }
    const since = decodeArg(args.since);
    if (typeof since === "number" && Number.isFinite(since)) return `>#${Math.trunc(since)}`;
    if (typeof since === "string" && since.trim() !== "") return sanitizeTitleText(`>#${since.trim()}`);
    if (decodeArg(args.status) === true) return "status";
    return "";
  }
  if (clean === "swarm_wait") {
    const since = decodeArg(args.since);
    const mentionsOnly = decodeArg(args.mentions_only) === true;
    let base = "";
    if (typeof since === "number" && Number.isFinite(since)) base = `>#${Math.trunc(since)}`;
    else if (typeof since === "string" && since.trim() !== "") base = `>#${since.trim()}`;
    if (base) return sanitizeTitleText(mentionsOnly ? `${base} @` : base);
    return mentionsOnly ? "@" : "";
  }
  if (clean === "post_message") {
    const text = stringArg(args, ["text", "Text"]);
    if (!text) return "";
    const mentionMatch = text.match(/^(@[A-Za-z0-9._-]+(?:\s+@[A-Za-z0-9._-]+)?)/);
    if (mentionMatch && mentionMatch[1]) {
      return sanitizeTitleText(mentionMatch[1]);
    }
    const firstLine = sanitizeTitleText(text.split(/\r?\n/)[0] ?? text);
    return firstLine.length > 24 ? `${firstLine.slice(0, 23)}…` : firstLine;
  }
  if (clean === "schedule") {
    const dur = decodeArg(args.DurationSeconds ?? args.duration_seconds);
    if (typeof dur === "number" && Number.isFinite(dur) && dur > 0) {
      const secs = Math.round(dur);
      if (secs >= 3600 && secs % 3600 === 0) return `${secs / 3600}h`;
      if (secs >= 60 && secs % 60 === 0) return `${secs / 60}m`;
      return `${secs}s`;
    }
    const cron = stringArg(args, ["CronExpression", "cron_expression"]);
    if (cron) return sanitizeTitleText(cron);
    return "";
  }
  if (clean === "swarm") {
    const action = sanitizeTitleText(stringArg(args, ["action"]));
    const name = sanitizeTitleText(stringArg(args, ["name"]));
    return sanitizeTitleText([action, name].filter(Boolean).join(" "));
  }
  if (clean === "send_message") {
    const recipient = sanitizeTitleText(stringArg(args, ["Recipient", "recipient"]));
    if (!recipient) return "";
    return /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(recipient) ? recipient.slice(0, 8) : recipient;
  }
  if (clean === "read_resource") {
    const uri = sanitizeTitleText(stringArg(args, ["Uri", "uri"]));
    return uri ? shortenPathsInText(uri) : "";
  }
  return "";
}

function extractSkillFromToolCall(rawName: string, args: Record<string, unknown> | undefined): string | null {
  const clean = rawName.replace(/^default_api:/, "");
  if (clean !== "read_file" && clean !== "view_file") return null;
  const p = stringArg(args, ["Path", "path", "AbsolutePath"]);
  if (!p) return null;
  const match = p.match(skillPathRegex);
  return match && match[1] ? sanitizeTitleText(match[1]) : null;
}

function normalizeStepStatus(raw: unknown): StepStatus {
  if (raw === "done" || raw === "in_progress" || raw === "pending" || raw === "skipped" || raw === "failed") {
    return raw;
  }
  return "pending";
}

function parseUpdateSteps(args: Record<string, unknown> | undefined): StepsProgress | null {
  if (!args || !("steps" in args)) return null;
  const decoded = decodeArg(args.steps);
  if (!Array.isArray(decoded) || decoded.length === 0) return null;
  let done = 0;
  let current = "";
  let firstPending = "";
  const items: StepItem[] = [];
  for (const item of decoded) {
    if (item === null || typeof item !== "object" || Array.isArray(item)) continue;
    const rec = item as Record<string, unknown>;
    const title = sanitizeTitleText(rec.title);
    const status = normalizeStepStatus(rec.status);
    if (!title) continue;
    items.push({ title, status });
    if (status === "done" || status === "skipped") {
      done += 1;
    } else if (status === "in_progress" && !current) {
      current = title;
    } else if (status === "pending" && !firstPending) {
      firstPending = title;
    }
  }
  if (items.length === 0) return null;
  return {
    done,
    total: items.length,
    current: current || (done < items.length ? firstPending : undefined) || undefined,
    items
  };
}

interface TailReadResult {
  text: string;
  fileSize: number;
  tailAlignedOffset: number;
}

function readTailWithOffset(filePath: string, maxBytes: number): TailReadResult | null {
  let fd: number | undefined;
  try {
    fd = fs.openSync(filePath, "r");
    const stat = fs.fstatSync(fd);
    if (stat.size <= 0) return null;
    const readSize = Math.min(stat.size, maxBytes);
    const startOffset = stat.size - readSize;
    const buf = Buffer.allocUnsafe(readSize);
    const bytesRead = fs.readSync(fd, buf, 0, readSize, startOffset);
    if (bytesRead <= 0) return null;
    const view = bytesRead === readSize ? buf : buf.subarray(0, bytesRead);
    if (startOffset > 0) {
      const nlByte = view.indexOf(0x0a);
      if (nlByte < 0) {
        return { text: "", fileSize: stat.size, tailAlignedOffset: startOffset + bytesRead };
      }
      return {
        text: view.toString("utf8", nlByte + 1),
        fileSize: stat.size,
        tailAlignedOffset: startOffset + nlByte + 1
      };
    }
    return {
      text: view.toString("utf8"),
      fileSize: stat.size,
      tailAlignedOffset: 0
    };
  } catch {
    return null;
  } finally {
    if (fd !== undefined) {
      try {
        fs.closeSync(fd);
      } catch {
        // ignore
      }
    }
  }
}

interface PrefixSubagentInfo {
  id?: string;
  role?: string;
  typeName?: string;
  model?: string;
  startedAtMs?: number;
}

interface PrefixIndex {
  v: 3;
  offset: number;
  skills: string[];
  mcps: string[];
  subagentsByRole: Record<string, PrefixSubagentInfo>;
  subagentsById: Record<string, PrefixSubagentInfo>;
}

const maxPrefixSubagents = 128;

function trimPrefixMap(map: Record<string, PrefixSubagentInfo>): Record<string, PrefixSubagentInfo> {
  const keys = Object.keys(map);
  if (keys.length <= maxPrefixSubagents) return map;
  const trimmed: Record<string, PrefixSubagentInfo> = {};
  for (const key of keys.slice(-maxPrefixSubagents)) {
    trimmed[key] = map[key];
  }
  return trimmed;
}

function defaultPrefixCacheDir(homedir: string = os.homedir()): string {
  const xdg = process.env.XDG_CACHE_HOME;
  if (xdg && path.isAbsolute(xdg)) {
    return path.join(xdg, "agy-hud", "activity-index");
  }
  return homedir ? path.join(homedir, ".cache", "agy-hud", "activity-index") : "";
}

function loadPrefixCache(cachePath: string): PrefixIndex | null {
  try {
    const parsed = JSON.parse(fs.readFileSync(cachePath, "utf8")) as Partial<PrefixIndex>;
    if (
      parsed &&
      parsed.v === 3 &&
      typeof parsed.offset === "number" &&
      Number.isFinite(parsed.offset) &&
      parsed.offset >= 0 &&
      Array.isArray(parsed.skills) &&
      Array.isArray(parsed.mcps) &&
      parsed.subagentsByRole &&
      typeof parsed.subagentsByRole === "object" &&
      parsed.subagentsById &&
      typeof parsed.subagentsById === "object"
    ) {
      return {
        v: 3,
        offset: Math.trunc(parsed.offset),
        skills: parsed.skills.filter((s): s is string => typeof s === "string"),
        mcps: parsed.mcps.filter((s): s is string => typeof s === "string"),
        subagentsByRole: parsed.subagentsByRole as Record<string, PrefixSubagentInfo>,
        subagentsById: parsed.subagentsById as Record<string, PrefixSubagentInfo>
      };
    }
  } catch {
    // ignore corrupt or missing cache
  }
  return null;
}

const staleTmpMs = 5 * 60 * 1000;

function sweepStaleTmpInDir(dirPath: string): void {
  try {
    const cutoff = Date.now() - staleTmpMs;
    for (const entry of fs.readdirSync(dirPath)) {
      if (!entry.endsWith(".tmp")) continue;
      const fullPath = path.join(dirPath, entry);
      try {
        if (fs.statSync(fullPath).mtimeMs < cutoff) {
          fs.unlinkSync(fullPath);
        }
      } catch {
        // ignore concurrent removal
      }
    }
  } catch {
    // ignore missing or unreadable dir
  }
}

function savePrefixCache(cachePath: string, data: PrefixIndex): void {
  const dirPath = path.dirname(cachePath);
  const tmpPath = `${cachePath}.${process.pid}.${Math.random().toString(36).slice(2, 8)}.tmp`;
  try {
    fs.mkdirSync(dirPath, { recursive: true, mode: 0o700 });
    fs.writeFileSync(tmpPath, JSON.stringify(data), { encoding: "utf8", mode: 0o600 });
    fs.renameSync(tmpPath, cachePath);
    sweepStaleTmpInDir(dirPath);
  } catch {
    try {
      fs.unlinkSync(tmpPath);
    } catch {
      // ignore cleanup errors
    }
    // Cache writes are best-effort; never fail HUD rendering.
  }
}

// "mcp_" covers call_mcp_tool, mcp__*, and mcp_*; "_resource" covers list_resources and read_resource.
const prefixNeedles = [
  Buffer.from("SKILL.md"),
  Buffer.from("conversation_id"),
  Buffer.from("conversationId"),
  Buffer.from("invoke_subagent"),
  Buffer.from("mcp_"),
  Buffer.from("_resource"),
  Buffer.from('"CHECKPOINT"')
];

interface PendingPrefixInvoke {
  role: string;
  typeName?: string;
  model?: string;
  startedAtMs?: number;
}

function extractPrefixLineMetadata(
  line: string,
  knownServers: readonly string[],
  skillSet: Set<string>,
  mcpSet: Set<string>,
  subagentsByRole: Record<string, PrefixSubagentInfo>,
  subagentsById: Record<string, PrefixSubagentInfo>,
  pendingInvokes: PendingPrefixInvoke[]
): void {
  if (line.length < 10) return;
  const head = line.slice(0, 260);
  if (/"type"\s*:\s*"CHECKPOINT"/.test(head)) {
    skillSet.clear();
    mcpSet.clear();
    pendingInvokes.length = 0;
    return;
  }
  if (/"type"\s*:\s*"PLANNER_RESPONSE"/.test(head)) {
    pendingInvokes.length = 0;
    if (!line.includes('"tool_calls"')) return;
    let entry: { tool_calls?: unknown; created_at?: unknown };
    try {
      entry = JSON.parse(line) as { tool_calls?: unknown; created_at?: unknown };
    } catch {
      return;
    }
    if (!Array.isArray(entry.tool_calls)) return;
    const createdAtMs = parseIsoMs(entry.created_at);
    for (const item of entry.tool_calls) {
      if (!item || typeof item !== "object" || Array.isArray(item)) continue;
      const tc = item as RawToolCall;
      const rawName = typeof tc.name === "string" ? tc.name.replace(/^default_api:/, "") : "";
      if (!rawName) continue;
      const skill = extractSkillFromToolCall(rawName, tc.args);
      if (skill) skillSet.add(skill);
      const mcp = extractMcpServer(rawName, knownServers, tc.args);
      if (mcp) mcpSet.add(mcp);
      if (rawName === "invoke_subagent") {
        const role = sanitizeTitleText(stringArg(tc.args, ["Role", "role"]));
        const typeName = sanitizeTitleText(stringArg(tc.args, ["TypeName", "type_name"])) || undefined;
        const prompt = stringArg(tc.args, ["Prompt", "prompt"]);
        const reqModel = sanitizeTitleText(stringArg(tc.args, ["Model", "model"]));
        const resolvedRole = role || buildSubagentTitle(role, typeName ?? "", prompt);
        pendingInvokes.push({
          role: resolvedRole,
          typeName,
          model: reqModel && reqModel.toLowerCase() !== "inherit" ? reqModel : undefined,
          startedAtMs: createdAtMs
        });
      }
    }
    return;
  }
  if (!/"type"\s*:\s*"GENERIC"/.test(head)) return;
  if (isGenericError(head)) {
    if (pendingInvokes.length > 0 && !line.includes("no edits were applied") && !line.includes("Command exited")) {
      const idx = pendingInvokes.findIndex(p => p.role && line.includes(p.role));
      if (idx >= 0) pendingInvokes.splice(idx, 1);
      else pendingInvokes.shift();
    }
    return;
  }
  if (line.includes("conversationId") && line.includes("Created the following subagent")) {
    const idMatch = line.match(/conversationId\\*"\s*:\s*\\*"([0-9A-Za-z_-]{1,128})/);
    if (idMatch && idMatch[1] && safeConversationId.test(idMatch[1])) {
      const convId = idMatch[1];
      const inv = pendingInvokes.shift();
      const ts = extractCreatedAtMs(line, head) ?? inv?.startedAtMs;
      if (inv && inv.role) {
        const record: PrefixSubagentInfo = {
          id: convId,
          role: inv.role,
          typeName: inv.typeName,
          model: inv.model,
          startedAtMs: ts
        };
        subagentsById[convId] = record;
        subagentsByRole[inv.role.toLowerCase()] = record;
      }
    }
    return;
  }
  if (
    line.length < 65536 &&
    line.includes("conversation_id") &&
    (line.includes('\\"status\\":\\"added\\"') || line.includes('\\"status\\": \\"added\\"'))
  ) {
    const parsed = parseGenericJsonContent(line);
    if (!parsed || parsed.obj.status !== "added") return;
    const entries: Array<Record<string, unknown>> = Array.isArray(parsed.obj.workers)
      ? parsed.obj.workers.filter((w): w is Record<string, unknown> => Boolean(w && typeof w === "object"))
      : Array.isArray(parsed.obj.members)
        ? parsed.obj.members.filter((w): w is Record<string, unknown> => Boolean(w && typeof w === "object"))
        : [parsed.obj];
    for (const rec of entries) {
      const workerName = sanitizeTitleText(typeof rec.name === "string" ? rec.name : "");
      const convId = typeof rec.conversation_id === "string" ? rec.conversation_id.trim() : "";
      const modelVal = sanitizeTitleText(
        (typeof rec.model_display_name === "string" && rec.model_display_name) ||
        (typeof rec.model === "string" ? rec.model : "")
      );
      if (!workerName) continue;
      const key = workerName.toLowerCase();
      const prev = subagentsByRole[key] ?? {};
      const record: PrefixSubagentInfo = {
        id: convId && safeConversationId.test(convId) ? convId : prev.id,
        role: workerName,
        typeName: "swarm",
        model: modelVal && modelVal.toLowerCase() !== "inherit" ? modelVal : prev.model,
        startedAtMs: parsed.createdAtMs ?? prev.startedAtMs
      };
      subagentsByRole[key] = record;
      if (record.id) {
        subagentsById[record.id] = record;
      }
    }
  }
}

function readPrefixIndex(
  transcriptPath: string,
  conversationId: string,
  prefixEnd: number,
  knownServers: readonly string[],
  homedir: string | undefined,
  prefixCacheDirOpt: string | undefined
): PrefixIndex | null {
  if (prefixEnd <= 0) return null;
  const cacheDir = prefixCacheDirOpt !== undefined ? prefixCacheDirOpt : defaultPrefixCacheDir(homedir);
  const cachePath = cacheDir && safeConversationId.test(conversationId)
    ? path.join(cacheDir, `${conversationId}.json`)
    : "";

  const cached = cachePath ? loadPrefixCache(cachePath) : null;
  const canReuse = cached !== null && cached.offset <= prefixEnd;
  const skillSet = new Set<string>(canReuse ? cached.skills : []);
  const mcpSet = new Set<string>(canReuse ? cached.mcps : []);
  const subagentsByRole: Record<string, PrefixSubagentInfo> = canReuse ? { ...cached.subagentsByRole } : {};
  const subagentsById: Record<string, PrefixSubagentInfo> = canReuse ? { ...cached.subagentsById } : {};
  const pendingInvokes: PendingPrefixInvoke[] = [];

  let scanStart = canReuse ? cached.offset : 0;
  if (prefixEnd - scanStart > maxPrefixScanBytes) {
    scanStart = prefixEnd - maxPrefixScanBytes;
  }

  if (scanStart < prefixEnd) {
    let fd: number | undefined;
    try {
      fd = fs.openSync(transcriptPath, "r");
      const buf = Buffer.allocUnsafe(prefixChunkBytes);
      let pos = scanStart;
      // Align mid-file starts to the next newline so we never parse half a line.
      if (pos > 0 && !canReuse) {
        const alignLen = Math.min(64 * 1024, prefixEnd - pos);
        const alignRead = fs.readSync(fd, buf, 0, alignLen, pos);
        const firstNl = alignRead > 0 ? buf.subarray(0, alignRead).indexOf(0x0a) : -1;
        if (firstNl >= 0) pos += firstNl + 1;
      }
      while (pos < prefixEnd) {
        const remaining = prefixEnd - pos;
        const toRead = Math.min(prefixChunkBytes, remaining);
        const bytesRead = fs.readSync(fd, buf, 0, toRead, pos);
        if (bytesRead <= 0) break;
        const view = bytesRead === prefixChunkBytes ? buf : buf.subarray(0, bytesRead);
        let effectiveEnd = bytesRead;
        if (pos + bytesRead < prefixEnd) {
          const lastNl = view.lastIndexOf(0x0a);
          if (lastNl >= 0) {
            effectiveEnd = lastNl + 1;
          }
        }
        const slice = effectiveEnd === bytesRead ? view : view.subarray(0, effectiveEnd);
        const matchedLines = new Map<number, number>();
        for (const needle of prefixNeedles) {
          let hit = slice.indexOf(needle);
          while (hit >= 0) {
            const lineStart = slice.lastIndexOf(0x0a, hit) + 1;
            if (!matchedLines.has(lineStart)) {
              const nextNl = slice.indexOf(0x0a, hit);
              const lineEnd = nextNl >= 0 ? nextNl : slice.length;
              if (lineEnd > lineStart && lineEnd - lineStart < 256 * 1024) {
                matchedLines.set(lineStart, lineEnd);
              }
            }
            hit = slice.indexOf(needle, hit + needle.length);
          }
        }
        // Process matched lines in chronological file order so CHECKPOINT resets and MRU ordering stay exact.
        const orderedStarts = [...matchedLines.keys()].sort((a, b) => a - b);
        for (const lineStart of orderedStarts) {
          const lineEnd = matchedLines.get(lineStart)!;
          extractPrefixLineMetadata(
            slice.toString("utf8", lineStart, lineEnd),
            knownServers,
            skillSet,
            mcpSet,
            subagentsByRole,
            subagentsById,
            pendingInvokes
          );
        }
        pos += effectiveEnd;
      }
    } catch {
      // Return whatever we already have on read failure.
    } finally {
      if (fd !== undefined) {
        try {
          fs.closeSync(fd);
        } catch {
          // ignore
        }
      }
    }
  }

  const nextIndex: PrefixIndex = {
    v: 3,
    offset: prefixEnd,
    skills: [...skillSet],
    mcps: [...mcpSet],
    subagentsByRole: trimPrefixMap(subagentsByRole),
    subagentsById: trimPrefixMap(subagentsById)
  };
  if (cachePath && (!canReuse || cached.offset !== prefixEnd)) {
    savePrefixCache(cachePath, nextIndex);
  }
  return nextIndex;
}

interface TrackedSubagent extends SubagentActivity {
  turnIndex: number;
}

interface ReactivateRevert {
  sub: TrackedSubagent;
  prevStatus: SubagentStatus;
  prevEndedAtMs?: number;
  prevTurnIndex: number;
}

interface PendingSlot {
  tc: RawToolCall;
  subagents?: TrackedSubagent[];
  modelRevert?: { sub: TrackedSubagent; prevModel?: string };
  reactivateRevert?: ReactivateRevert;
}

interface TruncatedStatusRef {
  filePath: string;
  createdAtMs?: number;
}

function parseGenericJsonArrayEntries(line: string): { entries: Array<Record<string, unknown>>; createdAtMs?: number } | null {
  let entry: { content?: unknown; created_at?: unknown };
  try {
    entry = JSON.parse(line) as { content?: unknown; created_at?: unknown };
  } catch {
    return null;
  }
  if (typeof entry.content !== "string") return null;
  const arrIdx = entry.content.indexOf("[");
  if (arrIdx < 0) return null;
  const raw = entry.content.slice(arrIdx);
  const createdAtMs = parseIsoMs(entry.created_at);
  try {
    const parsed = JSON.parse(raw.trim()) as unknown;
    if (Array.isArray(parsed)) {
      return {
        entries: parsed.filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object" && !Array.isArray(item))),
        createdAtMs
      };
    }
  } catch {
    // Compact transcripts truncate long manage_subagents(list) arrays around 4 KB; recover every
    // complete top-level JSON object before the truncation point.
  }
  const entries: Array<Record<string, unknown>> = [];
  let inString = false;
  let escaped = false;
  let depth = 0;
  let objStart = -1;
  for (let i = 1; i < raw.length; i += 1) {
    const ch = raw[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === "{") {
      if (depth === 0) objStart = i;
      depth += 1;
    } else if (ch === "}") {
      depth -= 1;
      if (depth === 0 && objStart >= 0) {
        try {
          const obj = JSON.parse(raw.slice(objStart, i + 1)) as unknown;
          if (obj && typeof obj === "object" && !Array.isArray(obj)) {
            entries.push(obj as Record<string, unknown>);
          }
        } catch {
          // ignore malformed object
        }
        objStart = -1;
      } else if (depth < 0) {
        break;
      }
    }
  }
  return entries.length > 0 ? { entries, createdAtMs } : null;
}

function mapManagedSubagentState(rawState: unknown): SubagentStatus {
  const st = typeof rawState === "string" ? rawState.trim().toLowerCase() : "";
  if (
    st === "running" ||
    st === "working" ||
    st === "thinking" ||
    st === "tool_use" ||
    st === "in_progress" ||
    st === "waiting_for_dependents"
  ) {
    return "running";
  }
  if (st === "failed" || st === "error") {
    return "failed";
  }
  return "completed";
}

function applyManagedSubagentsSnapshot(
  entries: readonly Record<string, unknown>[],
  createdAtMs: number | undefined,
  turnIndex: number,
  trackedSubagents: TrackedSubagent[],
  subagentById: Map<string, TrackedSubagent>,
  managedMetaById: Map<string, { role: string; typeName?: string }>
): void {
  for (const rec of entries) {
    const convId = typeof rec.conversationId === "string" ? rec.conversationId.trim() : "";
    if (!convId || !safeConversationId.test(convId)) continue;
    const role = sanitizeTitleText(typeof rec.role === "string" ? rec.role : "");
    const typeName = sanitizeTitleText(typeof rec.type === "string" ? rec.type : "") || undefined;
    if (role) {
      managedMetaById.set(convId, { role, typeName });
    }
    const mappedStatus = mapManagedSubagentState(rec.state);
    let targetSub = subagentById.get(convId);
    if (!targetSub) {
      if (mappedStatus !== "running" && mappedStatus !== "failed") continue;
      const resolvedRole = role || typeName || "subagent";
      targetSub = {
        id: convId,
        role: resolvedRole,
        typeName,
        title: resolvedRole,
        status: mappedStatus,
        startedAtMs: parseIsoMs(rec.lastStepTime) ?? createdAtMs,
        turnIndex
      };
      trackedSubagents.push(targetSub);
      subagentById.set(convId, targetSub);
    } else {
      if (role && !targetSub.role) {
        targetSub.role = role;
        targetSub.title = role;
      }
      if (typeName && !targetSub.typeName) {
        targetSub.typeName = typeName;
      }
      targetSub.status = mappedStatus;
      if (mappedStatus === "running") {
        targetSub.endedAtMs = undefined;
      } else if (mappedStatus === "completed" && targetSub.endedAtMs === undefined && createdAtMs !== undefined) {
        targetSub.endedAtMs = createdAtMs;
      }
    }
  }
}

function parseGenericJsonContent(line: string): { obj: Record<string, unknown>; createdAtMs?: number } | null {
  let entry: { content?: unknown; created_at?: unknown };
  try {
    entry = JSON.parse(line) as { content?: unknown; created_at?: unknown };
  } catch {
    return null;
  }
  if (typeof entry.content !== "string") return null;
  const idx = entry.content.indexOf("{");
  if (idx < 0) return null;
  try {
    const parsed = JSON.parse(entry.content.slice(idx).trim()) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return {
      obj: parsed as Record<string, unknown>,
      createdAtMs: parseIsoMs(entry.created_at)
    };
  } catch {
    return null;
  }
}

function extractTruncatedOutputPath(line: string): string {
  const m = line.match(/file:\/\/([^\s\\"]+?output\.txt)/);
  if (!m || !m[1]) return "";
  try {
    return decodeURIComponent(m[1]);
  } catch {
    return m[1];
  }
}

function applySwarmMembersSnapshot(
  members: readonly unknown[],
  createdAtMs: number | undefined,
  turnIndex: number,
  trackedSubagents: TrackedSubagent[],
  subagentById: Map<string, TrackedSubagent>
): void {
  for (const item of members) {
    if (!item || typeof item !== "object") continue;
    const rec = item as Record<string, unknown>;
    const memberName = sanitizeTitleText(typeof rec.name === "string" ? rec.name : "");
    if (!memberName || memberName.toLowerCase() === "coordinator") continue;
    const stateStr = typeof rec.state === "string" ? rec.state.trim().toLowerCase() : "";
    const isKilled = stateStr === "killed" || rec.killed === true;
    const mappedStatus: SubagentStatus =
      stateStr === "working" || stateStr === "running"
        ? "running"
        : stateStr === "failed" || stateStr === "error"
          ? "failed"
          : "completed";
    const modelVal = sanitizeTitleText(
      (typeof rec.model_display_name === "string" && rec.model_display_name) ||
      (typeof rec.model === "string" ? rec.model : "")
    );
    const convId = typeof rec.conversation_id === "string" ? rec.conversation_id.trim() : "";
    const targetKey = memberName.toLowerCase();
    let targetSub = [...trackedSubagents].reverse().find(
      s => s.typeName === "swarm" && s.role.toLowerCase() === targetKey
    );
    if (!targetSub) {
      // Do not materialize historical killed workers that are not already tracked; long-running
      // swarms can accumulate dozens of killed entries that would otherwise crowd out live ones.
      if (isKilled) continue;
      targetSub = {
        role: memberName,
        typeName: "swarm",
        title: memberName,
        status: mappedStatus,
        turnIndex
      };
      trackedSubagents.push(targetSub);
    } else {
      targetSub.status = mappedStatus;
      if (mappedStatus === "completed" && targetSub.endedAtMs === undefined && createdAtMs !== undefined) {
        targetSub.endedAtMs = createdAtMs;
      }
    }
    if (modelVal && modelVal.toLowerCase() !== "inherit") {
      targetSub.model = modelVal;
    }
    if (convId && !targetSub.id && safeConversationId.test(convId)) {
      targetSub.id = convId;
      subagentById.set(convId, targetSub);
    }
  }
}

function selectTopSubagents(trackedSubagents: TrackedSubagent[], turnIndex: number): SubagentActivity[] {
  const namedSubagents = trackedSubagents.filter(s => s.role !== "");
  let chosen: TrackedSubagent[];
  if (namedSubagents.length <= maxEnrichedSubagents) {
    chosen = namedSubagents;
  } else {
    const keepIndices = new Set<number>();
    for (let i = namedSubagents.length - 1; i >= 0 && keepIndices.size < maxEnrichedSubagents; i -= 1) {
      const st = namedSubagents[i].status;
      if (st === "running" || st === "failed") {
        keepIndices.add(i);
      }
    }
    for (let i = namedSubagents.length - 1; i >= 0 && keepIndices.size < maxEnrichedSubagents; i -= 1) {
      keepIndices.add(i);
    }
    chosen = [...keepIndices].sort((a, b) => a - b).map(i => namedSubagents[i]);
  }
  return chosen.map(({ turnIndex: ti, ...rest }) => ({
    ...rest,
    inCurrentTurn: ti === turnIndex || rest.status === "running"
  }));
}

interface InternalParseResult {
  snapshot: ActivitySnapshot;
  trackedSubagents: TrackedSubagent[];
  subagentById: Map<string, TrackedSubagent>;
  managedMetaById: Map<string, { role: string; typeName?: string }>;
  runningSendRecipients: Map<number, string>;
  turnIndex: number;
  latestTruncatedStatus: TruncatedStatusRef | null;
  sawCheckpoint: boolean;
}

function parseTranscriptActivityInternal(
  text: string,
  opts: { agentState?: string; knownMcpServers?: readonly string[]; toolsScope?: ToolsScope } = {}
): InternalParseResult {
  const knownServers = opts.knownMcpServers ?? [];
  const toolsScope: ToolsScope = opts.toolsScope ?? "turn";
  const counts = new Map<string, number>();
  const skillSet = new Set<string>();
  const mcpSet = new Set<string>();
  let latestSteps: StepsProgress | null = null;
  let turnIndex = 0;
  const trackedSubagents: TrackedSubagent[] = [];
  const subagentById = new Map<string, TrackedSubagent>();
  const managedMetaById = new Map<string, { role: string; typeName?: string }>();
  let latestTruncatedStatus: TruncatedStatusRef | null = null;
  let sawCheckpoint = false;

  const resetFinishedSteps = () => {
    if (latestSteps !== null && latestSteps.done >= latestSteps.total) {
      latestSteps = null;
    }
  };

  let pendingBatch: PendingSlot[] = [];
  let completedInBatch = 0;

  const removeTrackedSubagents = (targets: readonly TrackedSubagent[]) => {
    const targetSet = new Set(targets);
    for (let i = trackedSubagents.length - 1; i >= 0; i -= 1) {
      if (targetSet.has(trackedSubagents[i])) {
        const removed = trackedSubagents[i];
        if (removed.id && subagentById.get(removed.id) === removed) {
          subagentById.delete(removed.id);
        }
        trackedSubagents.splice(i, 1);
      }
    }
  };

  const recordCompleted = (tc: RawToolCall) => {
    const rawName = typeof tc.name === "string" ? tc.name.replace(/^default_api:/, "") : "";
    if (!rawName || rawName === "update_steps") return;
    // Completed MCP calls roll up into a single compact "MCP" counter on the Tools line while the
    // MCPs line lists the distinct servers; running MCP calls still display their specific server:tool.
    const label = extractMcpServer(rawName, knownServers, tc.args)
      ? "MCP"
      : displayToolName(rawName, knownServers, tc.args);
    counts.set(label, (counts.get(label) ?? 0) + 1);
  };

  const inspectMetadata = (
    tc: RawToolCall,
    createdAtMs?: number
  ): { subagents?: TrackedSubagent[]; modelRevert?: { sub: TrackedSubagent; prevModel?: string }; reactivateRevert?: ReactivateRevert } => {
    const rawName = typeof tc.name === "string" ? tc.name.replace(/^default_api:/, "") : "";
    if (!rawName) return {};
    if (rawName === "update_steps") {
      const parsed = parseUpdateSteps(tc.args);
      if (parsed) latestSteps = parsed;
      return {};
    }
    const skill = extractSkillFromToolCall(rawName, tc.args);
    if (skill) skillSet.add(skill);
    const mcp = extractMcpServer(rawName, knownServers, tc.args);
    if (mcp) mcpSet.add(mcp);
    if (rawName === "send_message") {
      const recipient = stringArg(tc.args, ["Recipient", "recipient"]);
      if (recipient && safeConversationId.test(recipient)) {
        const existing = subagentById.get(recipient);
        if (existing) {
          const revert: ReactivateRevert = {
            sub: existing,
            prevStatus: existing.status,
            prevEndedAtMs: existing.endedAtMs,
            prevTurnIndex: existing.turnIndex
          };
          existing.status = "running";
          existing.endedAtMs = undefined;
          existing.turnIndex = turnIndex;
          return { reactivateRevert: revert };
        }
        const knownMeta = managedMetaById.get(recipient);
        const placeholder: TrackedSubagent = {
          id: recipient,
          role: knownMeta?.role ?? "",
          typeName: knownMeta?.typeName,
          title: knownMeta?.role ?? "",
          status: "running",
          startedAtMs: createdAtMs,
          turnIndex
        };
        trackedSubagents.push(placeholder);
        subagentById.set(recipient, placeholder);
        return { subagents: [placeholder] };
      }
      return {};
    }
    if (rawName === "invoke_subagent") {
      const role = stringArg(tc.args, ["Role", "role"]);
      const typeName = stringArg(tc.args, ["TypeName", "type_name"]);
      const prompt = stringArg(tc.args, ["Prompt", "prompt"]);
      const reqModel = stringArg(tc.args, ["Model", "model"]);
      const sub: TrackedSubagent = {
        role: sanitizeTitleText(role || typeName || "subagent"),
        typeName: sanitizeTitleText(typeName) || undefined,
        prompt: sanitizeTitleText(prompt) || undefined,
        title: buildSubagentTitle(role, typeName, prompt),
        status: "running",
        model: reqModel && reqModel !== "inherit" ? reqModel : undefined,
        startedAtMs: createdAtMs,
        turnIndex
      };
      trackedSubagents.push(sub);
      return { subagents: [sub] };
    }
    if (rawName === "manage_subagents") {
      const action = stringArg(tc.args, ["Action", "action"]);
      if (action === "kill_all") {
        for (const sub of trackedSubagents) {
          if (sub.status === "running") {
            sub.status = "completed";
            if (createdAtMs !== undefined) sub.endedAtMs = createdAtMs;
          }
        }
      } else if (action === "kill") {
        const ids = decodeArg(tc.args?.ConversationIds ?? tc.args?.conversation_ids);
        if (Array.isArray(ids)) {
          for (const rawId of ids) {
            if (typeof rawId !== "string") continue;
            const sub = subagentById.get(rawId.trim());
            if (sub && sub.status === "running") {
              sub.status = "completed";
              if (createdAtMs !== undefined) sub.endedAtMs = createdAtMs;
            }
          }
        }
      }
      return {};
    }
    if (rawName === "swarm" && stringArg(tc.args, ["action"]) === "kill") {
      const name = sanitizeTitleText(stringArg(tc.args, ["name"])).toLowerCase();
      if (name) {
        for (let i = trackedSubagents.length - 1; i >= 0; i -= 1) {
          const sub = trackedSubagents[i];
          if (sub.typeName === "swarm" && sub.role.toLowerCase() === name && sub.status === "running") {
            sub.status = "completed";
            if (createdAtMs !== undefined) sub.endedAtMs = createdAtMs;
            break;
          }
        }
      }
      return {};
    }
    if (rawName === "swarm" && stringArg(tc.args, ["action"]) === "model") {
      const name = sanitizeTitleText(stringArg(tc.args, ["name"])).toLowerCase();
      const nextModel = stringArg(tc.args, ["model"]);
      if (name && nextModel && nextModel.toLowerCase() !== "inherit") {
        for (let i = trackedSubagents.length - 1; i >= 0; i -= 1) {
          const sub = trackedSubagents[i];
          if (sub.typeName === "swarm" && sub.role.toLowerCase() === name) {
            const prevModel = sub.model;
            sub.model = nextModel;
            return { modelRevert: { sub, prevModel } };
          }
        }
      }
      return {};
    }
    if (rawName === "swarm" && stringArg(tc.args, ["action"]) === "add") {
      const baseName = sanitizeTitleText(stringArg(tc.args, ["name"]) || "worker");
      const brief = stringArg(tc.args, ["brief"]);
      const reqModel = stringArg(tc.args, ["model"]);
      const decodedTasks = decodeArg(tc.args?.tasks);
      const rawN = decodeArg(tc.args?.n);
      const shardCount = Array.isArray(decodedTasks) && decodedTasks.length > 0
        ? Math.min(decodedTasks.length, 32)
        : (typeof rawN === "number" && Number.isFinite(rawN) && rawN > 1 ? Math.min(Math.trunc(rawN), 32) : 0);
      if (shardCount > 0) {
        const created: TrackedSubagent[] = [];
        for (let i = 0; i < shardCount; i += 1) {
          const shardName = `${baseName}-${i + 1}`;
          const taskSlice = Array.isArray(decodedTasks) && typeof decodedTasks[i] === "string"
            ? decodedTasks[i] as string
            : brief;
          const sub: TrackedSubagent = {
            role: shardName,
            typeName: "swarm",
            prompt: sanitizeTitleText(taskSlice || brief) || undefined,
            title: buildSubagentTitle(shardName, "swarm", taskSlice || brief),
            status: "running",
            model: reqModel && reqModel.toLowerCase() !== "inherit" ? reqModel : undefined,
            startedAtMs: createdAtMs,
            turnIndex
          };
          trackedSubagents.push(sub);
          created.push(sub);
        }
        return { subagents: created };
      }
      const sub: TrackedSubagent = {
        role: baseName,
        typeName: "swarm",
        prompt: sanitizeTitleText(brief) || undefined,
        title: buildSubagentTitle(baseName, "swarm", brief),
        status: "running",
        model: reqModel && reqModel.toLowerCase() !== "inherit" ? reqModel : undefined,
        startedAtMs: createdAtMs,
        turnIndex
      };
      trackedSubagents.push(sub);
      return { subagents: [sub] };
    }
    return {};
  };

  const rollbackFailedPendingSlot = (line: string, slot: PendingSlot | undefined) => {
    // Prefer an exact role match when multiple calls ran in parallel, so out-of-order failures
    // from another tool cannot accidentally roll back a healthy subagent launch.
    if (pendingBatch.length > 1) {
      for (const candidate of pendingBatch) {
        if (candidate.subagents && candidate.subagents.some(s => !s.id && line.includes(s.role))) {
          removeTrackedSubagents(candidate.subagents);
          candidate.subagents = undefined;
          return;
        }
        if (candidate.modelRevert && line.includes(candidate.modelRevert.sub.role)) {
          candidate.modelRevert.sub.model = candidate.modelRevert.prevModel;
          candidate.modelRevert = undefined;
          return;
        }
      }
    }
    if (!slot) return;
    if (slot.subagents && slot.subagents.length > 0) {
      const looksUnrelated =
        pendingBatch.length > 1 &&
        (line.includes("no edits were applied") || line.includes("Command exited"));
      if (!looksUnrelated && slot.subagents.every(s => !s.id || s.role === "")) {
        removeTrackedSubagents(slot.subagents);
        slot.subagents = undefined;
      }
    }
    if (slot.modelRevert) {
      slot.modelRevert.sub.model = slot.modelRevert.prevModel;
      slot.modelRevert = undefined;
    }
    if (slot.reactivateRevert) {
      const { sub, prevStatus, prevEndedAtMs, prevTurnIndex } = slot.reactivateRevert;
      sub.status = prevStatus;
      sub.endedAtMs = prevEndedAtMs;
      sub.turnIndex = prevTurnIndex;
      slot.reactivateRevert = undefined;
    }
  };

  const flushPendingAsCompleted = () => {
    for (let i = completedInBatch; i < pendingBatch.length; i += 1) {
      recordCompleted(pendingBatch[i].tc);
    }
    pendingBatch = [];
    completedInBatch = 0;
  };

  for (const line of text.split("\n")) {
    if (line.length < 10) continue;
    const head = line.slice(0, 260);
    if (/"type"\s*:\s*"GENERIC"/.test(head)) {
      const slot = completedInBatch < pendingBatch.length ? pendingBatch[completedInBatch] : undefined;
      if (isGenericError(head)) {
        rollbackFailedPendingSlot(line, slot);
      } else if (line.includes("conversationId") && line.includes("Created the following subagent")) {
        const idMatch = line.match(/conversationId\\*"\s*:\s*\\*"([0-9A-Za-z_-]{1,128})/);
        if (idMatch && idMatch[1]) {
          const pendingSub = pendingBatch
            .flatMap(s => s.subagents ?? [])
            .find(s => !s.id && s.typeName !== "swarm");
          const targetSub =
            pendingSub ??
            [...trackedSubagents].reverse().find(s => !s.id && s.typeName !== "swarm");
          if (targetSub) {
            targetSub.id = idMatch[1];
            subagentById.set(idMatch[1], targetSub);
            const ts = extractCreatedAtMs(line, head);
            if (ts !== undefined) {
              targetSub.startedAtMs = ts;
            }
          }
        }
      } else if (
        line.length < 32768 &&
        line.includes("conversation_id") &&
        (line.includes('\\"status\\":\\"added\\"') || line.includes('\\"status\\": \\"added\\"'))
      ) {
        const parsed = parseGenericJsonContent(line);
        if (parsed && parsed.obj.status === "added") {
          const entries: Array<Record<string, unknown>> = Array.isArray(parsed.obj.workers)
            ? parsed.obj.workers.filter((w): w is Record<string, unknown> => Boolean(w && typeof w === "object"))
            : Array.isArray(parsed.obj.members)
              ? parsed.obj.members.filter((w): w is Record<string, unknown> => Boolean(w && typeof w === "object"))
              : [parsed.obj];
          for (const rec of entries) {
            const workerName = sanitizeTitleText(typeof rec.name === "string" ? rec.name : "");
            const convId = typeof rec.conversation_id === "string" ? rec.conversation_id.trim() : "";
            const modelVal = sanitizeTitleText(
              (typeof rec.model_display_name === "string" && rec.model_display_name) ||
              (typeof rec.model === "string" ? rec.model : "")
            );
            if (!workerName) continue;
            const targetKey = workerName.toLowerCase();
            let targetSub = [...trackedSubagents].reverse().find(
              s => s.typeName === "swarm" && s.role.toLowerCase() === targetKey && !s.id
            );
            if (!targetSub) {
              targetSub = [...trackedSubagents].reverse().find(
                s => s.typeName === "swarm" && s.role.toLowerCase() === targetKey
              );
            }
            if (!targetSub) {
              targetSub = {
                role: workerName,
                typeName: "swarm",
                title: workerName,
                status: "running",
                startedAtMs: parsed.createdAtMs,
                turnIndex
              };
              trackedSubagents.push(targetSub);
            }
            if (convId && safeConversationId.test(convId)) {
              targetSub.id = convId;
              subagentById.set(convId, targetSub);
            }
            if (modelVal && modelVal.toLowerCase() !== "inherit") {
              targetSub.model = modelVal;
            }
            if (targetSub.startedAtMs === undefined && parsed.createdAtMs !== undefined) {
              targetSub.startedAtMs = parsed.createdAtMs;
            }
          }
        }
      } else if (
        line.length < 32768 &&
        (line.includes('\\"status\\":\\"switched\\"') || line.includes('\\"status\\": \\"switched\\"'))
      ) {
        const parsed = parseGenericJsonContent(line);
        if (parsed && parsed.obj.status === "switched") {
          const workerName = sanitizeTitleText(typeof parsed.obj.name === "string" ? parsed.obj.name : "");
          const modelVal = sanitizeTitleText(
            (typeof parsed.obj.model_display_name === "string" && parsed.obj.model_display_name) ||
            (typeof parsed.obj.model === "string" ? parsed.obj.model : "")
          );
          if (workerName && modelVal && modelVal.toLowerCase() !== "inherit") {
            const targetKey = workerName.toLowerCase();
            const targetSub = [...trackedSubagents].reverse().find(
              s => s.typeName === "swarm" && s.role.toLowerCase() === targetKey
            );
            if (targetSub) {
              targetSub.model = modelVal;
            }
          }
        }
      } else if (
        line.includes("active subagent(s):") &&
        line.includes("conversationId")
      ) {
        const parsed = parseGenericJsonArrayEntries(line);
        if (parsed && parsed.entries.length > 0) {
          applyManagedSubagentsSnapshot(
            parsed.entries,
            parsed.createdAtMs,
            turnIndex,
            trackedSubagents,
            subagentById,
            managedMetaById
          );
        }
      } else if (
        line.includes("The tool's output was truncated") &&
        line.includes("output.txt") &&
        (
          (slot &&
            typeof slot.tc.name === "string" &&
            slot.tc.name.replace(/^default_api:/, "") === "swarm" &&
            stringArg(slot.tc.args, ["action"]) === "status") ||
          (line.includes('\\"board\\"') && line.includes('\\"members\\"'))
        )
      ) {
        const outputPath = extractTruncatedOutputPath(line);
        if (outputPath) {
          latestTruncatedStatus = {
            filePath: outputPath,
            createdAtMs: extractCreatedAtMs(line, head)
          };
        }
      } else if (
        line.length < 65536 &&
        line.includes('\\"members\\"') &&
        line.includes('\\"board\\"')
      ) {
        const parsed = parseGenericJsonContent(line);
        if (parsed && Array.isArray(parsed.obj.members)) {
          applySwarmMembersSnapshot(parsed.obj.members, parsed.createdAtMs, turnIndex, trackedSubagents, subagentById);
          latestTruncatedStatus = null;
        }
      }
      if (slot) {
        recordCompleted(slot.tc);
        completedInBatch += 1;
      }
      continue;
    }
    if (/"type"\s*:\s*"SYSTEM_MESSAGE"/.test(head)) {
      if (line.includes("sender=")) {
        const senderMatch = line.match(/sender=([0-9A-Za-z_-]{1,128})/);
        if (senderMatch && senderMatch[1]) {
          const sub = subagentById.get(senderMatch[1]);
          if (sub) {
            sub.status = "completed";
            const msgTs = line.match(/timestamp=([^\s\\\]"]+)/);
            sub.endedAtMs = parseIsoMs(msgTs?.[1]) ?? extractCreatedAtMs(line, head);
          }
        }
      }
      continue;
    }
    if (/"type"\s*:\s*"CHECKPOINT"/.test(head)) {
      flushPendingAsCompleted();
      if (toolsScope === "turn") {
        counts.clear();
      }
      skillSet.clear();
      mcpSet.clear();
      const checkpointTs = extractCreatedAtMs(line, head);
      for (const sub of trackedSubagents) {
        if (sub.status === "running") {
          sub.status = "completed";
          if (sub.endedAtMs === undefined && checkpointTs !== undefined) {
            sub.endedAtMs = checkpointTs;
          }
        }
      }
      latestTruncatedStatus = null;
      sawCheckpoint = true;
      continue;
    }
    if (/"type"\s*:\s*"USER_INPUT"/.test(head)) {
      flushPendingAsCompleted();
      turnIndex += 1;
      if (toolsScope === "turn") {
        counts.clear();
      }
      resetFinishedSteps();
      continue;
    }
    if (!/"type"\s*:\s*"PLANNER_RESPONSE"/.test(head)) {
      continue;
    }
    flushPendingAsCompleted();
    if (!line.includes('"tool_calls"')) {
      continue;
    }
    let entry: { tool_calls?: unknown; created_at?: unknown };
    try {
      entry = JSON.parse(line) as { tool_calls?: unknown; created_at?: unknown };
    } catch {
      continue;
    }
    if (!Array.isArray(entry.tool_calls) || entry.tool_calls.length === 0) {
      continue;
    }
    const createdAtMs = parseIsoMs(entry.created_at);
    const batch: PendingSlot[] = [];
    for (const item of entry.tool_calls) {
      if (item === null || typeof item !== "object" || Array.isArray(item)) continue;
      const tc = item as RawToolCall;
      const meta = inspectMetadata(tc, createdAtMs);
      batch.push({ tc, subagents: meta.subagents, modelRevert: meta.modelRevert, reactivateRevert: meta.reactivateRevert });
    }
    pendingBatch = batch;
    completedInBatch = 0;
  }

  const normalizedState = typeof opts.agentState === "string" ? opts.agentState.toLowerCase() : "";
  const isIdle = normalizedState === "idle" || normalizedState === "error";
  const runningTools: RunningTool[] = [];
  const runningSendRecipients = new Map<number, string>();

  if (isIdle) {
    flushPendingAsCompleted();
  } else {
    for (let i = completedInBatch; i < pendingBatch.length; i += 1) {
      const tc = pendingBatch[i].tc;
      const rawName = typeof tc.name === "string" ? tc.name.replace(/^default_api:/, "") : "";
      if (!rawName || rawName === "update_steps") continue;
      let target = extractToolTarget(rawName, tc.args);
      if (rawName === "send_message") {
        const recipient = stringArg(tc.args, ["Recipient", "recipient"]);
        if (recipient) {
          const resolvedRole = subagentById.get(recipient)?.role || managedMetaById.get(recipient)?.role || "";
          if (resolvedRole) {
            target = resolvedRole;
          } else if (safeConversationId.test(recipient)) {
            runningSendRecipients.set(runningTools.length, recipient);
          }
        }
      }
      runningTools.push({
        name: displayToolName(rawName, knownServers, tc.args),
        rawName,
        target: target || undefined
      });
    }
  }

  // Keep first-seen insertion order so completed tools append at the end instead of jumping left/right.
  const completedTools: ToolCount[] = [...counts.entries()].map(([name, count]) => ({ name, count }));

  const snapshot: ActivitySnapshot = {
    runningTools,
    completedTools,
    skills: [...skillSet],
    mcps: [...mcpSet],
    steps: latestSteps,
    subagents: selectTopSubagents(trackedSubagents, turnIndex)
  };

  return {
    snapshot,
    trackedSubagents,
    subagentById,
    managedMetaById,
    runningSendRecipients,
    turnIndex,
    latestTruncatedStatus,
    sawCheckpoint
  };
}

export function parseTranscriptActivity(
  text: string,
  opts: { agentState?: string; knownMcpServers?: readonly string[]; toolsScope?: ToolsScope } = {}
): ActivitySnapshot {
  return parseTranscriptActivityInternal(text, opts).snapshot;
}

function applyTruncatedSwarmStatusFile(
  truncated: TruncatedStatusRef,
  conversationId: string,
  homedir: string | undefined,
  brainDir: string | undefined,
  turnIndex: number,
  trackedSubagents: TrackedSubagent[],
  subagentById: Map<string, TrackedSubagent>
): boolean {
  const base = brainDir || (homedir ? path.join(homedir, ".gemini", "antigravity-cli", "brain") : "");
  if (!base || !safeConversationId.test(conversationId)) return false;
  const allowedStepsDir = path.resolve(base, conversationId, ".system_generated", "steps");
  const resolvedTarget = path.resolve(truncated.filePath);
  if (
    !resolvedTarget.startsWith(allowedStepsDir + path.sep) ||
    path.basename(resolvedTarget) !== "output.txt"
  ) {
    return false;
  }
  try {
    const stat = fs.statSync(resolvedTarget);
    if (!stat.isFile() || stat.size <= 0 || stat.size > maxTruncatedStatusBytes) return false;
    const raw = fs.readFileSync(resolvedTarget, "utf8");
    const idx = raw.indexOf("{");
    if (idx < 0) return false;
    const parsed = JSON.parse(raw.slice(idx).trim()) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.members)) return false;
    applySwarmMembersSnapshot(parsed.members, truncated.createdAtMs, turnIndex, trackedSubagents, subagentById);
    return true;
  } catch {
    return false;
  }
}

export function collectActivity(conversationId: unknown, opts: CollectActivityOptions = {}): ActivitySnapshot | null {
  const transcriptPath = resolveTranscriptPath(conversationId, opts.homedir, opts.brainDir);
  if (!transcriptPath || typeof conversationId !== "string") return null;
  const maxBytes = opts.maxBytes ?? defaultMaxBytes;
  const tail = readTailWithOffset(transcriptPath, maxBytes);
  if (!tail || !tail.text) return null;

  const parsed = parseTranscriptActivityInternal(tail.text, {
    agentState: opts.agentState,
    knownMcpServers: opts.knownMcpServers,
    toolsScope: opts.toolsScope
  });
  const snapshot = parsed.snapshot;

  if (parsed.latestTruncatedStatus) {
    const applied = applyTruncatedSwarmStatusFile(
      parsed.latestTruncatedStatus,
      conversationId,
      opts.homedir ?? os.homedir(),
      opts.brainDir,
      parsed.turnIndex,
      parsed.trackedSubagents,
      parsed.subagentById
    );
    if (applied) {
      snapshot.subagents = selectTopSubagents(parsed.trackedSubagents, parsed.turnIndex);
    }
  }

  const needsPrefixSkillsOrMcps = !parsed.sawCheckpoint;
  const needsPrefixSubagentInfo =
    parsed.trackedSubagents.some(s => !s.id || !s.role || !s.model || s.startedAtMs === undefined) ||
    parsed.runningSendRecipients.size > 0;
  if (tail.tailAlignedOffset > 0 && (needsPrefixSkillsOrMcps || needsPrefixSubagentInfo)) {
    const prefix = readPrefixIndex(
      transcriptPath,
      conversationId,
      tail.tailAlignedOffset,
      opts.knownMcpServers ?? [],
      opts.homedir ?? os.homedir(),
      opts.prefixCacheDir
    );
    if (prefix) {
      if (needsPrefixSkillsOrMcps && prefix.skills.length > 0) {
        snapshot.skills = [...new Set([...prefix.skills, ...snapshot.skills])];
      }
      if (needsPrefixSkillsOrMcps && prefix.mcps.length > 0) {
        snapshot.mcps = [...new Set([...prefix.mcps, ...snapshot.mcps])];
      }
      let subagentsUpdated = false;
      for (const sub of parsed.trackedSubagents) {
        const info = (sub.id ? prefix.subagentsById[sub.id] : undefined) ??
          (sub.role ? prefix.subagentsByRole[sub.role.toLowerCase()] : undefined);
        if (!info) continue;
        if (!sub.id && info.id) { sub.id = info.id; subagentsUpdated = true; }
        if (!sub.role && info.role) { sub.role = info.role; sub.title = info.role; subagentsUpdated = true; }
        if (!sub.typeName && info.typeName) { sub.typeName = info.typeName; subagentsUpdated = true; }
        if (!sub.model && info.model) { sub.model = info.model; subagentsUpdated = true; }
        if (sub.startedAtMs === undefined && info.startedAtMs !== undefined) {
          sub.startedAtMs = info.startedAtMs;
          subagentsUpdated = true;
        }
      }
      if (subagentsUpdated) {
        snapshot.subagents = selectTopSubagents(parsed.trackedSubagents, parsed.turnIndex);
      }
      for (const [toolIdx, recipient] of parsed.runningSendRecipients.entries()) {
        const role = prefix.subagentsById[recipient]?.role;
        if (role && snapshot.runningTools[toolIdx]) {
          snapshot.runningTools[toolIdx].target = role;
        }
      }
    }
  }

  const normalizedState = typeof opts.agentState === "string" ? opts.agentState.toLowerCase() : "";
  const isIdle = normalizedState === "idle" || normalizedState === "error";
  const toolsScope: ToolsScope = opts.toolsScope ?? "turn";
  const runningNames = new Set((opts.runningSubagentNames ?? []).map(n => n.toLowerCase()));

  const enrichCandidates = snapshot.subagents
    .filter(sub => {
      if (!sub.id || !needsConcreteSubagentModel(sub.model)) return false;
      const isRunning =
        sub.status === "running" ||
        runningNames.has(sub.role.toLowerCase()) ||
        (sub.prompt !== undefined && runningNames.has(sub.prompt.toLowerCase()));
      return isRunning || (!isIdle && !(toolsScope === "turn" && sub.inCurrentTurn === false));
    })
    .sort((a, b) => {
      const aRun = a.status === "running" || runningNames.has(a.role.toLowerCase()) ? 0 : 1;
      const bRun = b.status === "running" || runningNames.has(b.role.toLowerCase()) ? 0 : 1;
      return aRun - bRun;
    })
    .slice(0, maxEnrichedSubagentFiles);

  for (const sub of enrichCandidates) {
    if (!sub.id) continue;
    const subPath = resolveTranscriptPath(sub.id, opts.homedir, opts.brainDir);
    if (!subPath) continue;
    const model = readSubagentModel(subPath);
    if (model) sub.model = model;
  }
  return snapshot;
}
