import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { stripBom } from "./config";

export interface WorkspaceEnv {
  ruleFiles: number;
  ruleLabel: string;
  mcpCount: number;
  mcpNames: string[];
  hookCount: number;
}

export interface CollectWorkspaceEnvOptions {
  cwd?: string;
  homedir?: string;
  maxLevels?: number;
}

const ruleFilenames = ["AGENTS.md", "GEMINI.md", "CLAUDE.md"] as const;
const agentDirNames = [".agents", ".agent", "_agents", "_agent"] as const;

function isFile(filePath: string): boolean {
  try {
    return fs.statSync(filePath).isFile();
  } catch {
    return false;
  }
}

function isDir(dirPath: string): boolean {
  try {
    return fs.statSync(dirPath).isDirectory();
  } catch {
    return false;
  }
}

function exists(targetPath: string): boolean {
  try {
    fs.accessSync(targetPath);
    return true;
  } catch {
    return false;
  }
}

function readJsonObject(filePath: string): Record<string, unknown> | null {
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(stripBom(raw));
    return parsed !== null && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

function collectMcpNamesFromFile(filePath: string, target: Set<string>): void {
  const parsed = readJsonObject(filePath);
  if (!parsed) return;
  const servers = parsed.mcpServers;
  if (servers === null || typeof servers !== "object" || Array.isArray(servers)) return;
  for (const [name, value] of Object.entries(servers as Record<string, unknown>)) {
    if (!name.trim()) continue;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      if ((value as Record<string, unknown>).disabled === true) continue;
    }
    target.add(name.trim());
  }
}

function collectHooksFromFile(filePath: string, seen: Set<string>): void {
  const parsed = readJsonObject(filePath);
  if (!parsed) return;
  for (const [name, value] of Object.entries(parsed)) {
    if (!name.trim()) continue;
    if (value === null || typeof value !== "object" || Array.isArray(value)) continue;
    if ((value as Record<string, unknown>).enabled === false) continue;
    seen.add(`${filePath}::${name}`);
  }
}

function collectMarkdownFiles(dirPath: string, seen: Set<string>): number {
  let count = 0;
  let entries: fs.Dirent[];
  try {
    entries = fs.readdirSync(dirPath, { withFileTypes: true });
  } catch {
    return 0;
  }
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".md")) continue;
    const full = path.join(dirPath, entry.name);
    if (!seen.has(full)) {
      seen.add(full);
      count += 1;
    }
  }
  return count;
}

function walkAncestors(startDir: string, stopDir: string, maxLevels: number): string[] {
  const dirs: string[] = [];
  let current = path.resolve(startDir);
  const resolvedStop = stopDir ? path.resolve(stopDir) : "";
  for (let i = 0; i < maxLevels; i += 1) {
    dirs.push(current);
    if (exists(path.join(current, ".git"))) break;
    if (resolvedStop && current === resolvedStop) break;
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return dirs;
}

export function collectWorkspaceEnv(opts: CollectWorkspaceEnvOptions = {}): WorkspaceEnv {
  const homedir = opts.homedir ?? os.homedir();
  const maxLevels = opts.maxLevels ?? 12;
  const seenRulePaths = new Set<string>();
  const ruleKindCounts = new Map<string, number>();
  const mcpNames = new Set<string>();
  const seenHooks = new Set<string>();

  const addRuleFile = (filePath: string, label: string) => {
    const resolved = path.resolve(filePath);
    if (seenRulePaths.has(resolved) || !isFile(resolved)) return;
    seenRulePaths.add(resolved);
    ruleKindCounts.set(label, (ruleKindCounts.get(label) ?? 0) + 1);
  };

  if (opts.cwd && isDir(opts.cwd)) {
    const ancestors = walkAncestors(opts.cwd, homedir, maxLevels);
    for (const dir of ancestors) {
      for (const name of ruleFilenames) {
        addRuleFile(path.join(dir, name), name);
      }
      for (const agentDir of agentDirNames) {
        const base = path.join(dir, agentDir);
        if (!isDir(base)) continue;
        const added = collectMarkdownFiles(path.join(base, "rules"), seenRulePaths);
        if (added > 0) {
          ruleKindCounts.set("rules", (ruleKindCounts.get("rules") ?? 0) + added);
        }
        collectMcpNamesFromFile(path.join(base, "mcp_config.json"), mcpNames);
        collectHooksFromFile(path.join(base, "hooks.json"), seenHooks);
      }
    }
  }

  if (homedir) {
    const globalConfig = path.join(homedir, ".gemini", "config");
    if (isDir(globalConfig)) {
      for (const name of ruleFilenames) {
        addRuleFile(path.join(globalConfig, name), name);
      }
      const added = collectMarkdownFiles(path.join(globalConfig, "rules"), seenRulePaths);
      if (added > 0) {
        ruleKindCounts.set("rules", (ruleKindCounts.get("rules") ?? 0) + added);
      }
      collectMcpNamesFromFile(path.join(globalConfig, "mcp_config.json"), mcpNames);
      collectHooksFromFile(path.join(globalConfig, "hooks.json"), seenHooks);

      const pluginsDir = path.join(globalConfig, "plugins");
      if (isDir(pluginsDir)) {
        try {
          const entries = fs.readdirSync(pluginsDir, { withFileTypes: true }).slice(0, 50);
          for (const entry of entries) {
            if (!entry.isDirectory()) continue;
            const pluginRoot = path.join(pluginsDir, entry.name);
            collectMcpNamesFromFile(path.join(pluginRoot, "mcp_config.json"), mcpNames);
            collectHooksFromFile(path.join(pluginRoot, "hooks.json"), seenHooks);
          }
        } catch {
          // ignore unreadable plugins dir
        }
      }
    }
  }

  let ruleLabel = "rules";
  if (ruleKindCounts.size === 1) {
    ruleLabel = [...ruleKindCounts.keys()][0];
  } else if (ruleKindCounts.size > 1) {
    const namedDocs = ruleFilenames.filter(name => (ruleKindCounts.get(name) ?? 0) > 0);
    if (namedDocs.length === 1 && (ruleKindCounts.get("rules") ?? 0) === 0) {
      ruleLabel = namedDocs[0];
    }
  }

  return {
    ruleFiles: seenRulePaths.size,
    ruleLabel,
    mcpCount: mcpNames.size,
    mcpNames: [...mcpNames].sort(),
    hookCount: seenHooks.size
  };
}
