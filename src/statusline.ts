import { Config } from "./config";
import { truncateColumns, visibleLen } from "./ansi";
import { Cache, CachedQuotaBucket, formatQuotaAmount, isUnsetResetTime, matchModel, usagePercent as quotaUsagePercent, validQuotaAmount } from "./quota";
import { sanitizeTitleText } from "./summary";
import type { TokenMetrics } from "./tokenMetrics";
import { extractConcisePromptTitle, isGenericSubagentRole, type ActivitySnapshot, type SubagentActivity, type SubagentStatus } from "./activity";
import type { WorkspaceEnv } from "./workspaceEnv";
import path from "node:path";

const colorReset = "\x1b[0m";
const colorBlue = "\x1b[34m";
const colorGreen = "\x1b[32m";
const colorYellow = "\x1b[33m";
const colorCyan = "\x1b[36m";
const colorMagenta = "\x1b[35m";
const colorRed = "\x1b[31m";
const colorOrange = "\x1b[38;5;208m";
const colorMuted = "\x1b[90m";
const colorTitleHighlight = "\x1b[1;97m";

export interface Payload {
  cwd?: string;
  session_id?: string;
  conversation_id?: string;
  conversation_title?: string;
  version?: string;
  transcript_path?: string;
  email?: string;
  model?: {
    id?: string;
    display_name?: string;
    effort?: string;
    // Antigravity CLI 1.6.5+: tightest enabled quota bucket key governing this model.
    quota_bucket?: string;
  };
  context_window?: {
    total_input_tokens?: number;
    total_output_tokens?: number;
    context_window_size?: number;
    used_percentage?: number;
    remaining_percentage?: number;
    current_usage?: unknown;
  };
  quota?: Record<string, OfficialQuotaBucket>;
  agent_state?: string;
  // The Shift+Tab agent mode, Antigravity CLI 1.3.5+. Absent in the default mode.
  cycle_mode?: unknown;
  plan_tier?: string;
  terminal_width?: number;
  vcs?: {
    type?: string;
    branch?: string;
    root?: string;
  };
  workspace?: {
    current_dir?: string;
    project_dir?: string;
  };
  cost?: {
    total_usd?: number;
    subagent_usd?: number;
    estimated?: boolean;
  };
  subagents?: Array<{
    id?: string;
    conversation_id?: string;
    name?: string;
    role?: string;
    title?: string;
    task?: string;
    model?: string;
    status?: string;
  }>;
  task_count?: number;
  artifact_count?: number;
  pending_input_count?: number;
  tool_confirmation_pending?: boolean;
}

interface OfficialQuotaBucket extends CachedQuotaBucket {
  reset_in_seconds?: number;
}

type QuotaWindowDisplay = {
  label: string;
  reset: string;
} & ({ usagePct: number; remainingAmount?: never } | { usagePct?: never; remainingAmount: number });

interface QuotaDisplay {
  selected: QuotaWindowDisplay | null;
  windows: QuotaWindowDisplay[];
}

export interface RenderOptions {
  config: Config;
  quota?: Cache | null;
  tokenMetrics?: TokenMetrics | null;
  workspaceEnv?: WorkspaceEnv | null;
  activity?: ActivitySnapshot | null;
  gitBranch?: string;
  resolvedTitle?: string;
  now?: Date;
}

const effortLabels = new Map([["low", "Low"], ["medium", "Med"], ["high", "High"], ["xhigh", "XHigh"], ["max", "Max"]]);

export function shortModelName(display: string, effort?: string): string {
  let short = display.trim().replace(/^MODEL_PLACEHOLDER_([A-Za-z0-9]+)\b/i, (_, id: string) => id.toUpperCase());
  short = short.split("Gemini").join("");
  short = short.split("Claude").join("");
  short = short.split("Thinking").join("");
  short = short.split("Orchestrator").join("Orch");
  short = short.split("(").join("");
  short = short.split(")").join("");
  short = short.split("Medium").join("Med");
  short = short.trim().split(/\s+/).filter(Boolean).join(" ");
  const suffix = short !== "" && effort !== undefined && !/(?:^|[\s_-])(?:low|med(?:ium)?|(?:extra[ -]?)?high|x[ -]?high|max|extra)$/i.test(short)
    ? effortLabels.get(effort) : undefined;
  const nameWidth = suffix === undefined ? 18 : 17 - suffix.length;
  if (visibleLen(short) > nameWidth) {
    short = `${truncateColumns(short, nameWidth - 3)}...`;
  }
  return suffix === undefined ? short : `${short} ${suffix}`;
}

export function formatCost(usd: number): string {
  if (!Number.isFinite(usd) || usd <= 0) {
    return "$0.00";
  }
  if (usd >= 0.01) {
    return `$${usd.toFixed(2)}`;
  }
  if (usd >= 0.001) {
    return `$${usd.toFixed(3)}`;
  }
  return "<$0.001";
}

const titleColumns = 24;
const adaptiveWideMinWidth = 80;

function renderTitle(raw: unknown, config: Config, maxColsOverride?: number): string {
  if (!config.showTitle || typeof raw !== "string") return "";
  const text = sanitizeTitleText(raw);
  if (visibleLen(text) === 0) return "";
  const highPriority = config.titlePriority === "high";
  const prefix = highPriority ? withIcon(config, " ", "") : "";
  const prefixLen = visibleLen(prefix);
  const maxCols = maxColsOverride ?? config.titleMaxColumns ?? titleColumns;
  const limit = Math.max(2, maxCols - prefixLen);
  const clipped = visibleLen(text) > limit ? `${truncateColumns(text, Math.max(1, limit - 1))}…` : text;
  return colorize(prefix + clipped, highPriority ? colorTitleHighlight : colorMuted, config.color);
}

function packFlowHeaderWithAdaptiveTitle(
  flowSegments: string[],
  rawTitle: unknown,
  config: Config,
  width: number
): string[] {
  const clean = typeof rawTitle === "string" ? sanitizeTitleText(rawTitle) : "";
  if (!config.showTitle || clean === "") {
    return packFlowLines(flowSegments, width);
  }

  // Narrow / phone screens: compact top left-aligned line using full width without decorative rules.
  if (width < adaptiveWideMinWidth) {
    const lines = packFlowLines(flowSegments, width);
    const compact = renderTitle(clean, config, width);
    return compact !== "" ? [compact, ...lines] : lines;
  }

  // Wide & laptop screens: reserve a right-aligned slot on line 1 before packing flow segments so
  // secondary segments naturally wrap onto line 2 instead of pushing the title into an extra row.
  const maxRightCols = Math.min(config.titleMaxColumns, Math.max(12, Math.floor(width * 0.35)));
  const titlePart = renderTitle(clean, config, maxRightCols);
  const titleWidth = visibleLen(titlePart);
  if (titleWidth === 0) {
    return packFlowLines(flowSegments, width);
  }

  const firstLineBudget = Math.max(20, width - titleWidth - 2);
  const lines = packFlowLines(flowSegments, width, firstLineBudget);
  if (lines.length === 0) {
    return [titlePart];
  }

  const free = width - visibleLen(lines[0]);
  if (free >= titleWidth + 2) {
    const next = lines.slice();
    next[0] = `${lines[0]}${" ".repeat(free - titleWidth)}${titlePart}`;
    return next;
  }
  if (free >= 14) {
    const fitted = renderTitle(clean, config, free - 2);
    const fittedWidth = visibleLen(fitted);
    if (fittedWidth > 0 && free >= fittedWidth + 2) {
      const next = lines.slice();
      next[0] = `${lines[0]}${" ".repeat(free - fittedWidth)}${fitted}`;
      return next;
    }
  }
  const fallback = renderTitle(clean, config, width);
  return fallback !== "" ? [fallback, ...lines] : lines;
}

function fitTitleWithParts(
  baseParts: string[],
  rawTitle: unknown,
  config: Config,
  width: number,
  trailingParts: string[],
  minCols: number
): string {
  const natural = visibleLen(renderTitle(rawTitle, config));
  if (natural === 0) return "";
  const nonEmptyBase = baseParts.filter(Boolean);
  const nonEmptyTrailing = trailingParts.filter(Boolean);
  const withoutTitle = joinHeader(...nonEmptyBase, ...nonEmptyTrailing);
  const sepLen = withoutTitle ? 3 : 0;
  const avail = width - visibleLen(withoutTitle) - sepLen;
  if (avail < Math.min(minCols, natural)) return "";
  const cap = Math.min(config.titleMaxColumns ?? titleColumns, avail);
  const rendered = renderTitle(rawTitle, config, cap);
  if (!rendered) return "";
  const candidate = joinHeader(...nonEmptyBase, rendered, ...nonEmptyTrailing);
  return visibleLen(candidate) <= width ? candidate : "";
}

function renderCost(cost: Payload["cost"], config: Config): string {
  const usd = cost?.total_usd;
  if (!config.showCost || typeof usd !== "number" || !Number.isFinite(usd) || usd < 0) return "";
  return colorize(`${cost?.estimated === true ? "~" : ""}${formatCost(usd)}`, colorCyan, config.color);
}

export function render(payload: Payload, opts: RenderOptions): string {
  const config = opts.config;
  const width = (payload.terminal_width ?? 0) <= 0 ? 80 : payload.terminal_width!;
  const modelDisplay = payload.model?.display_name || payload.model?.id || "Gemini";
  const modelSegment = renderModelSegment(shortModelName(modelDisplay, payload.model?.effort), payload.plan_tier ?? "", config) + renderMode(payload.cycle_mode, config);
  const ctxPct = contextPercent(payload.context_window);
  const stateLabel = state(payload.agent_state ?? "");
  const quota = quotaInfo(opts.quota, modelDisplay, payload.quota, opts.now ?? new Date(), payload.model?.quota_bucket);
  const rawTitle = opts.resolvedTitle !== undefined ? opts.resolvedTitle : payload.conversation_title;
  if (config.multiline) {
    return renderMultiline(
      payload,
      config,
      width,
      modelSegment,
      ctxPct,
      quota,
      opts.gitBranch ?? "",
      stateLabel,
      opts.tokenMetrics ?? null,
      rawTitle,
      opts.workspaceEnv ?? null,
      opts.activity ?? null
    );
  }
  return renderSingleLine(payload, config, width, modelSegment, ctxPct, quota, stateLabel, opts.tokenMetrics ?? null, rawTitle);
}

function renderMultiline(
  payload: Payload,
  config: Config,
  width: number,
  modelSegment: string,
  ctxPct: number,
  quota: QuotaDisplay,
  branch: string,
  stateLabel: string,
  tokenMetrics: TokenMetrics | null,
  rawTitle: unknown,
  workspaceEnv: WorkspaceEnv | null,
  activity: ActivitySnapshot | null
): string {
  const modelPart = modelSegment !== "" ? colorize(modelSegment, colorBlue, config.color) : "";
  const cwdPart = config.showCWD && payload.cwd ? colorize(withIcon(config, " ", "") + path.basename(payload.cwd), colorYellow, config.color) : "";
  const gitPart = config.showGitBranch && branch !== "" ? colorize(renderGitSegment(branch, config), colorMagenta, config.color) : "";
  const line1Parts = [modelPart, cwdPart, gitPart].filter(Boolean);
  const stateText = config.showAgentState ? colorize(stateLabel, stateColor(stateLabel), config.color) : "";
  const titleText = renderTitle(rawTitle, config);
  const costText = renderCost(payload.cost, config);

  let lines: string[];
  if (config.flowHeader) {
    let ctx = "Context ";
    if (config.showProgressBar) {
      ctx += `${progressBar(ctxPct, 10, config.color)} `;
    }
    ctx += contextValue(config, payload.context_window, ctxPct);
    if (visibleLen(ctx) > width) {
      ctx = `Context ${formatInt(ctxPct)}%`;
    }
    const usageSegments = config.usageStyle === "compact"
      ? compactQuotaSegments(config, quota)
      : (() => {
          let usage = usageLabel(config, quota, true);
          if (usage !== "" && visibleLen(usage) > width) {
            usage = usageLabel(config, quota, false);
          }
          return usage ? [usage] : [];
        })();
    const { full: tokFull, ttft, speed } = tokenParts(tokenMetrics, config);
    const sessionModel = payload.model?.display_name || payload.model?.id || "";
    const orchLabel = (tokFull !== "" || ttft !== "" || speed !== "") && config.showModel && tokenMetrics?.model && /orchestrator/i.test(sessionModel)
      ? colorize(shortModelName(tokenMetrics.model), colorBlue, config.color)
      : "";
    const envSeg = renderEnvSegment(workspaceEnv, config);
    const confirmSeg = config.showAgents && payload.tool_confirmation_pending === true
      ? colorize("⚠ Confirm", colorYellow, config.color)
      : "";
    const bgSeg = config.showAgents && typeof payload.task_count === "number" && payload.task_count > 0
      ? colorize(`⚙ ${payload.task_count} bg`, colorMuted, config.color)
      : "";
    const adaptiveTitle = config.showTitle && config.titlePosition === "adaptive";
    const flowSegments = [
      modelPart,
      cwdPart,
      gitPart,
      adaptiveTitle ? "" : titleText,
      stateText,
      confirmSeg,
      costText,
      ctx,
      ...usageSegments,
      orchLabel,
      tokFull,
      ttft,
      speed,
      envSeg,
      bgSeg
    ].filter(Boolean);
    lines = adaptiveTitle
      ? packFlowHeaderWithAdaptiveTitle(flowSegments, rawTitle, config, width)
      : packFlowLines(flowSegments, width);
  } else {
    let line1 = joinHeader(...line1Parts, titleText, stateText, costText);
    if (config.titlePriority === "high" && titleText !== "") {
      // High-priority summaries stay visible across narrow windows: drop cost first, then shrink the
      // summary dynamically, then give up cwd and branch before ever dropping the summary itself.
      if (visibleLen(line1) > width) {
        line1 = joinHeader(...line1Parts, titleText, stateText);
      }
      if (visibleLen(line1) > width) {
        const fitted = fitTitleWithParts(line1Parts, rawTitle, config, width, [stateText], 18);
        if (fitted) line1 = fitted;
      }
      if (visibleLen(line1) > width) {
        const noCwd = [modelPart, gitPart].filter(Boolean);
        const fullNoCwd = joinHeader(...noCwd, titleText, stateText);
        line1 = visibleLen(fullNoCwd) <= width ? fullNoCwd : (fitTitleWithParts(noCwd, rawTitle, config, width, [stateText], 12) || line1);
      }
      if (visibleLen(line1) > width) {
        const fitted = fitTitleWithParts([modelPart], rawTitle, config, width, [stateText], 12);
        if (fitted) line1 = fitted;
      }
      if (visibleLen(line1) > width) {
        const fitted = fitTitleWithParts([modelPart], rawTitle, config, width, [], 12);
        if (fitted) line1 = fitted;
      }
      if (visibleLen(line1) > width) {
        line1 = joinHeader(modelPart, stateText);
      }
      if (visibleLen(line1) > width) {
        line1 = modelPart;
      }
    } else {
      // The title is the first thing given up, then cost, then the rest in their existing order.
      line1Parts.push(stateText);
      if (visibleLen(line1) > width) {
        line1 = joinHeader(...line1Parts, costText);
      }
      if (visibleLen(line1) > width) {
        line1 = joinHeader(...line1Parts);
      }
      if (visibleLen(line1) > width) {
        line1 = joinHeader(modelPart, gitPart, stateText);
      }
      if (visibleLen(line1) > width) {
        line1 = joinHeader(modelPart, stateText);
      }
      if (visibleLen(line1) > width) {
        line1 = modelPart;
      }
    }
    line1 = fit(line1, width);

    let ctx = "Context ";
    if (config.showProgressBar) {
      ctx += `${progressBar(ctxPct, 10, config.color)} `;
    }
    ctx += contextValue(config, payload.context_window, ctxPct);

    let line2 = joinHeader(ctx, usageLabel(config, quota, true));
    if (visibleLen(line2) > width) {
      const usageNoBar = usageLabel(config, quota, false);
      line2 = joinHeader(`Context ${contextValue(config, payload.context_window, ctxPct)}`, usageNoBar);
      if (visibleLen(line2) > width) {
        line2 = joinHeader(`Context ${formatInt(ctxPct)}%`, usageNoBar);
      }
    }
    if (visibleLen(line2) > width) {
      let coreUsage = "";
      if (quota.selected) {
        coreUsage = `Use ${usageValue(config, quota.selected)}`;
      }
      line2 = join(`Ctx ${formatInt(ctxPct)}%`, coreUsage);
    }
    if (visibleLen(line2) > width) {
      line2 = `${formatInt(ctxPct)}%`;
    }
    line2 = fit(line2, width);
    lines = [line1, line2];
    const tokenLine = renderTokenLine(tokenMetrics, config, width, payload.model?.display_name || payload.model?.id || "");
    if (tokenLine !== "") lines.push(tokenLine);
    const envLine = renderEnvLine(workspaceEnv, config, width, payload);
    if (envLine !== "") lines.push(envLine);
  }
  lines.push(...renderToolsLines(activity, config, width));
  const skillsLine = renderNamedListLine("Skills", activity?.skills ?? [], config.showSkills, config, width);
  const mcpsLine = renderNamedListLine("MCPs", activity?.mcps ?? [], config.showMcps, config, width);
  if (config.flowHeader && skillsLine !== "" && mcpsLine !== "") {
    const sep = colorize(" │ ", colorMuted, config.color);
    const combined = `${skillsLine}${sep}${mcpsLine}`;
    if (visibleLen(combined) <= width) {
      lines.push(combined);
    } else {
      lines.push(skillsLine, mcpsLine);
    }
  } else {
    if (skillsLine !== "") lines.push(skillsLine);
    if (mcpsLine !== "") lines.push(mcpsLine);
  }
  lines.push(...renderAgentsLines(payload, activity, config, width));
  lines.push(...renderTodoLines(activity, config, width));
  return lines.join("\n");
}

function renderSingleLine(payload: Payload, config: Config, width: number, modelSegment: string, ctxPct: number, quota: QuotaDisplay, stateLabel: string, tokenMetrics: TokenMetrics | null, rawTitle: unknown): string {
  const coloredBadge = colorize(modelSegment, colorBlue, config.color);
  const ctx = `Ctx ${contextValue(config, payload.context_window, ctxPct)}`;
  let tokens = tokenDetail(payload.context_window);
  if (tokens !== "" && config.contextValue === "percent") {
    tokens = colorize(tokens, colorMuted, config.color);
  } else {
    tokens = "";
  }
  const usage = colorize(usageLabel(config, quota, false), colorMuted, config.color);
  const stateText = config.showAgentState ? colorize(stateLabel, stateColor(stateLabel), config.color) : "";
  const costText = renderCost(payload.cost, config);
  const titleText = renderTitle(rawTitle, config);
  const { single: tokText, speed: speedText } = tokenParts(tokenMetrics, config);
  let bar = "";
  if (config.showProgressBar) {
    bar = progressBar(ctxPct, 10, config.color);
  }
  if (config.titlePriority === "high" && titleText !== "") {
    // Cost goes first, then the title shrinks, then the details go. Context and Usage outrank the
    // title: where it does not fit beside them, the levels below leave it out.
    const natural = visibleLen(titleText);
    const high: Array<[number, string[], string[]]> = [
      [natural, [coloredBadge, ctx, tokens, bar, usage, tokText, speedText], [stateText, costText]],
      [18, [coloredBadge, ctx, tokens, bar, usage, tokText, speedText], [stateText]],
      [18, [coloredBadge, ctx, tokens, bar, usage, tokText], [stateText]],
      [18, [coloredBadge, ctx, tokens, bar, usage], [stateText]],
      [18, [coloredBadge, ctx, bar, usage], [stateText]],
      [12, [coloredBadge, ctx, usage], [stateText]]
    ];
    for (const [minCols, before, after] of high) {
      const avail = width - visibleLen(join(...before, ...after)) - 2;
      if (avail < Math.min(minCols, natural)) continue;
      const line = join(...before, renderTitle(rawTitle, config, Math.min(config.titleMaxColumns, avail)), ...after);
      if (visibleLen(line) <= width) return line;
    }
  }
  const levels = [
    [coloredBadge, ctx, tokens, bar, usage, tokText, speedText, config.titlePriority === "high" ? "" : titleText, stateText, costText],
    [coloredBadge, ctx, tokens, bar, usage, tokText, speedText, stateText, costText],
    [coloredBadge, ctx, tokens, bar, usage, tokText, stateText, costText],
    [coloredBadge, ctx, tokens, bar, usage, stateText, costText],
    [coloredBadge, ctx, tokens, bar, usage, stateText],
    [coloredBadge, ctx, bar, usage, stateText],
    [coloredBadge, ctx, usage, stateText],
    [coloredBadge, ctx, stateText],
    [ctx, stateText],
    [`${formatInt(ctxPct)}%`, stateLabel]
  ];
  for (const parts of levels) {
    const line = join(...parts);
    if (visibleLen(line) <= width) {
      return line;
    }
  }
  return fit(`${formatInt(ctxPct)}% ${stateLabel}`, width);
}

function tokenParts(metrics: TokenMetrics | null, config: Config) {
  let full = "", short = "", bare = "", single = "";
  const pos = (n: unknown) => typeof n === "number" && Number.isFinite(n) && n > 0 ? n : 0;
  if (config.showTokens && metrics) {
    const inp = pos(metrics.inputTokens), out = pos(metrics.outputTokens), ratio = metrics.cacheHitRatio;
    if (inp + out > 0) {
      bare = `Tokens ${formatTokens(inp + out)}`;
      const pct = typeof ratio === "number" && Number.isFinite(ratio) ? clampInt(Math.trunc(ratio * 100 + 0.5)) : null;
      const paint = (text: string) => pct === null ? "" : ` ${colorize(`(${formatInt(pct)}% ${text})`, hitColor(pct), config.color)}`;
      full = `${bare} [in ${formatTokens(inp)}${paint("cached")} · out ${formatTokens(out)}]`;
      short = `${bare}${paint("hit")}`;
      single = colorize(pct === null ? bare : `${bare} (${formatInt(pct)}% hit)`, colorMuted, config.color);
    }
  } else if (config.showCacheHit && metrics) {
    const ratio = metrics.cacheHitRatio;
    if (typeof ratio === "number" && Number.isFinite(ratio)) {
      const clamped = Math.max(0, Math.min(100, ratio * 100));
      const label = `${clamped.toFixed(1)}%`;
      const pctInt = clampInt(Math.trunc(clamped + 0.5));
      full = `${colorize("Cache hit", colorMuted, config.color)} ${colorize(label, hitColor(pctInt), config.color)}`;
      short = `${colorize("Cache", colorMuted, config.color)} ${colorize(label, hitColor(pctInt), config.color)}`;
      bare = colorize(label, hitColor(pctInt), config.color);
      single = short;
    }
  }
  const ttftVal = config.showTokenSpeed && config.showTtft ? pos(metrics?.ttftSeconds) : 0;
  const tpsVal = config.showTokenSpeed ? pos(metrics?.tokensPerSecond) : 0;
  const ttft = ttftVal > 0 ? colorize(`TTFT ${ttftVal.toFixed(1)}s`, colorMuted, config.color) : "";
  const speed = tpsVal > 0 ? colorize(`${tpsVal >= 10 ? Math.round(tpsVal) : tpsVal.toFixed(1)} tok/s`, colorCyan, config.color) : "";
  return { full, short, bare, single, ttft, speed };
}

function renderEnvSegment(env: WorkspaceEnv | null, config: Config): string {
  if (!config.showEnv || !env) return "";
  const parts: string[] = [];
  if (env.ruleFiles > 0) parts.push(`${env.ruleFiles} ${env.ruleLabel}`);
  if (env.mcpCount > 0) parts.push(`${env.mcpCount} MCPs`);
  if (env.hookCount > 0) parts.push(`${env.hookCount} hooks`);
  if (parts.length === 0) return "";
  return colorize(parts.join(" │ "), colorMuted, config.color);
}

function renderEnvLine(env: WorkspaceEnv | null, config: Config, width: number, payload?: Payload): string {
  const parts: string[] = [];
  const envSeg = renderEnvSegment(env, config);
  if (envSeg !== "") parts.push(envSeg);
  if (config.showAgents && payload?.tool_confirmation_pending === true) {
    parts.push(colorize("⚠ Confirm", colorYellow, config.color));
  }
  if (config.showAgents && typeof payload?.task_count === "number" && payload.task_count > 0) {
    parts.push(colorize(`⚙ ${payload.task_count} bg`, colorMuted, config.color));
  }
  if (parts.length === 0) return "";
  return fit(parts.join(colorize(" │ ", colorMuted, config.color)), width);
}

function packFlowLines(segments: string[], width: number, firstLineMaxWidth: number = width): string[] {
  const lines: string[] = [];
  let current = "";
  const firstMax = Math.max(1, Math.min(width, firstLineMaxWidth));
  const limitForCurrent = () => (lines.length === 0 ? firstMax : width);
  for (const seg of segments) {
    if (!seg) continue;
    if (current === "") {
      current = fit(seg, limitForCurrent());
      continue;
    }
    const candidate = `${current} │ ${seg}`;
    if (visibleLen(candidate) <= limitForCurrent()) {
      current = candidate;
    } else {
      lines.push(current);
      current = fit(seg, width);
    }
  }
  if (current !== "") lines.push(current);
  return lines;
}

function clipText(text: string, maxCols: number): string {
  if (maxCols <= 0) return "";
  if (visibleLen(text) <= maxCols) return text;
  if (maxCols === 1) return "…";
  return `${truncateColumns(text, maxCols - 1)}…`;
}

function renderToolsLines(activity: ActivitySnapshot | null, config: Config, width: number): string[] {
  if (!config.showTools || !activity) return [];
  const c = config.color;
  const items: string[] = [];
  const running = activity.runningTools;
  const maxRunning = 2;
  const targetCap = Math.max(8, Math.min(28, Math.floor(width * 0.4)));
  const maxToolNameCols = 26;
  // Completed tools stay anchored on the left in first-seen order; running tools append at the end
  // so starting or finishing a tool never shifts the rest of the line horizontally.
  for (const done of activity.completedTools.slice(-config.toolsMaxItems)) {
    items.push(`${colorize("✓", colorGreen, c)} ${colorize(`${clipText(done.name, maxToolNameCols)} ×${done.count}`, colorMuted, c)}`);
  }
  for (const tool of running.slice(0, maxRunning)) {
    const target = tool.target ? colorize(`: ${clipText(tool.target, targetCap)}`, colorMuted, c) : "";
    items.push(`${colorize("◐", colorYellow, c)} ${colorize(clipText(tool.name, maxToolNameCols), colorCyan, c)}${target}`);
  }
  if (running.length > maxRunning) {
    items.push(colorize(`+${running.length - maxRunning} running`, colorYellow, c));
  }
  if (items.length === 0) return [];

  const sep = colorize(" │ ", colorMuted, c);
  const lines: string[] = [];
  let current = "";
  for (const item of items) {
    if (current === "") {
      current = fit(item, width);
      continue;
    }
    const candidate = `${current}${sep}${item}`;
    if (visibleLen(candidate) <= width) {
      current = candidate;
    } else if (lines.length === 0) {
      lines.push(current);
      current = fit(item, width);
    } else {
      break;
    }
  }
  if (current !== "") lines.push(current);
  return lines;
}

const namedListMaxVisible = 4;

function renderNamedListLine(
  label: string,
  names: readonly string[],
  enabled: boolean,
  config: Config,
  width: number
): string {
  if (!enabled || names.length === 0) return "";
  const c = config.color;
  const prefix = `${colorize("✓", colorGreen, c)} ${colorize(`${label} (${names.length}):`, colorMuted, c)} `;
  const avail = width - visibleLen(prefix);
  if (avail <= 2) {
    return fit(`${colorize("✓", colorGreen, c)} ${colorize(`${label} (${names.length})`, colorMuted, c)}`, width);
  }
  const initialCount = Math.min(names.length, namedListMaxVisible);
  for (let count = initialCount; count >= 1; count -= 1) {
    // Keep first-seen order without reshuffling on repeats; when exceeding the cap, slide to the latest items.
    const shown = names.slice(-count).join(", ");
    const remaining = names.length - count;
    const morePlain = remaining > 0 ? `, +${remaining} more` : "";
    if (visibleLen(shown) + visibleLen(morePlain) <= avail) {
      const moreColored = remaining > 0 ? colorize(morePlain, colorMuted, c) : "";
      return `${prefix}${colorize(shown, colorCyan, c)}${moreColored}`;
    }
  }
  const latestName = names[names.length - 1];
  const remaining = names.length - 1;
  const morePlain = remaining > 0 ? `, +${remaining} more` : "";
  const moreWidth = visibleLen(morePlain);
  if (remaining > 0 && avail > moreWidth + 2) {
    const clippedLatest = clipText(latestName, avail - moreWidth);
    return `${prefix}${colorize(clippedLatest, colorCyan, c)}${colorize(morePlain, colorMuted, c)}`;
  }
  return `${prefix}${colorize(clipText(latestName, avail), colorCyan, c)}`;
}

const subagentModelAliases = new Map<string, string>([
  ["flash_lite", "Flash Lite"],
  ["flash-lite", "Flash Lite"],
  ["flash", "Flash"],
  ["pro", "Pro"]
]);

function normalizeSubagentModelString(raw: string, effort?: string): string {
  const value = raw.trim();
  if (value === "") return "";
  const aliased = subagentModelAliases.get(value.toLowerCase());
  if (aliased) return aliased;

  const placeholderMatch = value.match(/^MODEL_PLACEHOLDER_([A-Za-z0-9]+)$/i);
  if (placeholderMatch && placeholderMatch[1]) {
    return placeholderMatch[1].toUpperCase();
  }
  if (/^MODEL_[A-Z0-9_]+$/.test(value)) {
    const trimmed = value.replace(/^MODEL_(?:GOOGLE_)?(?:GEMINI_)?/, "").replace(/_/g, " ");
    return shortModelName(trimmed, effort);
  }
  if (/^[a-z0-9._-]+$/i.test(value) && value.includes("-")) {
    const cleaned = value
      .replace(/^(?:gemini|claude)-/i, "")
      .replace(/\bextra-high\b/gi, "xhigh")
      .replace(/\b(\d+)-(\d+)\b/g, "$1.$2")
      .split("-")
      .filter(Boolean)
      .map(part => {
        const low = part.toLowerCase();
        if (low === "medium") return "Med";
        if (low === "xhigh") return "XHigh";
        if (/^\d/.test(part)) return part;
        return title(part);
      })
      .join(" ");
    return shortModelName(cleaned, effort);
  }
  const normalized = value
    .replace(/\bextra[\s-]+high\b/gi, "XHigh")
    .replace(/\bx[\s-]?high\b/gi, "XHigh")
    .replace(/\bmedium\b/gi, "Med");
  return shortModelName(normalized, effort);
}

function stripEffortSuffix(modelLabel: string): string {
  return modelLabel
    .replace(/\s+(?:minimal|low|med|medium|high|xhigh|max)$/i, "")
    .trim()
    .toLowerCase();
}

const leadingVersionRegex = /^(\d+(?:\.\d+)?)\s+(.+)$/;

function stripVersionPrefix(modelLabel: string): string {
  const m = modelLabel.match(leadingVersionRegex);
  return m ? m[2] : modelLabel;
}

// Subagent launch args often omit the major generation number (e.g. "Gemini Neon (High)" vs parent
// "Gemini 4 Neon (High)"). Align the omitted version prefix when both share the same model family
// so chips stay uniform and same-model subagents are not miscolored as heterogeneous.
function alignSubagentModelWithParent(modelLabel: string, parentModel: string): string {
  if (!modelLabel || !parentModel || leadingVersionRegex.test(modelLabel)) {
    return modelLabel;
  }
  const parentVer = parentModel.match(leadingVersionRegex);
  if (!parentVer) return modelLabel;
  const parentFamily = stripEffortSuffix(parentVer[2]);
  const childFamily = stripEffortSuffix(modelLabel);
  if (parentFamily !== "" && parentFamily === childFamily) {
    return `${parentVer[1]} ${modelLabel}`;
  }
  return modelLabel;
}

function formatSubagentModel(raw: string | undefined, payload: Payload, parentModel?: string): string {
  const value = raw?.trim() || "";
  if (value === "" || value.toLowerCase() === "inherit") {
    const parent = payload.model?.display_name || payload.model?.id || "";
    return parent ? normalizeSubagentModelString(parent, payload.model?.effort) : "";
  }
  const formatted = normalizeSubagentModelString(value);
  return parentModel ? alignSubagentModelWithParent(formatted, parentModel) : formatted;
}

function normalizeSubagentStatus(raw: unknown): SubagentStatus {
  if (typeof raw !== "string") return "completed";
  switch (raw.trim().toLowerCase()) {
    case "running":
    case "working":
    case "thinking":
    case "tool_use":
    case "in_progress":
    case "waiting_for_dependents":
      return "running";
    case "failed":
    case "error":
      return "failed";
    default:
      return "completed";
  }
}

function filterVisibleSubagents(subagents: SubagentActivity[], payload: Payload, config: Config): SubagentActivity[] {
  const normalizedState = typeof payload.agent_state === "string" ? payload.agent_state.toLowerCase() : "";
  const isIdle = normalizedState === "idle" || normalizedState === "error";
  return subagents.filter(s => {
    if (s.status === "running") return true;
    if (isIdle) return false;
    if (config.toolsScope === "turn" && s.inCurrentTurn === false) return false;
    return true;
  });
}

function subagentStatusRank(status: SubagentStatus): number {
  if (status === "running") return 0;
  if (status === "failed") return 1;
  return 2;
}

function compareLex(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

interface OrderedSubagent {
  sub: SubagentActivity;
  transcriptOrder: number;
}

function sortSubagents(items: OrderedSubagent[]): SubagentActivity[] {
  return items
    .slice()
    .sort((a, b) => {
      const rankDiff = subagentStatusRank(a.sub.status) - subagentStatusRank(b.sub.status);
      if (rankDiff !== 0) return rankDiff;
      const aStart = a.sub.startedAtMs;
      const bStart = b.sub.startedAtMs;
      if (aStart !== undefined && bStart !== undefined && aStart !== bStart) {
        return aStart - bStart;
      }
      if (aStart !== undefined && bStart === undefined) return -1;
      if (aStart === undefined && bStart !== undefined) return 1;
      if (a.transcriptOrder !== b.transcriptOrder) {
        return a.transcriptOrder - b.transcriptOrder;
      }
      return (
        compareLex(a.sub.role.toLowerCase(), b.sub.role.toLowerCase()) ||
        compareLex(a.sub.title.toLowerCase(), b.sub.title.toLowerCase()) ||
        compareLex(a.sub.model ?? "", b.sub.model ?? "") ||
        compareLex(a.sub.id ?? "", b.sub.id ?? "")
      );
    })
    .map(item => item.sub);
}

export function extractSubagentDisplayName(rawName: string): string {
  const clean = sanitizeTitleText(rawName);
  if (!clean) return "";
  const swarmMatch = clean.match(/(?:^|:\s*)swarm\s+worker\s*\((.+)\)\s*$/i);
  if (swarmMatch && swarmMatch[1]) {
    return sanitizeTitleText(swarmMatch[1]);
  }
  const prefixed = clean.match(/^(?:worker|self|research|agent|subagent)\s*:\s*(.+)$/i);
  if (prefixed && prefixed[1]) {
    const rest = sanitizeTitleText(prefixed[1]);
    if (rest && !isGenericSubagentRole(rest)) return rest;
  }
  return "";
}

function modelHasEffort(raw: string): boolean {
  return /(?:^|[\s(_-])(minimal|low|med|medium|(?:extra[\s-]+)?high|x[\s-]?high|max|thinking)(?:$|[\s)_-])/i.test(raw);
}

function chooseSubagentModel(transcriptModel: string | undefined, payloadModel: string | undefined): string | undefined {
  const t = transcriptModel?.trim() || "";
  const p = payloadModel?.trim() || "";
  const tValid = t !== "" && t.toLowerCase() !== "inherit";
  const pValid = p !== "" && p.toLowerCase() !== "inherit";
  if (tValid && pValid) {
    const tIsAlias = subagentModelAliases.has(t.toLowerCase());
    const pIsAlias = subagentModelAliases.has(p.toLowerCase());
    // Live CLI payload reflects runtime model switches (e.g. swarm action=model) and concrete model
    // names, so prefer it whenever it already carries explicit effort.
    if (modelHasEffort(p)) return p;
    // If live payload lacks effort while transcript carries effort for the same base model, keep
    // transcript so effort stays visible; if the base model changed, trust the live payload.
    if (modelHasEffort(t) && !tIsAlias) {
      if (pIsAlias) return t;
      const pBase = stripEffortSuffix(normalizeSubagentModelString(p));
      const tBase = stripEffortSuffix(normalizeSubagentModelString(t));
      if (pBase !== "" && (pBase === tBase || stripVersionPrefix(pBase) === stripVersionPrefix(tBase))) return t;
    }
    if (pIsAlias && !tIsAlias) return t;
    return p;
  }
  if (pValid) return p;
  if (tValid) return t;
  return undefined;
}

function looksLikeRawPrompt(raw: string): boolean {
  return raw.length > 36 || /[\r\n`*]/.test(raw) || /(?:\.\s+|;\s+|[。；])/.test(raw);
}

function mergeSubagents(payload: Payload, activity: ActivitySnapshot | null, config: Config): SubagentActivity[] {
  const fromTranscript = (activity?.subagents ?? []).map(s => ({ ...s }));
  // When CLI explicitly provides payload.subagents (even empty []), treat it as the authoritative
  // live list so stale/killed transcript subagents cannot appear as phantom running agents.
  if (!Array.isArray(payload.subagents)) {
    const visible = filterVisibleSubagents(fromTranscript, payload, config);
    return sortSubagents(visible.map((sub, idx) => ({ sub, transcriptOrder: idx })));
  }
  if (payload.subagents.length === 0) {
    return [];
  }

  // Antigravity CLI iterates a Go map when serializing payload.subagents, so the incoming order is
  // randomized on every redraw. Normalize and order candidates deterministically (running first)
  // before matching against transcript entries so a completed entry can never steal a running one's
  // transcript metadata.
  const candidates = payload.subagents
    .filter((p): p is NonNullable<Payload["subagents"]>[number] => Boolean(p && typeof p === "object"))
    .map(p => {
      const pId = sanitizeTitleText(p.conversation_id || p.id || "");
      const rawRole = typeof p.role === "string" ? p.role : "";
      const pRole = sanitizeTitleText(rawRole);
      const pName = sanitizeTitleText(p.name || "");
      const workerName = extractSubagentDisplayName(pName);
      const pModel = sanitizeTitleText(p.model || "");
      const payloadTitle = sanitizeTitleText(p.title || p.task || "");
      const status = normalizeSubagentStatus(p.status);
      return { pId, rawRole, pRole, pName, workerName, pModel, payloadTitle, status };
    })
    .filter(c => Boolean(c.pRole || c.pName || c.pId))
    .sort((a, b) =>
      subagentStatusRank(a.status) - subagentStatusRank(b.status) ||
      compareLex(a.pId, b.pId) ||
      compareLex((a.workerName || a.pName).toLowerCase(), (b.workerName || b.pName).toLowerCase()) ||
      compareLex(a.pRole.toLowerCase(), b.pRole.toLowerCase()) ||
      compareLex(a.pModel, b.pModel)
    );

  const sharedNameCounts = new Map<string, number>();
  for (const c of candidates) {
    const key = (c.workerName || c.pName).toLowerCase();
    if (!key) continue;
    sharedNameCounts.set(key, (sharedNameCounts.get(key) ?? 0) + 1);
  }

  const used = new Set<number>();
  const findNewestUnused = (
    status: SubagentStatus,
    predicate: (entry: SubagentActivity) => boolean
  ): number => {
    for (let i = fromTranscript.length - 1; i >= 0; i -= 1) {
      if (used.has(i)) continue;
      if (fromTranscript[i].status === status && predicate(fromTranscript[i])) return i;
    }
    for (let i = fromTranscript.length - 1; i >= 0; i -= 1) {
      if (used.has(i)) continue;
      if (predicate(fromTranscript[i])) return i;
    }
    return -1;
  };

  const merged: OrderedSubagent[] = [];
  for (const c of candidates) {
    let matchIdx = -1;
    // Pass 1: exact conversation ID match.
    if (c.pId) {
      matchIdx = findNewestUnused(c.status, s => s.id === c.pId);
    }
    // Pass 2: exact swarm worker name match (e.g. "worker: Swarm Worker (prep-fixer)" -> "prep-fixer").
    if (matchIdx < 0 && c.workerName) {
      const targetWorker = c.workerName.toLowerCase();
      matchIdx = findNewestUnused(c.status, s => s.role.toLowerCase() === targetWorker);
    }
    // Pass 3: exact role match, preferring same status and most recent entry.
    if (matchIdx < 0 && c.pRole) {
      const targetRole = c.pRole.toLowerCase();
      matchIdx = findNewestUnused(c.status, s => s.role.toLowerCase() === targetRole);
    }
    // Pass 4: exact prompt match, then longest prefix match for CLI-truncated transcript briefs
    // (Antigravity CLI populates payload.subagents[].role with the full Prompt/brief while compact
    // transcript.jsonl truncates long tool_calls args around ~1.5 KB).
    if (matchIdx < 0 && c.pRole) {
      const targetPrompt = c.pRole.toLowerCase();
      matchIdx = findNewestUnused(c.status, s => s.prompt !== undefined && s.prompt.toLowerCase() === targetPrompt);
      if (matchIdx < 0 && targetPrompt.length >= 64) {
        const minPrefixLen = 64;
        const pickLongestPrefix = (requireSameStatus: boolean): number => {
          let bestIdx = -1;
          let bestLen = 0;
          for (let i = fromTranscript.length - 1; i >= 0; i -= 1) {
            if (used.has(i)) continue;
            const entry = fromTranscript[i];
            if (requireSameStatus && entry.status !== c.status) continue;
            if (!entry.prompt) continue;
            const sp = entry.prompt.toLowerCase();
            if (sp.length < minPrefixLen) continue;
            if (targetPrompt.startsWith(sp) || sp.startsWith(targetPrompt)) {
              const overlap = Math.min(sp.length, targetPrompt.length);
              if (overlap > bestLen) {
                bestLen = overlap;
                bestIdx = i;
              }
            }
          }
          return bestIdx;
        };
        matchIdx = pickLongestPrefix(true);
        if (matchIdx < 0) {
          matchIdx = pickLongestPrefix(false);
        }
      }
    }
    // Pass 5: exact name match against role only when role is absent (never match loosely by generic
    // typeName like "research" when a distinct role is present).
    if (matchIdx < 0 && !c.pRole && c.pName) {
      const targetName = c.pName.toLowerCase();
      matchIdx = findNewestUnused(c.status, s => s.role.toLowerCase() === targetName);
    }

    if (matchIdx >= 0) {
      used.add(matchIdx);
      const matched = fromTranscript[matchIdx];
      merged.push({
        sub: {
          ...matched,
          role: c.workerName || matched.role,
          title: c.payloadTitle || c.workerName || matched.title,
          model: chooseSubagentModel(matched.model, c.pModel),
          status: c.status
        },
        transcriptOrder: matchIdx
      });
    } else {
      const cleanedRole = c.rawRole ? extractConcisePromptTitle(c.rawRole) || c.pRole : "";
      const nameCandidate = c.workerName || c.pName;
      const isDuplicateName = nameCandidate !== "" && (sharedNameCounts.get(nameCandidate.toLowerCase()) ?? 0) > 1;
      const preferName =
        Boolean(c.workerName) ||
        (Boolean(c.pName) && !isGenericSubagentRole(c.pName) && !isDuplicateName && (!c.rawRole || looksLikeRawPrompt(c.rawRole)));
      const fallbackLabel =
        isDuplicateName && cleanedRole
          ? cleanedRole
          : (c.workerName || (preferName ? c.pName : cleanedRole || c.pName));
      const titleText = c.payloadTitle
        ? (fallbackLabel && !c.payloadTitle.toLowerCase().startsWith(fallbackLabel.toLowerCase())
          ? `${fallbackLabel}: ${c.payloadTitle}`
          : c.payloadTitle)
        : fallbackLabel;
      merged.push({
        sub: {
          id: c.pId || undefined,
          role: fallbackLabel || "subagent",
          title: titleText,
          model: chooseSubagentModel(undefined, c.pModel),
          status: c.status,
          // Unmatched completed entries come from session-lifetime CLI subagent maps (often scrolled
          // past the transcript tail or from earlier turns); keep running and failed items visible.
          inCurrentTurn: c.status === "running" || c.status === "failed"
        },
        transcriptOrder: Number.MAX_SAFE_INTEGER
      });
    }
  }
  const visible = merged.filter(item => filterVisibleSubagents([item.sub], payload, config).length > 0);
  return sortSubagents(visible);
}

function subagentChipLabel(sub: SubagentActivity): string {
  const role = sanitizeTitleText(sub.role);
  if (role && !isGenericSubagentRole(role) && !looksLikeRawPrompt(role)) {
    return role;
  }
  return sanitizeTitleText(sub.title) || role || "subagent";
}

function renderSubagentChip(
  sub: SubagentActivity,
  payload: Payload,
  parentModel: string,
  config: Config,
  maxChipWidth: number
): string {
  const c = config.color;
  const marker = sub.status === "running"
    ? colorize("◐", colorYellow, c)
    : sub.status === "failed"
      ? colorize("✗", colorRed, c)
      : colorize("✓", colorGreen, c);
  const labelColor = sub.status === "running"
    ? colorCyan
    : sub.status === "failed"
      ? colorRed
      : colorMuted;

  const modelLabel = formatSubagentModel(sub.model, payload, parentModel);
  const modelDiffers = Boolean(modelLabel && parentModel && modelLabel !== parentModel);
  const modelColor = modelDiffers ? colorMagenta : colorBlue;

  const modelSuffix = modelLabel
    ? `${colorize(" · ", colorMuted, c)}${colorize(modelLabel, modelColor, c)}`
    : "";

  const label = subagentChipLabel(sub);
  const lead = `${marker} `;
  const preferredLabelCap = 24;

  // Always preserve model+effort first, clipping label when space is tight.
  for (const minLabel of [6, 3] as const) {
    const avail = Math.min(preferredLabelCap, maxChipWidth - visibleLen(lead) - visibleLen(modelSuffix));
    if (avail >= minLabel) {
      return `${lead}${colorize(clipText(label, avail), labelColor, c)}${modelSuffix}`;
    }
  }
  if (modelLabel) {
    return fit(`${lead}${colorize(modelLabel, modelColor, c)}`, maxChipWidth);
  }
  return fit(`${lead}${colorize(label, labelColor, c)}`, maxChipWidth);
}

function renderAgentsLines(
  payload: Payload,
  activity: ActivitySnapshot | null,
  config: Config,
  width: number
): string[] {
  if (!config.showAgents) return [];
  const subagents = mergeSubagents(payload, activity, config);
  if (subagents.length === 0) return [];

  const c = config.color;
  const parentModel = formatSubagentModel(undefined, payload);
  const prefix = colorize(`Agents (${subagents.length}): `, colorMuted, c);
  const sep = colorize(" │ ", colorMuted, c);
  const firstLineChipCap = Math.max(12, width - visibleLen(prefix));
  const renderChip = (sub: SubagentActivity, cap: number) =>
    renderSubagentChip(sub, payload, parentModel, config, cap);

  const maxLines = 2;
  const lines: string[] = [];
  let current = prefix;
  let currentHasChip = false;
  let renderedCount = 0;

  const appendMoreIndicator = () => {
    const remaining = subagents.length - renderedCount;
    if (remaining <= 0) return;
    const more = colorize(`+${remaining} more`, colorMuted, c);
    if (visibleLen(`${current}${sep}${more}`) <= width) {
      current = `${current}${sep}${more}`;
    } else {
      const avail = Math.max(4, width - visibleLen(sep) - visibleLen(more));
      current = `${fit(current, avail)}${sep}${more}`;
    }
  };

  for (let i = 0; i < subagents.length; i += 1) {
    const isLast = i === subagents.length - 1;
    const onFinalLine = lines.length + 1 >= maxLines;

    if (!currentHasChip) {
      const chip = renderChip(subagents[i], firstLineChipCap);
      current = fit(`${current}${chip}`, width);
      currentHasChip = true;
      renderedCount += 1;
      continue;
    }

    const chip = renderChip(subagents[i], width);
    const candidate = `${current}${sep}${chip}`;
    if (!onFinalLine) {
      if (visibleLen(candidate) <= width) {
        current = candidate;
        renderedCount += 1;
        continue;
      }
      // Wrap onto the final line; reserve space for "+N more" if more chips follow.
      lines.push(current);
      if (!isLast) {
        const remAfter = subagents.length - (i + 1);
        const moreAfter = colorize(`+${remAfter} more`, colorMuted, c);
        if (visibleLen(`${chip}${sep}${moreAfter}`) <= width) {
          current = chip;
        } else {
          const capWithMore = Math.max(12, width - visibleLen(sep) - visibleLen(moreAfter));
          current = fit(renderChip(subagents[i], capWithMore), capWithMore);
        }
      } else {
        current = fit(chip, width);
      }
      currentHasChip = true;
      renderedCount += 1;
      continue;
    }

    // On the final line: only append if the chip fits while leaving room for "+N more" when needed.
    if (isLast) {
      if (visibleLen(candidate) <= width) {
        current = candidate;
        renderedCount += 1;
        continue;
      }
      appendMoreIndicator();
      break;
    }
    const remAfter = subagents.length - (renderedCount + 1);
    const moreAfter = colorize(`+${remAfter} more`, colorMuted, c);
    if (visibleLen(`${candidate}${sep}${moreAfter}`) <= width) {
      current = candidate;
      renderedCount += 1;
      continue;
    }
    appendMoreIndicator();
    break;
  }

  if (currentHasChip) {
    lines.push(current);
  }
  return lines;
}

function renderTodoLines(
  activity: ActivitySnapshot | null,
  config: Config,
  width: number
): string[] {
  if (!config.showTodos || !activity?.steps || activity.steps.items.length === 0) return [];
  const c = config.color;
  const lines: string[] = [];
  for (let i = 0; i < activity.steps.items.length; i += 1) {
    const item = activity.steps.items[i];
    const num = `${i + 1}. `;
    let marker: string;
    let textColor: string;
    if (item.status === "done") {
      marker = colorize("✓", colorGreen, c);
      textColor = colorMuted;
    } else if (item.status === "in_progress") {
      marker = colorize("◐", colorYellow, c);
      textColor = colorCyan;
    } else if (item.status === "failed") {
      marker = colorize("✗", colorRed, c);
      textColor = colorRed;
    } else if (item.status === "skipped") {
      marker = colorize("⊘", colorMuted, c);
      textColor = colorMuted;
    } else {
      marker = colorize("○", colorMuted, c);
      textColor = colorMuted;
    }
    const prefix = `${marker} `;
    const avail = Math.max(4, width - visibleLen(prefix));
    const body = clipText(`${num}${item.title}`, avail);
    lines.push(`${prefix}${colorize(body, textColor, c)}`);
  }
  return lines;
}

function hitColor(pct: number): string {
  return pct >= 70 ? colorGreen : pct >= 30 ? colorYellow : colorMuted;
}

// Speed comes last so its changing width never shifts the other fields.
function renderTokenLine(metrics: TokenMetrics | null, config: Config, width: number, sessionModel: string): string {
  const { full, short, bare, ttft, speed } = tokenParts(metrics, config);
  const line = joinHeader(full, ttft, speed);
  // An Orchestrator alternates two models with their own caches, so its numbers jump at each switch.
  const label = line !== "" && config.showModel && metrics?.model && /orchestrator/i.test(sessionModel)
    ? colorize(shortModelName(metrics.model), colorBlue, config.color) : "";
  const candidates = [
    joinHeader(label, line),
    line,
    joinHeader(short, ttft, speed),
    joinHeader(short, speed),
    short,
    bare || joinHeader(ttft, speed),
    speed
  ].filter(Boolean);
  for (const candidate of candidates) if (visibleLen(candidate) <= width) return candidate;
  return candidates.length > 0 ? fit(candidates[candidates.length - 1], width) : "";
}

function renderModelSegment(shortModel: string, rawPlan: string, config: Config): string {
  if (!config.showPlan) {
    if (config.showModel && shortModel !== "") {
      return `${withIcon(config, " ", "")}${shortModel}`;
    }
    return "";
  }
  const trimmed = rawPlan.trim();
  const knownTier = trimmed.match(/^(?:Google AI\s+)?(Pro|Ultra|Free)$/i);
  const plan = knownTier ? title(knownTier[1]) : "Plan ?";
  if (config.showModel && shortModel !== "") {
    return `${withIcon(config, " ", "")}${shortModel} | ${renderPlan(plan, config)}`;
  }
  if (plan === "Pro") {
    return `${withIcon(config, " ", "")}${renderPlan(plan, config)} Tier`;
  }
  return `${withIcon(config, " ", "")}${plan}`;
}

// A Map, so a value such as "constructor" cannot resolve to an inherited property.
const modeLabels = new Map<string, [string, string]>([
  ["plan", ["Plan", colorCyan]],
  ["accept-edits", ["Accept Edits", colorYellow]],
  ["auto", ["Auto", colorOrange]]
]);

// The mode is a session setting like the model and plan, so it closes the model segment rather than
// sitting beside the agent state, which changes every turn. It comes last in that segment, so its own
// colour ends where the segment's blue would have ended anyway. An unknown mode still shows, but only
// when it is a plain identifier: the value comes from the CLI and is never printed raw.
function renderMode(raw: unknown, config: Config): string {
  if (!config.showMode || typeof raw !== "string") return "";
  const mode = raw.toLowerCase();
  if (mode === "" || mode === "default") return "";
  const known = modeLabels.get(mode);
  if (known) return ` | ${colorize(known[0], known[1], config.color)}`;
  if (!/^[a-z][a-z0-9-]{0,23}$/.test(mode)) return "";
  const label = mode.split("-").filter(Boolean).map(title).join(" ");
  return ` | ${colorize(label, colorYellow, config.color)}`;
}

function renderPlan(plan: string, config: Config): string {
  if (plan === "Pro") {
    return `${withIcon(config, " ", "")}Pro`;
  }
  return plan;
}

function renderGitSegment(branch: string, config: Config): string {
  if (branch === "git") {
    return `${withIcon(config, " ", "")}git`;
  }
  return `${withIcon(config, " ", "")}${branch}`;
}

function resetSuffix(config: Config, reset: string): string {
  return ` ${withIcon(config, "↻ ", "")}Reset ${reset}`;
}

function inlineResetSuffix(config: Config, reset: string): string {
  if (reset === "") {
    return "";
  }
  return ` (${withIcon(config, "↻ ", "")}${reset})`;
}

function withIcon(config: Config, icon: string, fallback: string): string {
  return config.showIcons ? icon : fallback;
}

function quotaInfo(
  cache: Cache | null | undefined,
  modelDisplay: string,
  officialQuota: Record<string, OfficialQuotaBucket> | undefined,
  now: Date,
  quotaBucket?: string
): QuotaDisplay {
  const cachedBuckets = liveCachedBuckets(cache, now);
  if (cachedBuckets !== null) {
    // Which buckets apply is the plan's call, and a payload carrying Gemini quota states it for this
    // session; a cache read under another plan must not decide it. A payload without Gemini quota says
    // nothing about Argon, so then the cache is all there is.
    const merged = mergeQuotaBuckets(officialQuota ?? {}, cachedBuckets, now, cache?.timestamp);
    const plan = officialQuota && geminiPlanKeys.some(key => Object.prototype.hasOwnProperty.call(officialQuota, key)) ? officialQuota : merged;
    const mergedInfo = officialQuotaInfo(merged, modelDisplay, plan, quotaBucket);
    if (mergedInfo !== null) {
      return mergedInfo;
    }
  }
  const cacheInfo = cacheQuotaInfo(cache, modelDisplay);
  const official = officialQuotaInfo(officialQuota, modelDisplay, officialQuota, quotaBucket);
  if (official !== null) {
    const blocksLegacy5h = officialQuota && officialQuotaKeys(modelDisplay, officialQuota, quotaBucket).some(({ key, label }) =>
      label === "5h" && officialQuota[key]?.disabled === true);
    if (official.selected && cacheInfo?.selected && !blocksLegacy5h && cacheIsFresh(cache, now)) {
      return mergeFreshCacheQuota(official, cacheInfo);
    }
    return official;
  }
  if (cacheInfo !== null) {
    return cacheInfo;
  }
  return noQuota();
}

function cacheQuotaInfo(cache: Cache | null | undefined, modelDisplay: string): QuotaDisplay | null {
  const [quota, ok] = matchModel(cache, modelDisplay);
  if (!ok || quota === null) {
    return null;
  }
  const usagePct = quotaUsagePercent(quota);
  const reset = usagePct > 0 ? formatResetClock(quota.resetTime) : "";
  return quotaDisplay([{ label: "", usagePct, reset }]);
}

// Consumed windows have a fixed reset_time; allow small clock/serialization skew before treating
// a live consumed payload as a newer window than the cached one (e.g. after a mid-window reset).
const windowResetDriftMs = 60 * 1000;

// The buckets a `/usage` refresh cached, minus any whose window has already reset: such a reading
// describes a window that no longer exists. Untouched buckets (remaining_fraction === 1) with an
// unset sentinel reset_time (Unix epoch 0 or Go zero time) are kept as live 100% readings with no
// countdown; consumed buckets with a sentinel reset_time or out-of-range values are dropped.
function liveCachedBuckets(cache: Cache | null | undefined, now: Date): Record<string, OfficialQuotaBucket> | null {
  if (!cache?.quota || typeof cache.quota !== "object") {
    return null;
  }
  const live: Record<string, OfficialQuotaBucket> = {};
  for (const [key, bucket] of Object.entries(cache.quota)) {
    if (!bucket) continue;
    if (bucket.disabled === true) {
      if (cacheIsFresh(cache, now)) live[key] = { disabled: true };
      continue;
    }
    const remaining = bucket.remaining_fraction;
    const amount = bucket.remaining_amount;
    const resetRaw = bucket.reset_time;
    const resetOmitted = resetRaw === undefined || resetRaw === "";
    const reset = resetOmitted ? 0 : (typeof resetRaw === "string" ? Date.parse(resetRaw) : Number.NaN);
    const fractionValid = typeof remaining === "number" && Number.isFinite(remaining) && remaining >= 0 && remaining <= 1;
    if ((!fractionValid && !validQuotaAmount(amount)) || !Number.isFinite(reset)) {
      continue;
    }
    const reading: OfficialQuotaBucket = {
      ...(fractionValid ? { remaining_fraction: remaining } : { remaining_amount: amount }),
      ...(resetOmitted ? {} : { reset_time: resetRaw })
    };
    if (isUnsetResetTime(reset)) {
      if (remaining === 1 || (!fractionValid && cacheIsFresh(cache, now))) {
        live[key] = reading;
      }
      continue;
    }
    if (reset <= now.getTime()) {
      continue;
    }
    // A countdown from now, so a cached window reads like one straight from the payload.
    live[key] = { ...reading, reset_in_seconds: Math.trunc((reset - now.getTime()) / 1000) };
  }
  return Object.keys(live).length > 0 ? live : null;
}

// The payload carries no fetch time, so freshness is read off the quota itself. A payload reading
// whose window has already reset yields to a live cached reading (for an untouched sentinel cache
// with no reset_time of its own, only when the cache's query-start timestamp falls between the ended
// window's reset_time and now). A consumed payload with only a sentinel reset_time and no live
// countdown yields to a cached bucket that has a valid future reset_time. When both readings are
// live and consumed (< 1) and the payload's reset_time is more than 60 s later than the cache's
// (e.g. after a mid-window server reset), the payload wins; a cache with a later reset_time and
// higher remaining fraction never raises a live payload, because the shared /usage cache carries no
// account identity across account switches. Otherwise two live readings are the same window, and the
// lower remainder wins. Absolute amounts follow the same rules, except that a live payload amount
// stands against a cached amount with no valid reset. A live amount and a live percentage cannot be
// compared, so there the payload stands.
function mergeQuotaBuckets(
  official: Record<string, OfficialQuotaBucket>,
  cached: Record<string, OfficialQuotaBucket>,
  now: Date,
  cacheTimestamp?: unknown
): Record<string, OfficialQuotaBucket> {
  const merged: Record<string, OfficialQuotaBucket> = { ...official };
  for (const [key, fromCache] of Object.entries(cached)) {
    const fromPayload = Object.prototype.hasOwnProperty.call(official, key) ? official[key] : undefined;
    // A disabled state in the payload stands, and a cached one cannot overrule a reading from the
    // active account.
    if (fromPayload && (fromPayload.disabled === true || fromCache.disabled === true)) {
      continue;
    }
    const payloadAmount = absoluteReading(fromPayload);
    const cacheAmount = absoluteReading(fromCache);
    if (!fromPayload || (!Number.isFinite(fromPayload.remaining_fraction) && payloadAmount === undefined)) {
      merged[key] = fromCache;
      continue;
    }
    const percentages = payloadAmount === undefined && cacheAmount === undefined;
    const payloadRemaining = payloadAmount ?? fromPayload.remaining_fraction ?? 1;
    const cacheRemaining = cacheAmount ?? fromCache.remaining_fraction ?? 1;
    const payloadReset = typeof fromPayload.reset_time === "string" ? Date.parse(fromPayload.reset_time) : Number.NaN;
    const cacheReset = typeof fromCache.reset_time === "string" ? Date.parse(fromCache.reset_time) : Number.NaN;
    const payloadUnset = isUnsetResetTime(payloadReset);
    const payloadHasLiveSeconds = Number.isFinite(fromPayload.reset_in_seconds) && (fromPayload.reset_in_seconds ?? 0) > 0;
    const payloadHasReset = Number.isFinite(payloadReset) && payloadReset > 0;
    const cacheHasReset = Number.isFinite(cacheReset) && cacheReset > 0;

    if (percentages && payloadRemaining < 1 && payloadUnset && !payloadHasLiveSeconds) {
      if (cacheHasReset) {
        merged[key] = fromCache;
      }
      continue;
    }

    const payloadEnded = payloadHasReset && payloadReset <= now.getTime();
    if (payloadEnded) {
      if (cacheHasReset) {
        merged[key] = fromCache;
      } else if (typeof cacheTimestamp === "string") {
        const cacheTimeMs = Date.parse(cacheTimestamp);
        if (Number.isFinite(cacheTimeMs) && cacheTimeMs >= payloadReset && cacheTimeMs <= now.getTime()) {
          merged[key] = fromCache;
        }
      }
      continue;
    }

    // Two live readings of different kinds cannot be compared, so the payload stands.
    if ((payloadAmount === undefined) !== (cacheAmount === undefined)) {
      continue;
    }

    // A cached amount without a reset cannot be tied to the live payload's window.
    if (!percentages && !cacheHasReset && (payloadHasReset || payloadHasLiveSeconds)) {
      continue;
    }

    // An amount does not tell whether its window is consumed, so the later window wins on its reset alone.
    const bothConsumed = !percentages || (payloadRemaining < 1 && cacheRemaining < 1);
    if (bothConsumed && payloadHasReset && cacheHasReset && payloadReset - cacheReset > windowResetDriftMs) {
      continue;
    }

    // On a tie the cached reading wins too: its countdown is computed from now, the payload's from
    // whenever the CLI last fetched.
    if (cacheRemaining <= payloadRemaining) {
      merged[key] = fromCache;
    }
  }
  return merged;
}

// The amount a bucket is read by: a fraction, where there is one, comes first.
function absoluteReading(bucket: OfficialQuotaBucket | undefined): number | undefined {
  return bucket && !Number.isFinite(bucket.remaining_fraction) && validQuotaAmount(bucket.remaining_amount) ? bucket.remaining_amount : undefined;
}

function cacheIsFresh(cache: Cache | null | undefined, now: Date): boolean {
  if (!cache?.timestamp) {
    return false;
  }
  const cacheTime = new Date(cache.timestamp);
  if (Number.isNaN(cacheTime.getTime())) {
    return false;
  }
  return now.getTime() - cacheTime.getTime() <= 5 * 60 * 1000;
}

// `plan` is the reading that decides which buckets apply to the model; it defaults to the buckets read.
function officialQuotaInfo(
  officialQuota: Record<string, OfficialQuotaBucket> | undefined,
  modelDisplay: string,
  plan: Record<string, OfficialQuotaBucket> | undefined = officialQuota,
  quotaBucket?: string
): QuotaDisplay | null {
  if (!officialQuota) {
    return null;
  }
  const keys = officialQuotaKeys(modelDisplay, plan ?? officialQuota, quotaBucket);
  const buckets: QuotaWindowDisplay[] = [];
  let sawKnownBucket = false;
  for (const { key, label } of keys) {
    if (!Object.prototype.hasOwnProperty.call(officialQuota, key)) {
      continue;
    }
    sawKnownBucket = true;
    const bucket = officialQuota[key];
    if (!bucket || bucket.disabled === true) continue;
    if (Number.isFinite(bucket.remaining_fraction)) {
      const usagePct = quotaUsagePercent({
        remainingFraction: bucket.remaining_fraction ?? 1,
        resetTime: bucket.reset_time ?? ""
      });
      const reset = usagePct > 0 ? formatOfficialReset(bucket) : "";
      buckets.push({ label, usagePct, reset });
    } else if (validQuotaAmount(bucket.remaining_amount)) {
      buckets.push({ label, remainingAmount: bucket.remaining_amount, reset: formatOfficialReset(bucket) });
    }
  }
  if (buckets.length === 0) {
    return sawKnownBucket ? noQuota() : null;
  }
  return quotaDisplay(buckets);
}

function mergeFreshCacheQuota(official: QuotaDisplay, cache: QuotaDisplay): QuotaDisplay {
  const cacheWindow = cache.selected;
  const cachedPercent = cacheWindow?.usagePct;
  if (cacheWindow === null || cachedPercent === undefined) {
    return official;
  }
  const windows = official.windows.map(window => {
    if (window.label !== "5h" || window.usagePct === undefined) {
      return window;
    }
    if (cachedPercent <= window.usagePct) {
      return window;
    }
    return { label: window.label, usagePct: cachedPercent, reset: cacheWindow.reset };
  });
  const hasFiveHourWindow = windows.some(window => window.label === "5h");
  if (!hasFiveHourWindow && official.selected?.usagePct !== undefined && cachedPercent > official.selected.usagePct) {
    return cache;
  }
  return quotaDisplay(windows);
}

function quotaDisplay(windows: QuotaWindowDisplay[]): QuotaDisplay {
  // A used-up amount counts as fully used; any other amount has no scale to compare with a percentage.
  const used = (window: QuotaWindowDisplay) => window.remainingAmount === 0 ? 100 : window.usagePct ?? -1;
  let selected = windows[0] ?? null;
  for (const window of windows.slice(1)) {
    if (used(window) > used(selected)) {
      selected = window;
    }
  }
  return { selected, windows };
}

function noQuota(): QuotaDisplay {
  return { selected: null, windows: [] };
}

// Historically (CLI 1.4.x on Pro plans), /usage listed Gemini 4 Argon as a group of its own with a
// weekly limit and no 5-hour one. Current plans (observed on Pro and Ultra with CLI 1.5.15) count
// Argon against the shared Gemini buckets and send no Argon bucket; its absence falls through to
// them, while keeping compatibility whenever a payload or cache still carries the separate bucket.
const argonWeeklyKey = "gemini-argon-wtu-weekly";
// The buckets whose presence tells which of the two a plan is.
const geminiPlanKeys = ["gemini-5h", "gemini-weekly", argonWeeklyKey];

function quotaKeysFromBucket(quotaBucket: string): Array<{ key: string; label: string }> {
  const fiveHour = quotaBucket.match(/^(.+)([-_])5h$/i);
  if (fiveHour) {
    return [
      { key: quotaBucket, label: "5h" },
      { key: `${fiveHour[1]}${fiveHour[2]}weekly`, label: "W" }
    ];
  }
  const weekly = quotaBucket.match(/^(.+)([-_])weekly$/i);
  if (weekly) {
    return [
      { key: `${weekly[1]}${weekly[2]}5h`, label: "5h" },
      { key: quotaBucket, label: "W" }
    ];
  }
  if (/(?:^|[-_])7d$/i.test(quotaBucket)) {
    return [{ key: quotaBucket, label: "W" }];
  }
  return [{ key: quotaBucket, label: "" }];
}

function officialQuotaKeys(
  modelDisplay: string,
  quota: Record<string, OfficialQuotaBucket>,
  quotaBucket?: string
): Array<{ key: string; label: string }> {
  const explicit = typeof quotaBucket === "string" ? quotaBucket.trim() : "";
  if (explicit !== "") {
    return quotaKeysFromBucket(explicit);
  }
  const normalized = modelDisplay.toLowerCase();
  if (normalized.includes("claude") || normalized.includes("gpt") || normalized.includes("oss")) {
    return [{ key: "3p-5h", label: "5h" }, { key: "3p-weekly", label: "W" }];
  }
  // Orchestrator (X) names its planner, Gemini 4 X; execution always goes to Gemini 4 Hydrogen, which
  // draws on the Gemini buckets. Argon's own weekly bucket would cover the planner's share at most.
  if (normalized.includes("argon") && !normalized.includes("orchestrator") && Object.prototype.hasOwnProperty.call(quota, argonWeeklyKey)) {
    return [{ key: argonWeeklyKey, label: "W" }];
  }
  return [{ key: "gemini-5h", label: "5h" }, { key: "gemini-weekly", label: "W" }];
}

function formatResetClock(reset: unknown): string {
  if (typeof reset !== "string" || reset === "") {
    return "";
  }
  const target = new Date(reset.replace("Z", "+00:00"));
  if (Number.isNaN(target.getTime()) || target.getTime() <= 0) {
    return "";
  }
  return `${pad2(target.getHours())}:${pad2(target.getMinutes())}`;
}

function formatOfficialReset(bucket: OfficialQuotaBucket): string {
  if (Number.isFinite(bucket.reset_in_seconds) && (bucket.reset_in_seconds ?? 0) > 0) {
    return formatResetDuration(bucket.reset_in_seconds ?? 0);
  }
  return formatResetClock(bucket.reset_time ?? "");
}

function formatResetDuration(seconds: number): string {
  let totalMinutes = Math.max(0, Math.trunc(seconds / 60));
  const days = Math.trunc(totalMinutes / (24 * 60));
  totalMinutes -= days * 24 * 60;
  const hours = Math.trunc(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) {
    return `${formatInt(days)}d ${formatInt(hours)}h`;
  }
  if (hours > 0) {
    return `${formatInt(hours)}h ${formatInt(minutes)}m`;
  }
  return `${formatInt(minutes)}m`;
}

function contextValue(config: Config, ctx: Payload["context_window"], pct: number): string {
  const tokens = tokenDetail(ctx);
  switch (config.contextValue) {
    case "tokens":
      if (tokens !== "") {
        return tokens.replace(/^\(/, "").replace(/\)$/, "");
      }
      break;
    case "both":
      if (tokens !== "") {
        return `${formatInt(pct)}% ${tokens}`;
      }
      break;
  }
  return `${formatInt(pct)}%`;
}

function contextPercent(ctx: Payload["context_window"]): number {
  const inputTokens = ctx?.total_input_tokens ?? 0;
  const windowSize = ctx?.context_window_size ?? 0;
  if (Number.isFinite(inputTokens) && Number.isFinite(windowSize) && inputTokens > 0 && windowSize > 0) {
    return clampInt(Math.trunc((inputTokens / windowSize) * 100 + 0.5));
  }

  const upstream = ctx?.used_percentage ?? 0;
  if (!Number.isFinite(upstream)) {
    return 0;
  }
  return clampInt(Math.trunc(upstream + 0.5));
}

function compactWindowLabel(config: Config, window: QuotaWindowDisplay): string {
  const prefix = window.label === "W" ? "7d" : window.label || "Usage";
  const rawVal = usageValue(config, window, true);
  const val = window.usagePct !== undefined
    ? colorize(rawVal, percentageColor(window.usagePct), config.color)
    : rawVal;
  const reset = window.reset !== ""
    ? colorize(inlineResetSuffix(config, window.reset), colorMuted, config.color)
    : "";
  return `${colorize(`${prefix}:`, colorMuted, config.color)} ${val}${reset}`;
}

function compactQuotaSegments(config: Config, quota: QuotaDisplay): string[] {
  if (quota.windows.length > 0) {
    return quota.windows.map(window => compactWindowLabel(config, window));
  }
  return quota.selected !== null ? [compactWindowLabel(config, quota.selected)] : [];
}

function usageLabel(config: Config, quota: QuotaDisplay, withBar: boolean): string {
  if (config.usageStyle === "compact") {
    const segments = compactQuotaSegments(config, quota);
    return segments.join(" │ ");
  }
  if (quota.windows.length > 1) {
    return `Usage ${quota.windows.map(window => usageWindowLabel(config, window, withBar)).join(" |  ")}`;
  }
  const window = quota.selected;
  if (window === null) return "";
  const reset = window.reset === "" ? "" : resetSuffix(config, window.reset);
  return `Usage ${quotaBar(config, window, withBar)}${usageValue(config, window)}${reset}`;
}

function usageWindowLabel(config: Config, window: QuotaWindowDisplay, withBar: boolean): string {
  return quotaBar(config, window, withBar, 10) + usageValue(config, window, true) + inlineResetSuffix(config, window.reset);
}

function quotaBar(config: Config, window: QuotaWindowDisplay, withBar: boolean, width?: number): string {
  return withBar && config.showProgressBar && window.usagePct !== undefined ? `${usageBar(config, window.usagePct, width)} ` : "";
}

function usageValue(config: Config, window: QuotaWindowDisplay, inline = false): string {
  if (window.remainingAmount !== undefined) return `${formatQuotaAmount(window.remainingAmount)} left`;
  if (config.usageValue === "remaining") {
    return `${formatInt(100 - window.usagePct)}%${inline ? "" : " left"}`;
  }
  return `${formatInt(window.usagePct)}%`;
}

function usageBar(config: Config, usagePct: number, width = 8): string {
  const fillPct = config.usageValue === "remaining" ? 100 - usagePct : usagePct;
  return progressBarWithColor(fillPct, usagePct, width, config.color);
}

function tokenDetail(ctx: Payload["context_window"]): string {
  const total = ctx?.total_input_tokens;
  const windowSize = ctx?.context_window_size ?? 0;
  if (typeof total !== "number" || total <= 0 || windowSize <= 0) {
    return "";
  }
  return `(${formatTokens(total)}/${formatTokens(windowSize)})`;
}

function formatTokens(n: number): string {
  // From 999,500 the "k" form would round up to "1000k".
  if (n >= 999_500) {
    if (n % 1_000_000 === 0) {
      return `${formatInt(n / 1_000_000)}M`;
    }
    return `${Number((n / 1_000_000).toFixed(1))}M`;
  }
  if (n >= 1000) {
    return `${formatInt((n + 500) / 1000)}k`;
  }
  return formatInt(n);
}

function progressBar(pct: number, width: number, color: boolean): string {
  return progressBarWithColor(pct, pct, width, color);
}

function progressBarWithColor(fillPct: number, colorPct: number, width: number, color: boolean): string {
  fillPct = clampInt(fillPct);
  colorPct = clampInt(colorPct);
  let filled = Math.trunc((fillPct / 100) * width + 0.5);
  if (filled < 0) filled = 0;
  if (filled > width) filled = width;
  const bar = `${"█".repeat(filled)}${"░".repeat(width - filled)}`;
  if (!color) {
    return bar;
  }
  return colorize(bar, percentageColor(colorPct), true);
}

function percentageColor(pct: number): string {
  if (pct >= 90) return colorRed;
  if (pct >= 75) return colorOrange;
  if (pct >= 50) return colorYellow;
  return colorGreen;
}

function state(raw: unknown): string {
  const text = typeof raw === "string" ? raw : "";
  switch (text.toLowerCase()) {
    case "":
    case "idle":
      return "Idle";
    case "thinking":
      return "Thinking";
    case "working":
      return "Working";
    case "tool_use":
      return "Tool";
    case "reviewing":
      return "Reviewing";
    case "initializing":
      return "Initializing";
    case "authenticating":
      return "Auth";
    case "error":
      return "Error";
    default:
      return title(text.replace(/_/g, " "));
  }
}

function stateColor(label: string): string {
  switch (label) {
    case "Idle":
      return colorGreen;
    case "Thinking":
    case "Working":
    case "Tool":
    case "Reviewing":
      return colorYellow;
    case "Error":
      return colorRed;
    case "Auth":
    case "Initializing":
      return colorCyan;
    default:
      return colorCyan;
  }
}

function colorize(input: string, colorCode: string, enabled: boolean): string {
  if (!enabled || input === "") {
    return input;
  }
  return `${colorCode}${input}${colorReset}`;
}

function join(...parts: string[]): string {
  return parts.filter(part => part !== "").join("  ");
}

function joinHeader(...parts: string[]): string {
  return parts.filter(part => part !== "").join(" │ ");
}

function fit(input: string, width: number): string {
  if (width <= 0 || visibleLen(input) <= width) {
    return input;
  }
  return truncateColumns(input, width);
}

function clampInt(n: number): number {
  if (n < 0) return 0;
  if (n > 100) return 100;
  return n;
}

function formatInt(n: number): string {
  return Math.trunc(n).toString(10);
}

function pad2(n: number): string {
  if (n < 10) {
    return `0${formatInt(n)}`;
  }
  return formatInt(n);
}

function title(raw: string): string {
  const fields = raw.trim().split(/\s+/).filter(Boolean);
  for (let i = 0; i < fields.length; i++) {
    const runes = Array.from(fields[i].toLowerCase());
    if (runes.length > 0 && runes[0] >= "a" && runes[0] <= "z") {
      runes[0] = runes[0].toUpperCase();
    }
    fields[i] = runes.join("");
  }
  if (fields.length === 0) {
    return "Active";
  }
  return fields.join(" ");
}
