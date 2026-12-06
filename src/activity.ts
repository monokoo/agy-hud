import fs from "node:fs";
import path from "node:path";
import { resolveTranscriptPath, sanitizeTitleText } from "./summary";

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
}

interface RawToolCall {
  name?: unknown;
  args?: Record<string, unknown>;
}

const defaultMaxBytes = 2 * 1024 * 1024;
const subagentMaxBytes = 256 * 1024;
const maxEnrichedSubagents = 16;
const maxEnrichedSubagentFiles = 6;

function parseIsoMs(raw: unknown): number | undefined {
  if (typeof raw !== "string" || raw.trim() === "") return undefined;
  const ms = Date.parse(raw);
  return Number.isFinite(ms) ? ms : undefined;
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

function extractSubagentMetrics(transcriptText: string): {
  model?: string;
  totalTokens?: number;
  startedAtMs?: number;
  endedAtMs?: number;
} {
  let model: string | undefined;
  let totalTokens = 0;
  let hasTokens = false;
  let startedAtMs: number | undefined;
  let endedAtMs: number | undefined;

  for (const line of transcriptText.split("\n")) {
    if (line.length < 10) continue;
    const head = line.slice(0, 260);
    const tsMatch = head.match(/"created_at"\s*:\s*"([^"]+)"/);
    if (tsMatch) {
      const ts = parseIsoMs(tsMatch[1]);
      if (ts !== undefined) {
        if (startedAtMs === undefined) startedAtMs = ts;
        endedAtMs = ts;
      }
    }
    if (!/"type"\s*:\s*"PLANNER_RESPONSE"/.test(head)) continue;
    let entry: {
      model?: unknown;
      input_tokens?: unknown;
      cache_read_tokens?: unknown;
      output_tokens?: unknown;
      created_at?: unknown;
    };
    try {
      entry = JSON.parse(line) as typeof entry;
    } catch {
      continue;
    }
    if (typeof entry.model === "string" && entry.model.trim() !== "") {
      model = entry.model.trim();
    }
    const pos = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v > 0 ? v : 0);
    const stepTokens = pos(entry.input_tokens) + pos(entry.cache_read_tokens) + pos(entry.output_tokens);
    if (stepTokens > 0) {
      totalTokens += stepTokens;
      hasTokens = true;
    }
    const ts = parseIsoMs(entry.created_at);
    if (ts !== undefined) {
      if (startedAtMs === undefined) startedAtMs = ts;
      endedAtMs = ts;
    }
  }

  return {
    model,
    totalTokens: hasTokens ? totalTokens : undefined,
    startedAtMs,
    endedAtMs
  };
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

export function decodeArg(value: unknown): unknown {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  if (trimmed === "") return "";
  const first = trimmed[0];
  if (first === '"' || first === "[" || first === "{" || trimmed === "true" || trimmed === "false" || trimmed === "null" || /^-?\d/.test(trimmed)) {
    try {
      return JSON.parse(trimmed);
    } catch {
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

function readTailText(filePath: string, maxBytes: number): string {
  let fd: number | undefined;
  try {
    fd = fs.openSync(filePath, "r");
    const stat = fs.fstatSync(fd);
    if (stat.size <= 0) return "";
    const readSize = Math.min(stat.size, maxBytes);
    const startOffset = stat.size - readSize;
    const buf = Buffer.alloc(readSize);
    const bytesRead = fs.readSync(fd, buf, 0, readSize, startOffset);
    if (bytesRead <= 0) return "";
    const text = buf.toString("utf8", 0, bytesRead);
    if (startOffset > 0) {
      const nl = text.indexOf("\n");
      return nl >= 0 ? text.slice(nl + 1) : "";
    }
    return text;
  } catch {
    return "";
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

interface TrackedSubagent extends SubagentActivity {
  turnIndex: number;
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

export function parseTranscriptActivity(
  text: string,
  opts: { agentState?: string; knownMcpServers?: readonly string[]; toolsScope?: ToolsScope } = {}
): ActivitySnapshot {
  const knownServers = opts.knownMcpServers ?? [];
  const toolsScope: ToolsScope = opts.toolsScope ?? "turn";
  const counts = new Map<string, { count: number; lastOrder: number }>();
  const skillSet = new Set<string>();
  const mcpSet = new Set<string>();
  let latestSteps: StepsProgress | null = null;
  let order = 0;
  let turnIndex = 0;
  const trackedSubagents: TrackedSubagent[] = [];
  const subagentById = new Map<string, TrackedSubagent>();
  const resetFinishedSteps = () => {
    if (latestSteps !== null && latestSteps.done >= latestSteps.total) {
      latestSteps = null;
    }
  };

  let pendingBatch: Array<{ tc: RawToolCall; subagent?: TrackedSubagent }> = [];
  let completedInBatch = 0;

  const recordCompleted = (tc: RawToolCall) => {
    const rawName = typeof tc.name === "string" ? tc.name.replace(/^default_api:/, "") : "";
    if (!rawName || rawName === "update_steps") return;
    const label = displayToolName(rawName, knownServers, tc.args);
    order += 1;
    const prev = counts.get(label);
    counts.set(label, { count: (prev?.count ?? 0) + 1, lastOrder: order });
  };

  const inspectMetadata = (tc: RawToolCall, createdAtMs?: number): TrackedSubagent | undefined => {
    const rawName = typeof tc.name === "string" ? tc.name.replace(/^default_api:/, "") : "";
    if (!rawName) return undefined;
    if (rawName === "update_steps") {
      const parsed = parseUpdateSteps(tc.args);
      if (parsed) latestSteps = parsed;
      return undefined;
    }
    const skill = extractSkillFromToolCall(rawName, tc.args);
    if (skill) skillSet.add(skill);
    const mcp = extractMcpServer(rawName, knownServers, tc.args);
    if (mcp) mcpSet.add(mcp);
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
      return sub;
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
      return undefined;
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
      return undefined;
    }
    if (rawName === "swarm" && stringArg(tc.args, ["action"]) === "model") {
      const name = sanitizeTitleText(stringArg(tc.args, ["name"])).toLowerCase();
      const nextModel = stringArg(tc.args, ["model"]);
      if (name && nextModel && nextModel.toLowerCase() !== "inherit") {
        for (let i = trackedSubagents.length - 1; i >= 0; i -= 1) {
          const sub = trackedSubagents[i];
          if (sub.typeName === "swarm" && sub.role.toLowerCase() === name) {
            sub.model = nextModel;
            break;
          }
        }
      }
      return undefined;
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
        let firstSub: TrackedSubagent | undefined;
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
          if (!firstSub) firstSub = sub;
        }
        return firstSub;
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
      return sub;
    }
    return undefined;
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
      if (line.includes("conversationId") && line.includes("Created the following subagent")) {
        const idMatch = line.match(/conversationId\\*"\s*:\s*\\*"([0-9A-Za-z_-]{1,128})/);
        if (idMatch && idMatch[1]) {
          const targetSub =
            pendingBatch.find(slot => slot.subagent && !slot.subagent.id)?.subagent ??
            [...trackedSubagents].reverse().find(s => !s.id && s.typeName !== "swarm");
          if (targetSub) {
            targetSub.id = idMatch[1];
            subagentById.set(idMatch[1], targetSub);
            const tsMatch = head.match(/"created_at"\s*:\s*"([^"]+)"/);
            const ts = tsMatch ? parseIsoMs(tsMatch[1]) : undefined;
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
            if (convId && /^[0-9A-Za-z_-]{1,128}$/.test(convId)) {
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
        line.length < 65536 &&
        line.includes('\\"members\\"') &&
        line.includes('\\"board\\"')
      ) {
        const parsed = parseGenericJsonContent(line);
        if (parsed && Array.isArray(parsed.obj.members)) {
          for (const item of parsed.obj.members) {
            if (!item || typeof item !== "object") continue;
            const rec = item as Record<string, unknown>;
            const memberName = sanitizeTitleText(typeof rec.name === "string" ? rec.name : "");
            if (!memberName || memberName.toLowerCase() === "coordinator") continue;
            const stateStr = typeof rec.state === "string" ? rec.state.trim().toLowerCase() : "";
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
              if (mappedStatus === "completed" && targetSub.endedAtMs === undefined && parsed.createdAtMs !== undefined) {
                targetSub.endedAtMs = parsed.createdAtMs;
              }
            }
            if (modelVal && modelVal.toLowerCase() !== "inherit") {
              targetSub.model = modelVal;
            }
            if (convId && !targetSub.id && /^[0-9A-Za-z_-]{1,128}$/.test(convId)) {
              targetSub.id = convId;
              subagentById.set(convId, targetSub);
            }
          }
        }
      }
      if (completedInBatch < pendingBatch.length) {
        const slot = pendingBatch[completedInBatch];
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
            const headTs = head.match(/"created_at"\s*:\s*"([^"]+)"/);
            sub.endedAtMs = parseIsoMs(msgTs?.[1]) ?? parseIsoMs(headTs?.[1]);
          }
        }
      }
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
    const batch: Array<{ tc: RawToolCall; subagent?: TrackedSubagent }> = [];
    for (const item of entry.tool_calls) {
      if (item === null || typeof item !== "object" || Array.isArray(item)) continue;
      const tc = item as RawToolCall;
      const subagent = inspectMetadata(tc, createdAtMs);
      batch.push({ tc, subagent });
    }
    pendingBatch = batch;
    completedInBatch = 0;
  }

  const normalizedState = typeof opts.agentState === "string" ? opts.agentState.toLowerCase() : "";
  const isIdle = normalizedState === "idle" || normalizedState === "error";
  const runningTools: RunningTool[] = [];

  if (isIdle) {
    flushPendingAsCompleted();
  } else {
    for (let i = completedInBatch; i < pendingBatch.length; i += 1) {
      const tc = pendingBatch[i].tc;
      const rawName = typeof tc.name === "string" ? tc.name.replace(/^default_api:/, "") : "";
      if (!rawName || rawName === "update_steps") continue;
      const target = extractToolTarget(rawName, tc.args);
      runningTools.push({
        name: displayToolName(rawName, knownServers, tc.args),
        rawName,
        target: target || undefined
      });
    }
  }

  const completedTools: ToolCount[] = [...counts.entries()]
    .sort((a, b) => b[1].count - a[1].count || b[1].lastOrder - a[1].lastOrder)
    .map(([name, info]) => ({ name, count: info.count }));

  // Keep up to the most recent subagents across the session so payload.subagents from earlier turns
  // can still match their full task title, real model, duration, and token usage.
  const allSubagents = trackedSubagents
    .slice(-maxEnrichedSubagents)
    .map(({ turnIndex: ti, ...rest }) => ({
      ...rest,
      inCurrentTurn: ti === turnIndex || rest.status === "running"
    }));

  return {
    runningTools,
    completedTools,
    skills: [...skillSet],
    mcps: [...mcpSet],
    steps: latestSteps,
    subagents: allSubagents
  };
}

export function collectActivity(conversationId: unknown, opts: CollectActivityOptions = {}): ActivitySnapshot | null {
  const transcriptPath = resolveTranscriptPath(conversationId, opts.homedir, opts.brainDir);
  if (!transcriptPath) return null;
  const text = readTailText(transcriptPath, opts.maxBytes ?? defaultMaxBytes);
  if (!text) return null;
  const snapshot = parseTranscriptActivity(text, {
    agentState: opts.agentState,
    knownMcpServers: opts.knownMcpServers,
    toolsScope: opts.toolsScope
  });
  const normalizedState = typeof opts.agentState === "string" ? opts.agentState.toLowerCase() : "";
  const isIdle = normalizedState === "idle" || normalizedState === "error";
  const toolsScope: ToolsScope = opts.toolsScope ?? "turn";
  const runningNames = new Set((opts.runningSubagentNames ?? []).map(n => n.toLowerCase()));

  const enrichCandidates = snapshot.subagents
    .filter(sub => {
      if (!sub.id) return false;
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
    const subText = readTailText(subPath, subagentMaxBytes);
    if (!subText) continue;
    const metrics = extractSubagentMetrics(subText);
    if (metrics.model) sub.model = metrics.model;
    if (metrics.totalTokens !== undefined) sub.totalTokens = metrics.totalTokens;
    if (sub.startedAtMs === undefined && metrics.startedAtMs !== undefined) {
      sub.startedAtMs = metrics.startedAtMs;
    }
    if (sub.status === "completed" && sub.endedAtMs === undefined && metrics.endedAtMs !== undefined) {
      sub.endedAtMs = metrics.endedAtMs;
    }
  }
  return snapshot;
}
