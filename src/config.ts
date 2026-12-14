import fs from "node:fs";

export type TitleSource = "title" | "auto" | "first_prompt" | "both";
export type TitlePriority = "low" | "high";
export type TitlePosition = "adaptive" | "inline";
export type ToolsScope = "turn" | "session";
export type UsageStyle = "compact" | "bar";

export interface Config {
  showModel: boolean;
  showPlan: boolean;
  flowHeader: boolean;
  showProgressBar: boolean;
  multiline: boolean;
  color: boolean;
  showGitBranch: boolean;
  showCWD: boolean;
  showAgentState: boolean;
  showCost: boolean;
  showTitle: boolean;
  titleSource: TitleSource;
  titleMaxColumns: number;
  titlePriority: TitlePriority;
  titlePosition: TitlePosition;
  showMode: boolean;
  showIcons: boolean;
  showTokens: boolean;
  showTokenSpeed: boolean;
  showTtft: boolean;
  showCacheHit: boolean;
  showEnv: boolean;
  showTools: boolean;
  showSkills: boolean;
  showMcps: boolean;
  showTodos: boolean;
  showAgents: boolean;
  toolsMaxItems: number;
  toolsScope: ToolsScope;
  contextValue: string;
  usageValue: string;
  usageStyle: UsageStyle;
  debug: boolean;
}

export function defaultConfig(): Config {
  return {
    showModel: true,
    showPlan: false,
    flowHeader: true,
    showProgressBar: true,
    multiline: true,
    color: true,
    showGitBranch: true,
    showCWD: true,
    showAgentState: true,
    showCost: true,
    showTitle: false,
    titleSource: "title",
    titleMaxColumns: 24,
    titlePriority: "low",
    titlePosition: "adaptive",
    showMode: true,
    showIcons: true,
    showTokens: false,
    showTokenSpeed: true,
    showTtft: false,
    showCacheHit: true,
    showEnv: true,
    showTools: true,
    showSkills: true,
    showMcps: true,
    showTodos: false,
    showAgents: true,
    toolsMaxItems: 5,
    toolsScope: "turn",
    contextValue: "both",
    usageValue: "remaining",
    usageStyle: "compact",
    debug: false
  };
}

export function loadFromPaths(paths: string[]): Config {
  for (const configPath of paths) {
    let raw: string;
    try {
      raw = fs.readFileSync(configPath, "utf8");
    } catch {
      continue;
    }
    return parseConfig(raw);
  }
  return defaultConfig();
}

export function parseConfig(raw: string): Config {
  try {
    return merge(defaultConfig(), JSON.parse(stripBom(raw)));
  } catch {
    return defaultConfig();
  }
}

// Notepad and Windows PowerShell's Set-Content -Encoding utf8 start a UTF-8 file with a byte order
// mark, which JSON.parse rejects.
export function stripBom(text: string): string {
  return text.startsWith("\uFEFF") ? text.slice(1) : text;
}

function merge(base: Config, patch: Record<string, unknown>): Config {
  if (typeof patch.show_model === "boolean") base.showModel = patch.show_model;
  if (typeof patch.show_plan === "boolean") base.showPlan = patch.show_plan;
  if (typeof patch.flow_header === "boolean") base.flowHeader = patch.flow_header;
  if (typeof patch.show_progress_bar === "boolean") base.showProgressBar = patch.show_progress_bar;
  if (typeof patch.multiline === "boolean") base.multiline = patch.multiline;
  if (typeof patch.color === "boolean") base.color = patch.color;
  if (typeof patch.show_git_branch === "boolean") base.showGitBranch = patch.show_git_branch;
  if (typeof patch.show_cwd === "boolean") base.showCWD = patch.show_cwd;
  if (typeof patch.show_agent_state === "boolean") base.showAgentState = patch.show_agent_state;
  if (typeof patch.show_cost === "boolean") base.showCost = patch.show_cost;
  if (typeof patch.show_title === "boolean") base.showTitle = patch.show_title;
  if (
    patch.title_source === "title" ||
    patch.title_source === "auto" ||
    patch.title_source === "first_prompt" ||
    patch.title_source === "both"
  ) {
    base.titleSource = patch.title_source;
  }
  if (
    typeof patch.title_max_columns === "number" &&
    Number.isFinite(patch.title_max_columns) &&
    patch.title_max_columns >= 8
  ) {
    base.titleMaxColumns = Math.min(200, Math.trunc(patch.title_max_columns));
  }
  if (patch.title_priority === "low" || patch.title_priority === "high") {
    base.titlePriority = patch.title_priority;
  }
  if (patch.title_position === "adaptive" || patch.title_position === "inline") {
    base.titlePosition = patch.title_position;
  }
  if (typeof patch.show_mode === "boolean") base.showMode = patch.show_mode;
  if (typeof patch.show_icons === "boolean") base.showIcons = patch.show_icons;
  if (typeof patch.show_tokens === "boolean") base.showTokens = patch.show_tokens;
  if (typeof patch.show_token_speed === "boolean") base.showTokenSpeed = patch.show_token_speed;
  if (typeof patch.show_ttft === "boolean") base.showTtft = patch.show_ttft;
  if (typeof patch.show_cache_hit === "boolean") base.showCacheHit = patch.show_cache_hit;
  if (typeof patch.show_env === "boolean") base.showEnv = patch.show_env;
  if (typeof patch.show_tools === "boolean") base.showTools = patch.show_tools;
  if (typeof patch.show_skills === "boolean") base.showSkills = patch.show_skills;
  if (typeof patch.show_mcps === "boolean") base.showMcps = patch.show_mcps;
  if (typeof patch.show_todos === "boolean") base.showTodos = patch.show_todos;
  if (typeof patch.show_agents === "boolean") base.showAgents = patch.show_agents;
  if (
    typeof patch.tools_max_items === "number" &&
    Number.isFinite(patch.tools_max_items) &&
    patch.tools_max_items >= 1
  ) {
    base.toolsMaxItems = Math.min(20, Math.trunc(patch.tools_max_items));
  }
  if (patch.tools_scope === "turn" || patch.tools_scope === "session") {
    base.toolsScope = patch.tools_scope;
  }
  if (typeof patch.context_value === "string" && patch.context_value !== "") base.contextValue = patch.context_value;
  if (typeof patch.usage_value === "string" && patch.usage_value !== "") base.usageValue = patch.usage_value;
  if (patch.usage_style === "compact" || patch.usage_style === "bar") {
    base.usageStyle = patch.usage_style;
  }
  if (typeof patch.debug === "boolean") base.debug = patch.debug;
  return base;
}
