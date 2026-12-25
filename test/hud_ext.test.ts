import test from "node:test";
import assert from "node:assert/strict";
import { strip, visibleLen } from "../src/ansi";
import { defaultConfig, parseConfig } from "../src/config";
import { Payload, render } from "../src/statusline";

function basePayload(extra: Partial<Payload> = {}): Payload {
  return {
    cwd: "/Users/stones/thirdPartySoftware/agy-hud",
    model: { display_name: "Gemini 4 Neon", effort: "high" },
    plan_tier: "Pro",
    agent_state: "tool_use",
    terminal_width: 100,
    context_window: {
      total_input_tokens: 125000,
      context_window_size: 1000000
    },
    cost: { total_usd: 0.42 },
    ...extra
  };
}

test("parseConfig parses new claude-hud extension flags and matches fork defaults", () => {
  const def = defaultConfig();
  assert.equal(def.showPlan, false);
  assert.equal(def.flowHeader, true);
  assert.equal(def.showTtft, false);
  assert.equal(def.showCacheHit, true);
  assert.equal(def.showTokenSpeed, true);
  assert.equal(def.showEnv, true);
  assert.equal(def.showTools, true);
  assert.equal(def.showSkills, true);
  assert.equal(def.showMcps, true);
  assert.equal(def.showTodos, false);
  assert.equal(def.showAgents, true);
  assert.equal(def.toolsMaxItems, 5);
  assert.equal(def.toolsScope, "turn");
  assert.equal(def.contextValue, "both");

  const custom = parseConfig(JSON.stringify({
    show_plan: true,
    flow_header: false,
    show_ttft: true,
    show_cache_hit: false,
    show_env: false,
    show_tools: false,
    show_skills: false,
    show_mcps: false,
    show_todos: true,
    show_agents: false,
    tools_max_items: 8,
    tools_scope: "session"
  }));
  assert.equal(custom.showPlan, true);
  assert.equal(custom.flowHeader, false);
  assert.equal(custom.showTtft, true);
  assert.equal(custom.showCacheHit, false);
  assert.equal(custom.showEnv, false);
  assert.equal(custom.showTools, false);
  assert.equal(custom.showSkills, false);
  assert.equal(custom.showMcps, false);
  assert.equal(custom.showTodos, true);
  assert.equal(custom.showAgents, false);
  assert.equal(custom.toolsMaxItems, 8);
  assert.equal(custom.toolsScope, "session");
});

test("renders compact cache hit + speed without TTFT when show_ttft is false and show_cache_hit is true", () => {
  const config = {
    ...defaultConfig(),
    color: false,
    flowHeader: false,
    showTokens: false,
    showCacheHit: true,
    showTokenSpeed: true,
    showTtft: false
  };
  const out = strip(render(basePayload(), {
    config,
    tokenMetrics: {
      inputTokens: 95000,
      outputTokens: 19000,
      cacheHitRatio: 0.989,
      ttftSeconds: 3.9,
      tokensPerSecond: 104.2
    }
  }));
  const lines = out.split("\n");
  assert.equal(lines.length, 3);
  assert.equal(lines[2], "Cache hit 98.9% │ 104 tok/s");
  assert.ok(!out.includes("TTFT"));
  assert.ok(!out.includes("Tokens "));
});

test("renders env, running/completed tools, skills, mcps, steps, and subagents lines", () => {
  const config = {
    ...defaultConfig(),
    color: false,
    flowHeader: false,
    showTokens: false,
    showCacheHit: true,
    showTokenSpeed: true,
    showTtft: false,
    showEnv: true,
    showTools: true,
    showSkills: true,
    showMcps: true,
    showTodos: true,
    showAgents: true
  };
  const out = strip(render(
    basePayload({
      subagents: [
        { name: "research", role: "Codebase Researcher", status: "completed" },
        { name: "tester", role: "Test Runner", status: "running" }
      ],
      task_count: 1,
      tool_confirmation_pending: true
    }),
    {
      config,
      gitBranch: "main",
      tokenMetrics: { inputTokens: 1000, outputTokens: 200, cacheHitRatio: 0.964, tokensPerSecond: 88 },
      workspaceEnv: { ruleFiles: 2, ruleLabel: "AGENTS.md", mcpCount: 8, mcpNames: ["memory"], hookCount: 1 },
      activity: {
        runningTools: [{ name: "Bash", rawName: "run_command", target: "npm test" }],
        completedTools: [
          { name: "Bash", count: 18 },
          { name: "Write", count: 1 }
        ],
        skills: ["commit", "agy-customizations"],
        mcps: ["memory"],
        steps: {
          done: 1,
          total: 3,
          current: "Wire renderer",
          items: [
            { title: "Build parser", status: "done" },
            { title: "Wire renderer", status: "in_progress" },
            { title: "Verify live", status: "pending" }
          ]
        },
        subagents: [
          {
            role: "Codebase Researcher",
            title: "Codebase Researcher · Inspect statusline layout",
            status: "completed",
            model: "gemini-3.5-flash-lite",
            startedAtMs: Date.parse("2026-12-04T18:11:12Z"),
            endedAtMs: Date.parse("2026-12-04T18:11:15Z"),
            totalTokens: 16250
          },
          {
            role: "Test Runner",
            title: "Test Runner · Execute full unit test suite",
            status: "running",
            model: "gemini-4-neon-high",
            startedAtMs: Date.parse("2026-12-04T18:11:00Z"),
            totalTokens: 42100
          }
        ]
      },
      now: new Date("2026-12-04T18:11:14Z")
    }
  ));
  const lines = out.split("\n");
  assert.ok(lines.some(l => l === "Cache hit 96.4% │ 88 tok/s"), out);
  assert.ok(lines.some(l => l === "2 AGENTS.md │ 8 MCPs │ 1 hooks │ ⚠ Confirm │ ⚙ 1 bg"), out);
  assert.ok(lines.some(l => l.includes("◐ Bash: npm test") && l.includes("✓ Bash ×18") && l.includes("✓ Write ×1")), out);
  assert.ok(lines.some(l => l === "✓ Skills (2): commit, agy-customizations"), out);
  assert.ok(lines.some(l => l === "✓ MCPs (1): memory"), out);
  assert.ok(!lines.some(l => l === "⚠ Confirm │ ⚙ 1 bg"), out);
  assert.ok(lines.some(l => l === "Agents (2): ◐ Test Runner · 4 Neon High │ ✓ Codebase Researcher · 3.5 Flash Lite"), out);
  assert.ok(lines.some(l => l === "✓ 1. Build parser"), out);
  assert.ok(lines.some(l => l === "◐ 2. Wire renderer"), out);
  assert.ok(lines.some(l => l === "○ 3. Verify live"), out);
});

test("wraps tools onto a second line on narrow terminals and omits empty optional lines", () => {
  const config = {
    ...defaultConfig(),
    color: false,
    flowHeader: false,
    showEnv: true,
    showTools: true,
    showSkills: true,
    showMcps: true,
    showTodos: true,
    showAgents: true
  };
  const out = strip(render(basePayload({ terminal_width: 46 }), {
    config,
    workspaceEnv: { ruleFiles: 0, ruleLabel: "rules", mcpCount: 0, mcpNames: [], hookCount: 0 },
    activity: {
      runningTools: [{ name: "Bash", rawName: "run_command", target: "wt-master-check" }],
      completedTools: [
        { name: "Bash", count: 18 },
        { name: "Write", count: 1 }
      ],
      skills: [],
      mcps: [],
      steps: null,
      subagents: []
    }
  }));
  const lines = out.split("\n");
  // line1 + line2 + 2 wrapped tool lines (completed anchored left, running appended at end)
  assert.equal(lines.length, 4, out);
  assert.match(lines[2], /✓ Bash ×18 │ ✓ Write ×1/);
  assert.match(lines[3], /◐ Bash: wt-master-check/);
});

test("flow_header packs header, context, usage, cache/speed, and env into one line on wide screens and wraps on narrow screens", () => {
  const config = {
    ...defaultConfig(),
    color: false,
    showIcons: false,
    showPlan: false,
    flowHeader: true,
    showTokens: false,
    showCacheHit: true,
    showTokenSpeed: true,
    showTtft: false,
    showEnv: true,
    showTools: true
  };
  const wide = strip(render(basePayload({ terminal_width: 220 }), {
    config,
    gitBranch: "main",
    tokenMetrics: { inputTokens: 1000, outputTokens: 200, cacheHitRatio: 0.973, tokensPerSecond: 92 },
    workspaceEnv: { ruleFiles: 1, ruleLabel: "AGENTS.md", mcpCount: 0, mcpNames: [], hookCount: 0 },
    activity: {
      runningTools: [{ name: "Bash", rawName: "run_command", target: "npm test" }],
      completedTools: [{ name: "Read", count: 4 }],
      skills: [],
      mcps: [],
      steps: null,
      subagents: []
    }
  }));
  const wideLines = wide.split("\n");
  assert.equal(wideLines.length, 2, wide);
  assert.ok(!wideLines[0].includes("Pro"), wideLines[0]);
  assert.ok(wideLines[0].includes("4 Neon High") && wideLines[0].includes("Context ") && wideLines[0].includes("Cache hit 97.3%") && wideLines[0].includes("92 tok/s") && wideLines[0].includes("1 AGENTS.md"), wideLines[0]);
  assert.match(wideLines[1], /◐ Bash: npm test/);

  const narrow = strip(render(basePayload({ terminal_width: 60 }), {
    config,
    gitBranch: "main",
    tokenMetrics: { inputTokens: 1000, outputTokens: 200, cacheHitRatio: 0.973, tokensPerSecond: 92 },
    workspaceEnv: { ruleFiles: 1, ruleLabel: "AGENTS.md", mcpCount: 0, mcpNames: [], hookCount: 0 },
    activity: null
  }));
  const narrowLines = narrow.split("\n");
  assert.ok(narrowLines.length >= 2, narrow);
  assert.ok(narrow.includes("Cache hit 97.3%") && narrow.includes("92 tok/s") && narrow.includes("1 AGENTS.md"), narrow);
});

test("compact agent line clips long labels to fit screen width while preserving model without duration or tokens", () => {
  const config = {
    ...defaultConfig(),
    color: false,
    showAgents: true
  };
  const out = strip(render(basePayload({ terminal_width: 66 }), {
    config,
    activity: {
      runningTools: [],
      completedTools: [],
      skills: [],
      mcps: [],
      steps: null,
      subagents: [
        {
          role: "research",
          title: "代码分析助手 · 全面排查子代理状态栏宽度截断与中文字符对齐问题",
          status: "running",
          model: "gemini-3.5-flash-lite",
          startedAtMs: Date.parse("2026-12-04T18:11:00Z"),
          totalTokens: 16250
        }
      ]
    },
    now: new Date("2026-12-04T18:11:12Z")
  }));
  const agentLine = out.split("\n").find(l => l.startsWith("Agents (1): "));
  assert.ok(agentLine, out);
  assert.ok(agentLine.includes("… · 3.5 Flash Lite"), agentLine);
  assert.ok(!agentLine.includes("12s"), agentLine);
  assert.ok(!agentLine.includes("16k"), agentLine);
  assert.ok(agentLine.length <= 66, agentLine);
});

test("hides completed subagents when idle or from earlier turns, while keeping running and current-turn ones", () => {
  const config = {
    ...defaultConfig(),
    color: false,
    showAgents: true,
    toolsScope: "turn" as const
  };
  const earlierCompleted = {
    id: "sub-old",
    role: "Package Version Reader",
    typeName: "research",
    title: "Package Version Reader: Read package.json and return version",
    status: "completed" as const,
    model: "gemini-3.5-flash-lite",
    startedAtMs: Date.parse("2026-12-04T18:11:12Z"),
    endedAtMs: Date.parse("2026-12-04T18:11:15Z"),
    totalTokens: 16250,
    inCurrentTurn: false
  };
  const currentCompleted = {
    id: "sub-now",
    role: "Code Analyzer",
    typeName: "research",
    title: "Code Analyzer: Inspect statusline.ts",
    status: "completed" as const,
    model: "gemini-3.5-flash-lite",
    startedAtMs: Date.parse("2026-12-04T18:12:00Z"),
    endedAtMs: Date.parse("2026-12-04T18:12:04Z"),
    totalTokens: 9400,
    inCurrentTurn: true
  };
  const stillRunning = {
    id: "sub-run",
    role: "Test Runner",
    typeName: "self",
    title: "Test Runner: Run full regression suite",
    status: "running" as const,
    model: "gemini-4-neon-high",
    startedAtMs: Date.parse("2026-12-04T18:12:00Z"),
    totalTokens: 12000,
    inCurrentTurn: true
  };

  // Active turn with tools_scope=turn: shows current-turn completed + running, hides earlier-turn completed.
  const activeTurn = strip(render(
    basePayload({
      agent_state: "tool_use",
      terminal_width: 120,
      subagents: [
        { name: "research", role: "Package Version Reader", status: "completed" },
        { name: "research", role: "Code Analyzer", status: "completed" },
        { name: "self", role: "Test Runner", status: "running" }
      ]
    }),
    {
      config,
      activity: {
        runningTools: [],
        completedTools: [],
        skills: [],
        mcps: [],
        steps: null,
        subagents: [earlierCompleted, currentCompleted, stillRunning]
      },
      now: new Date("2026-12-04T18:12:10Z")
    }
  ));
  assert.ok(!activeTurn.includes("Package Version Reader"), activeTurn);
  assert.ok(activeTurn.includes("Agents (2): ◐ Test Runner · 4 Neon High │ ✓ Code Analyzer · 3.5 Flash Lite"), activeTurn);

  // Idle state: hides all completed subagents, keeps only still-running ones.
  const idleWithRunning = strip(render(
    basePayload({
      agent_state: "idle",
      terminal_width: 120,
      subagents: [
        { name: "research", role: "Code Analyzer", status: "completed" },
        { name: "self", role: "Test Runner", status: "running" }
      ]
    }),
    {
      config,
      activity: {
        runningTools: [],
        completedTools: [],
        skills: [],
        mcps: [],
        steps: null,
        subagents: [currentCompleted, stillRunning]
      },
      now: new Date("2026-12-04T18:12:10Z")
    }
  ));
  assert.ok(!idleWithRunning.includes("Code Analyzer"), idleWithRunning);
  assert.ok(idleWithRunning.includes("Agents (1): ◐ Test Runner · 4 Neon High"), idleWithRunning);
  assert.ok(!idleWithRunning.includes("10s·12k"), idleWithRunning);

  // Idle state with only completed subagents: zero Agent lines rendered.
  const idleAllDone = strip(render(
    basePayload({
      agent_state: "idle",
      terminal_width: 120,
      subagents: [{ name: "research", role: "Code Analyzer", status: "completed" }]
    }),
    {
      config,
      activity: {
        runningTools: [],
        completedTools: [],
        skills: [],
        mcps: [],
        steps: null,
        subagents: [currentCompleted]
      }
    }
  ));
  assert.ok(!idleAllDone.includes("Agents ("), idleAllDone);
});

test("mergeSubagents matches most recent same-role subagent, never crosses distinct roles by typeName, and trusts empty payload.subagents", () => {
  const config = {
    ...defaultConfig(),
    color: false,
    showAgents: true,
    toolsScope: "turn" as const
  };
  const older = {
    id: "sub-1",
    role: "Researcher",
    typeName: "research",
    title: "Researcher: Old task from 2 hours ago",
    status: "completed" as const,
    model: "gemini-3.5-flash-lite",
    startedAtMs: Date.parse("2026-12-04T16:00:00Z"),
    endedAtMs: Date.parse("2026-12-04T16:00:05Z"),
    totalTokens: 5000,
    inCurrentTurn: false
  };
  const newer = {
    id: "sub-2",
    role: "Researcher",
    typeName: "research",
    title: "Researcher: Current task",
    status: "running" as const,
    model: "gemini-4-neon-high",
    startedAtMs: Date.parse("2026-12-04T18:12:00Z"),
    totalTokens: 12000,
    inCurrentTurn: true
  };

  // Must match the most recent Researcher (sub-2), NOT the older one (sub-1), and never match a distinct role by typeName.
  const out = strip(render(
    basePayload({
      agent_state: "tool_use",
      terminal_width: 120,
      subagents: [
        { name: "research", role: "Researcher", status: "running" },
        { name: "research", role: "Brand New Role", status: "running" }
      ]
    }),
    {
      config,
      activity: {
        runningTools: [],
        completedTools: [],
        skills: [],
        mcps: [],
        steps: null,
        subagents: [older, newer]
      },
      now: new Date("2026-12-04T18:12:08Z")
    }
  ));
  assert.ok(out.includes("Agents (2): ◐ Researcher · 4 Neon High │ ◐ Brand New Role · 4 Neon High"), out);
  assert.ok(!out.includes("Old task from 2 hours ago"), out);

  // Explicit empty payload.subagents suppresses stale transcript-only running entries.
  const emptyLive = strip(render(
    basePayload({
      agent_state: "tool_use",
      terminal_width: 120,
      subagents: []
    }),
    {
      config,
      activity: {
        runningTools: [],
        completedTools: [],
        skills: [],
        mcps: [],
        steps: null,
        subagents: [newer]
      }
    }
  ));
  assert.ok(!emptyLive.includes("Agents ("), emptyLive);
});

test("usage_style compact renders 5h and 7d without progress bars while preserving reset times and claude-hud quota colors", () => {
  const config = {
    ...defaultConfig(),
    color: false,
    showIcons: false,
    usageStyle: "compact" as const
  };
  const now = new Date("2026-12-06T06:00:00Z");

  // With consumed windows and reset countdowns
  const consumed = strip(render(
    basePayload({
      terminal_width: 220,
      quota: {
        "gemini-5h": { remaining_fraction: 0.57, reset_in_seconds: 43 * 60 },
        "gemini-weekly": { remaining_fraction: 0.18, reset_in_seconds: (3 * 24 + 3) * 3600 }
      }
    }),
    { config, now }
  ));
  assert.ok(consumed.includes("5h: 57% (43m) │ 7d: 18% (3d 3h)"), consumed);
  assert.ok(!consumed.includes("Usage "), consumed);

  const withIcons = strip(render(
    basePayload({
      terminal_width: 220,
      quota: {
        "gemini-5h": { remaining_fraction: 0.57, reset_in_seconds: 43 * 60 },
        "gemini-weekly": { remaining_fraction: 0.18, reset_in_seconds: (3 * 24 + 3) * 3600 }
      }
    }),
    { config: { ...config, showIcons: true }, now }
  ));
  assert.ok(withIcons.includes("5h: 57% (↻ 43m) │ 7d: 18% (↻ 3d 3h)"), withIcons);

  // Untouched 100% windows without reset countdowns
  const untouched = strip(render(
    basePayload({
      terminal_width: 220,
      quota: {
        "gemini-5h": { remaining_fraction: 1, reset_time: "1970-01-01T00:00:00Z" },
        "gemini-weekly": { remaining_fraction: 1, reset_time: "1970-01-01T00:00:00Z" }
      }
    }),
    { config, now }
  ));
  assert.ok(untouched.includes("5h: 100% │ 7d: 100%"), untouched);
  assert.ok(!untouched.includes("Usage "), untouched);

  // Color bands aligned with percentageColor: >50% remaining = green (32), 26-50% = yellow (33), 11-25% = orange (38;5;208), <=10% = red (31)
  const colorCfg = { ...config, color: true };
  const coloredMid = render(
    basePayload({
      terminal_width: 220,
      quota: {
        "gemini-5h": { remaining_fraction: 0.57, reset_in_seconds: 43 * 60 },
        "gemini-weekly": { remaining_fraction: 0.18, reset_in_seconds: (3 * 24 + 3) * 3600 }
      }
    }),
    { config: colorCfg, now }
  );
  assert.ok(coloredMid.includes("\x1b[32m57%\x1b[0m"), coloredMid);
  assert.ok(coloredMid.includes("\x1b[38;5;208m18%\x1b[0m"), coloredMid);

  const coloredWarn = render(
    basePayload({
      terminal_width: 220,
      quota: {
        "gemini-5h": { remaining_fraction: 0.50, reset_in_seconds: 43 * 60 },
        "gemini-weekly": { remaining_fraction: 0.35, reset_in_seconds: (3 * 24 + 3) * 3600 }
      }
    }),
    { config: colorCfg, now }
  );
  assert.ok(coloredWarn.includes("\x1b[33m50%\x1b[0m"), coloredWarn);
  assert.ok(coloredWarn.includes("\x1b[33m35%\x1b[0m"), coloredWarn);

  const coloredCritical = render(
    basePayload({
      terminal_width: 220,
      quota: {
        "gemini-5h": { remaining_fraction: 0.08, reset_in_seconds: 12 * 60 },
        "gemini-weekly": { remaining_fraction: 0.90, reset_in_seconds: (5 * 24) * 3600 }
      }
    }),
    { config: colorCfg, now }
  );
  assert.ok(coloredCritical.includes("\x1b[31m8%\x1b[0m"), coloredCritical);
  assert.ok(coloredCritical.includes("\x1b[32m90%\x1b[0m"), coloredCritical);
});

test("mergeSubagents hides unmatched historical completed agents, matches CLI prompt-in-role, and keeps deterministic order", () => {
  const config = {
    ...defaultConfig(),
    color: false,
    showAgents: true,
    toolsScope: "turn" as const
  };
  const currentPrompt = "Inspect /Users/me/repo/src/statusline.ts and verify ordering.\nCheck edge cases too.";
  const transcriptSubs = [
    {
      id: "sub-old",
      role: "Researcher",
      typeName: "research",
      prompt: "Old task prompt from turn 1",
      title: "Researcher",
      status: "completed" as const,
      model: "gemini-3.5-flash-lite",
      startedAtMs: Date.parse("2026-12-04T16:00:00Z"),
      endedAtMs: Date.parse("2026-12-04T16:00:05Z"),
      totalTokens: 5000,
      inCurrentTurn: false
    },
    {
      id: "sub-cur-1",
      role: "Code Auditor",
      typeName: "research",
      prompt: "Inspect /Users/me/repo/src/statusline.ts and verify ordering. Check edge cases too.",
      title: "Code Auditor",
      status: "running" as const,
      model: "gemini-4-neon-high",
      startedAtMs: Date.parse("2026-12-04T18:12:00Z"),
      totalTokens: 12000,
      inCurrentTurn: true
    },
    {
      id: "sub-cur-2",
      role: "Researcher",
      typeName: "research",
      prompt: "Current researcher prompt",
      title: "Researcher",
      status: "running" as const,
      model: "gemini-3.5-flash-lite",
      startedAtMs: Date.parse("2026-12-04T18:12:05Z"),
      totalTokens: 8000,
      inCurrentTurn: true
    }
  ];

  // Simulate Antigravity CLI Go-map randomized payload.subagents:
  // - 4 historical completed agents (some scrolled past transcript tail, so unmatched)
  // - older completed Researcher appearing BEFORE running Researcher
  // - CLI placing raw Prompt into `role` with no `id`
  const permA = [
    { name: "research", role: "Historical task 1 from 2 hours ago", status: "completed" },
    { name: "research", role: "Old task prompt from turn 1", status: "completed" },
    { name: "research", role: "Current researcher prompt", status: "running" },
    { name: "research", role: "Historical task 2 from 1 hour ago", status: "completed" },
    { name: "research", role: currentPrompt, status: "running" },
    { name: "self", role: "# Check Cache Layer\nInspect /a/b/cache.ts carefully.", status: "running" },
    { name: "research", role: "Historical task 3 from 30m ago", status: "completed" }
  ];
  const permB = [permA[5], permA[4], permA[6], permA[0], permA[2], permA[3], permA[1]];

  const renderWith = (subagents: Payload["subagents"]) =>
    strip(render(
      basePayload({ agent_state: "tool_use", terminal_width: 140, subagents }),
      {
        config,
        activity: {
          runningTools: [],
          completedTools: [],
          skills: [],
          mcps: [],
          steps: null,
          subagents: transcriptSubs
        },
        now: new Date("2026-12-04T18:12:15Z")
      }
    ))
      .split("\n")
      .filter(l => l.startsWith("Agents ("));

  const linesA = renderWith(permA);
  const linesB = renderWith(permB);

  // Order must be identical across random Go-map permutations.
  assert.deepEqual(linesA, linesB);
  // Only the 3 live running agents appear on one compact line; all 4 historical completed agents are hidden.
  assert.deepEqual(linesA, [
    "Agents (3): ◐ Code Auditor · 4 Neon High │ ◐ Researcher · 3.5 Flash Lite │ ◐ Check Cache Layer · 4 Neon High"
  ]);
});

test("compact agent line extracts swarm worker names, prioritizes model+effort, highlights heterogeneous models, and wraps cleanly", () => {
  const baseCfg = {
    ...defaultConfig(),
    color: false,
    showAgents: true
  };
  const swarmSubagents = [
    {
      name: "worker: Swarm Worker (prep-fixer)",
      role: "You own **Task A**: fix `parser.ts` edge cases and add tests.",
      model: "Gemini 4 Neon (XHigh)",
      status: "running"
    },
    {
      name: "worker: Swarm Worker (surface-fixer)",
      role: "You own **Task B**: update `renderer.ts` layout.",
      model: "Gemini 4 Hydrogen (High)",
      status: "running"
    },
    {
      name: "worker: Swarm Worker (window-fixer)",
      role: "You own **Task C**: tighten `window.ts` checks.",
      model: "Gemini 4 Neon (XHigh)",
      status: "running"
    }
  ];

  const wide = strip(render(
    basePayload({
      agent_state: "idle",
      model: { display_name: "Gemini 4 Neon", effort: "xhigh" },
      terminal_width: 160,
      subagents: swarmSubagents
    }),
    { config: baseCfg }
  ));
  const wideAgentLines = wide.split("\n").filter(l => l.startsWith("Agents ("));
  assert.deepEqual(wideAgentLines, [
    "Agents (3): ◐ prep-fixer · 4 Neon XHigh │ ◐ surface-fixer · 4 Hydrogen High │ ◐ window-fixer · 4 Neon XHigh"
  ]);
  assert.ok(!wide.includes("You own"), wide);
  assert.ok(!wide.includes("**Task"), wide);

  // Heterogeneous subagent model (4 Hydrogen High vs parent 4 Neon XHigh) gets magenta highlight (35).
  const colored = render(
    basePayload({
      agent_state: "idle",
      model: { display_name: "Gemini 4 Neon", effort: "xhigh" },
      terminal_width: 160,
      subagents: swarmSubagents
    }),
    { config: { ...baseCfg, color: true } }
  );
  assert.ok(colored.includes("\x1b[35m4 Hydrogen High\x1b[0m"), colored);
  assert.ok(colored.includes("\x1b[34m4 Neon XHigh\x1b[0m"), colored);

  // When payload model carries effort and transcript only has bare model id, preserve effort.
  const effortOut = strip(render(
    basePayload({
      agent_state: "tool_use",
      terminal_width: 140,
      subagents: [
        { name: "worker: Swarm Worker (prep-fixer)", role: "prep prompt", model: "Gemini 4 Neon (Medium)", status: "running" }
      ]
    }),
    {
      config: baseCfg,
      activity: {
        runningTools: [],
        completedTools: [],
        skills: [],
        mcps: [],
        steps: null,
        subagents: [
          {
            role: "prep-fixer",
            typeName: "swarm",
            title: "prep-fixer",
            status: "running",
            model: "gemini-4-neon",
            startedAtMs: Date.parse("2026-12-06T07:00:00Z"),
            inCurrentTurn: true
          }
        ]
      },
      now: new Date("2026-12-06T07:05:00Z")
    }
  ));
  assert.ok(effortOut.includes("Agents (1): ◐ prep-fixer · 4 Neon Med"), effortOut);
  assert.ok(!effortOut.includes("(5m)"), effortOut);

  // Narrow terminal wraps to at most 2 lines and shows +N more when overflowed.
  const narrow = strip(render(
    basePayload({
      agent_state: "idle",
      model: { display_name: "Gemini 4 Neon", effort: "xhigh" },
      terminal_width: 58,
      subagents: swarmSubagents
    }),
    { config: baseCfg }
  ));
  const narrowLines = narrow.split("\n");
  const agentsIdx = narrowLines.findIndex(l => l.startsWith("Agents (3): "));
  assert.ok(agentsIdx >= 0, narrow);
  const agentBlock = narrowLines.slice(agentsIdx);
  assert.equal(agentBlock.length, 2, narrow);
  assert.ok(agentBlock[0].includes("prep-fixer · 4 Neon XHigh"), narrow);
  assert.ok(agentBlock[1].includes("surface-fixer · 4 Hydrogen High"), narrow);
  assert.ok(agentBlock[1].includes("+1 more"), narrow);
});

test("compact agent line covers model formats, live switch precedence, prefix cleanup, duplicate names, statuses, and guaranteed +N more", () => {
  const plainCfg = { ...defaultConfig(), color: false, showAgents: true };
  const colorCfg = { ...defaultConfig(), color: true, showAgents: true };

  // 1. Model formatting edge cases (Extra High, kebab versions, lowercase xhigh, placeholder IDs)
  //    and parent kebab-case model.id comparison (no false magenta).
  const modelVariants = render(
    basePayload({
      agent_state: "working",
      model: { id: "gemini-4-neon-xhigh" },
      terminal_width: 220,
      subagents: [
        { name: "worker: Swarm Worker (a)", role: "t", model: "Gemini 4 Neon (XHigh)", status: "running" },
        { name: "worker: Swarm Worker (b)", role: "t", model: "Claude Sonnet 4.6 (Extra High)", status: "running" },
        { name: "worker: Swarm Worker (c)", role: "t", model: "claude-opus-4-6-xhigh", status: "running" },
        { name: "worker: Swarm Worker (d)", role: "t", model: "GPT-5.4 (xhigh)", status: "running" },
        { name: "worker: Swarm Worker (e)", role: "t", model: "MODEL_PLACEHOLDER_M532", status: "running" }
      ]
    }),
    { config: colorCfg }
  );
  const plainVariants = strip(modelVariants);
  assert.ok(plainVariants.includes("a · 4 Neon XHigh"), plainVariants);
  assert.ok(plainVariants.includes("b · Sonnet 4.6 XHigh"), plainVariants);
  assert.ok(plainVariants.includes("c · Opus 4.6 XHigh"), plainVariants);
  assert.ok(plainVariants.includes("d · GPT-5.4 XHigh"), plainVariants);
  assert.ok(plainVariants.includes("e · M532"), plainVariants);
  // Same model as parent kebab-case id renders blue (34), not magenta (35).
  assert.ok(modelVariants.includes("\x1b[34m4 Neon XHigh\x1b[0m"), modelVariants);
  assert.ok(modelVariants.includes("\x1b[35mSonnet 4.6 XHigh\x1b[0m"), modelVariants);

  // 2. Live payload model wins over stale transcript model after swarm model switch, and concrete
  //    payload beats transcript alias, while same-base transcript effort still enriches bare payload.
  const precedence = strip(render(
    basePayload({
      agent_state: "working",
      model: { display_name: "Gemini 4 Neon", effort: "xhigh" },
      terminal_width: 200,
      subagents: [
        { name: "worker: Swarm Worker (switched)", role: "t", model: "Gemini 4 Hydrogen (High)", status: "running" },
        { name: "research", role: "Scanner", model: "Gemini 3.1 Flash Lite", status: "running" },
        { name: "research", role: "Enriched", model: "Gemini 4 Carbon", status: "running" }
      ]
    }),
    {
      config: plainCfg,
      activity: {
        runningTools: [],
        completedTools: [],
        skills: [],
        mcps: [],
        steps: null,
        subagents: [
          { role: "switched", typeName: "swarm", title: "switched", status: "running", model: "Gemini 4 Neon (XHigh)", inCurrentTurn: true },
          { role: "Scanner", typeName: "research", title: "Scanner", status: "running", model: "flash_lite", inCurrentTurn: true },
          { role: "Enriched", typeName: "research", title: "Enriched", status: "running", model: "gemini-4-carbon-medium", inCurrentTurn: true }
        ]
      }
    }
  ));
  assert.ok(precedence.includes("switched · 4 Hydrogen High"), precedence);
  assert.ok(precedence.includes("Scanner · 3.1 Flash Lite"), precedence);
  assert.ok(precedence.includes("Enriched · 4 Carbon Med"), precedence);

  // 3. Prefixed non-swarm names, nested parens, unmatched failed/working/error statuses, and generic headings.
  const namesAndStatuses = strip(render(
    basePayload({
      agent_state: "working",
      terminal_width: 220,
      subagents: [
        { name: "research: Codebase Researcher", role: "Inspect all routing handlers in src/router.ts and list edge cases.", model: "Gemini 4 Neon (High)", status: "working" },
        { name: "self: Test Runner", role: "Run the unit test suite across packages.", model: "Gemini 3.8 Flash (Low)", status: "running" },
        { name: "worker: Swarm Worker (fixer (v2))", role: "Fix issue", model: "Gemini 4 Hydrogen (XHigh)", status: "failed" },
        { name: "self", role: "## Goal\nInvestigate `cache.ts` race condition", model: "Gemini 4 Neon (XHigh)", status: "error" }
      ]
    }),
    { config: plainCfg }
  ));
  assert.ok(namesAndStatuses.includes("Agents (4):"), namesAndStatuses);
  assert.ok(namesAndStatuses.includes("◐ Codebase Researcher · 4 Neon High"), namesAndStatuses);
  assert.ok(namesAndStatuses.includes("◐ Test Runner · 3.8 Flash Low"), namesAndStatuses);
  assert.ok(namesAndStatuses.includes("✗ fixer (v2) · 4 Hydrogen XHigh"), namesAndStatuses);
  assert.ok(namesAndStatuses.includes("✗ Investigate cache.ts ra… · 4 Neon XHigh"), namesAndStatuses);

  // 4. Duplicate parallel custom TypeName workers differentiate via cleaned prompt instead of colliding.
  const dupBatch = strip(render(
    basePayload({
      agent_state: "working",
      terminal_width: 200,
      subagents: [
        { name: "batch-judge", role: "Score batch 01 entries from input archive.", model: "Gemini 4 Neon (High)", status: "running" },
        { name: "batch-judge", role: "Score batch 02 entries from input archive.", model: "Gemini 4 Neon (High)", status: "running" }
      ]
    }),
    { config: plainCfg }
  ));
  assert.ok(dupBatch.includes("Score batch 01"), dupBatch);
  assert.ok(dupBatch.includes("Score batch 02"), dupBatch);

  // 5. Ultra-narrow width still preserves model+effort rather than dropping it.
  const ultraNarrow = strip(render(
    basePayload({
      agent_state: "working",
      terminal_width: 32,
      subagents: [
        { name: "worker: Swarm Worker (prep-fixer)", role: "t", model: "Gemini 4 Hydrogen (High)", status: "running" }
      ]
    }),
    { config: plainCfg }
  ));
  const ultraLine = ultraNarrow.split("\n").find(l => l.startsWith("Agents (1):")) ?? "";
  assert.ok(ultraLine.includes("4 Hydrogen High"), ultraLine);
  assert.ok(visibleLen(ultraLine) <= 32, ultraLine);

  // 6. Tight widths with 6 agents always keep "+N more" visible and consistent with total count.
  const sixWorkers = [1, 2, 3, 4, 5, 6].map(n => ({
    name: `worker: Swarm Worker (worker-${n})`,
    role: "t",
    model: n % 2 === 0 ? "Gemini 4 Hydrogen (High)" : "Gemini 4 Neon (XHigh)",
    status: "running"
  }));
  for (const w of [36, 45, 58, 72, 90]) {
    const out = strip(render(
      basePayload({ agent_state: "working", terminal_width: w, subagents: sixWorkers }),
      { config: plainCfg }
    ));
    const lines = out.split("\n");
    const idx = lines.findIndex(l => l.startsWith("Agents (6):"));
    assert.ok(idx >= 0, `width=${w}\n${out}`);
    const block = lines.slice(idx);
    assert.ok(block.length <= 2, `width=${w}\n${block.join("\n")}`);
    for (const l of block) {
      assert.ok(visibleLen(l) <= w, `width=${w} exceeded (${visibleLen(l)}): ${l}`);
    }
    const chipCount = (block.join("\n").match(/◐ /g) ?? []).length;
    const moreMatch = block[block.length - 1].match(/\+(\d+) more$/);
    assert.ok(moreMatch, `width=${w} missing +N more:\n${block.join("\n")}`);
    assert.equal(chipCount + Number(moreMatch[1]), 6, `width=${w} count mismatch:\n${block.join("\n")}`);
  }
});

test("flowHeader packs Skills and MCPs onto one line when wide, wraps when narrow, and caps long MCP tool badges", () => {
  const cfg = { ...defaultConfig(), color: false, flowHeader: true, showTools: true, showSkills: true, showMcps: true };
  const activity = {
    runningTools: [{ name: "customserver:very_long_mcp_tool_name_exceeding_cap", rawName: "call_mcp_tool" }],
    completedTools: [
      { name: "codegraph:impact", count: 4 },
      { name: "Board", count: 9 },
      { name: "Swarm", count: 3 }
    ],
    skills: ["commit", "swarm_pane"],
    mcps: ["codegraph", "gitnexus"],
    steps: null,
    subagents: []
  };

  const wide = strip(render(basePayload({ terminal_width: 140 }), { config: cfg, activity }));
  const wideLines = wide.split("\n");
  assert.ok(
    wideLines.some(l => l === "✓ Skills (2): commit, swarm_pane │ ✓ MCPs (2): codegraph, gitnexus"),
    wide
  );
  // Long MCP tool badge is clipped to stay compact.
  const toolsLine = wideLines.find(l => l.includes("codegraph:impact ×4")) ?? "";
  assert.ok(toolsLine.includes("customserver:very_long_mc…"), toolsLine);
  for (const l of wideLines) {
    assert.ok(visibleLen(l) <= 140, `wide line exceeded: ${l}`);
  }

  // Narrow width separates Skills and MCPs cleanly without overflowing.
  const narrow = strip(render(basePayload({ terminal_width: 52 }), { config: cfg, activity }));
  const narrowLines = narrow.split("\n");
  assert.ok(narrowLines.some(l => l.startsWith("✓ Skills (2): ")), narrow);
  assert.ok(narrowLines.some(l => l.startsWith("✓ MCPs (2): ")), narrow);
  for (const l of narrowLines) {
    assert.ok(visibleLen(l) <= 52, `narrow line exceeded (${visibleLen(l)}): ${l}`);
  }
});

test("adaptive title reserves line-1 right slot on wide/laptop screens without double rules and compact left-aligns on phone widths", () => {
  const title = "AB实验验证情况";
  const cfg = {
    ...defaultConfig(),
    color: false,
    showIcons: false,
    flowHeader: true,
    showTitle: true,
    titlePosition: "adaptive" as const,
    titleMaxColumns: 36,
    showCost: false,
    showEnv: false
  };

  // 1. Wide display (160 cols): everything plus right-aligned title stays on line 1.
  const wide = strip(render(basePayload({ terminal_width: 160, conversation_title: title }), {
    config: cfg,
    gitBranch: "main"
  }));
  const wideLines = wide.split("\n");
  assert.equal(wideLines.length, 1, wide);
  assert.equal(visibleLen(wideLines[0]), 160, wideLines[0]);
  assert.ok(wideLines[0].endsWith(title), wideLines[0]);
  assert.ok(wideLines[0].includes("  " + title), wideLines[0]);

  // 2. Laptop width (135 cols) with many header segments: reserves right slot on line 1 so
  // secondary segments wrap onto line 2 instead of pushing the title into a duplicate rule bar.
  const laptop = strip(render(basePayload({
    terminal_width: 135,
    conversation_title: title,
    quota: {
      "gemini-5h": { remaining_fraction: 0.73, reset_in_seconds: 4140 },
      "gemini-weekly": { remaining_fraction: 0.78, reset_in_seconds: 496800 }
    }
  }), {
    config: { ...cfg, showEnv: true, showCacheHit: true, showTokenSpeed: true },
    gitBranch: "master",
    tokenMetrics: {
      inputTokens: 280000,
      outputTokens: 21000,
      cacheHitRatio: 0.988,
      tokensPerSecond: 171
    },
    workspaceEnv: { ruleFiles: 3, ruleLabel: "rules", mcpCount: 5, mcpNames: [], hookCount: 1 }
  }));
  const laptopLines = laptop.split("\n");
  assert.equal(laptopLines.length, 2, laptop);
  assert.equal(visibleLen(laptopLines[0]), 135, laptopLines[0]);
  assert.ok(!laptopLines[0].includes("─"), laptopLines[0]);
  assert.ok(laptopLines[0].endsWith("  " + title), laptopLines[0]);
  assert.ok(laptopLines[1].includes("3 rules"), laptopLines[1]);
  assert.ok(visibleLen(laptopLines[1]) <= 135, laptopLines[1]);

  // 3. Phone narrow width (44 cols): compact top left-aligned without rule padding, using full width.
  const phoneTitle = "优化手机端状态栏标题排版与截断";
  const phone = strip(render(basePayload({ terminal_width: 44, conversation_title: phoneTitle }), {
    config: { ...cfg, titleMaxColumns: 24 },
    gitBranch: "main"
  }));
  const phoneLines = phone.split("\n");
  assert.equal(phoneLines[0], phoneTitle);
  assert.ok(!phoneLines[0].includes("─"), phoneLines[0]);
  for (const l of phoneLines) {
    assert.ok(visibleLen(l) <= 44, `phone line exceeded (${visibleLen(l)}): ${l}`);
  }

  // 4. Inline mode keeps title embedded inside flowHeader segments.
  const inline = strip(render(basePayload({ terminal_width: 160, conversation_title: title }), {
    config: { ...cfg, titlePosition: "inline" as const },
    gitBranch: "main"
  }));
  assert.ok(inline.includes(` │ ${title} │ `), inline);
});

test("mergeSubagents matches full live payload role against CLI-truncated transcript brief prefix", () => {
  const fullBrief = [
    "你是 Session `#108413`（Task `69341`）暴露的 P2-1 纯 Bug 的编码作者。现场证据见看板 #373。",
    "",
    "### 隔离工作区约束（极重要）",
    "- 严禁修改主工作区 `/Users/me/repo`。",
    "- 所有编辑、测试与本地 commit 均在 `/tmp/wt-108413-dbg` 完成。",
    "- 完整排查 `status=\"upload_required\"` 与 `debug_terminal_without_upload` 的协作关系并补充回归测试。"
  ].join("\n");
  const truncatedPromptPrefix =
    "你是 Session `#108413`（Task `69341`）暴露的 P2-1 纯 Bug 的编码作者。现场证据见看板 #373。 ### 隔离工作区约束（极重要） - 严禁修改主工作区 `/Users/me/repo`。";

  const out = strip(render(
    basePayload({
      agent_state: "idle",
      terminal_width: 120,
      subagents: [
        { name: "worker", role: fullBrief, model: "Gemini 4 Neon (High)", status: "running" }
      ]
    }),
    {
      config: { ...defaultConfig(), color: false, showAgents: true },
      activity: {
        runningTools: [],
        completedTools: [],
        skills: [],
        mcps: [],
        steps: null,
        subagents: [
          {
            id: "bbafbdb7-4d7d-432a-b20b-96712bf07b27",
            role: "fix-108413-dbg-author",
            typeName: "swarm",
            prompt: truncatedPromptPrefix,
            title: "fix-108413-dbg-author",
            status: "running",
            model: "Gemini 4 Neon (High)",
            inCurrentTurn: true
          }
        ]
      }
    }
  ));

  const agentLine = out.split("\n").find(l => l.startsWith("Agents (1): ")) ?? "";
  assert.equal(agentLine, "Agents (1): ◐ fix-108413-dbg-author · 4 Neon High", out);
  assert.ok(!agentLine.includes("隔离工作区约束"), agentLine);
});

test("Skills and MCPs cap at 4 latest items with +N more and shrink cleanly on narrow widths", () => {
  const cfg = { ...defaultConfig(), color: false, flowHeader: true, showSkills: true, showMcps: true };
  const activity = {
    runningTools: [{ name: "Bash", rawName: "run_command", target: "npm test" }],
    completedTools: [
      { name: "Read", count: 2 },
      { name: "Edit", count: 2 }
    ],
    skills: ["dw-odin", "lark-doc", "rex", "ep-incident-triage", "swarm_pane", "lark-im"],
    mcps: ["mcpproxy", "codegraph", "dewu-devtools", "gitnexus", "context-mode"],
    steps: null,
    subagents: []
  };

  const wide = strip(render(basePayload({ terminal_width: 160 }), { config: cfg, activity }));
  const wideLines = wide.split("\n");
  // Completed tools stay on the left in first-seen order; running tool appends at the end.
  assert.ok(
    wideLines.some(l => l === "✓ Read ×2 │ ✓ Edit ×2 │ ◐ Bash: npm test"),
    wide
  );
  // Over 4 items: slides to latest 4 in stable first-seen order + "+N more".
  assert.ok(
    wideLines.some(l => l.includes("✓ Skills (6): rex, ep-incident-triage, swarm_pane, lark-im, +2 more")),
    wide
  );
  assert.ok(
    wideLines.some(l => l.includes("✓ MCPs (5): codegraph, dewu-devtools, gitnexus, context-mode, +1 more")),
    wide
  );
  // Compact capped lists fit on one combined line on wide screens.
  assert.ok(
    wideLines.some(l => l.includes("✓ Skills (6):") && l.includes("✓ MCPs (5):")),
    wide
  );

  const narrow = strip(render(basePayload({ terminal_width: 48 }), { config: cfg, activity }));
  const narrowLines = narrow.split("\n");
  const skillLine = narrowLines.find(l => l.startsWith("✓ Skills (6): ")) ?? "";
  assert.ok(skillLine.includes("+") && skillLine.endsWith(" more"), skillLine);
  assert.ok(visibleLen(skillLine) <= 48, `skillLine exceeded (${visibleLen(skillLine)}): ${skillLine}`);
});

test("subagent model aligns omitted major version with same-family parent and recognizes waiting_for_dependents as running", () => {
  const colorCfg = { ...defaultConfig(), color: true, showAgents: true };
  const rendered = render(
    basePayload({
      agent_state: "working",
      model: { id: "gemini-4-neon-high", display_name: "Gemini 4 Neon (High)", effort: "high" },
      terminal_width: 220,
      subagents: [
        { name: "self", role: "Coder Same", model: "Gemini Neon (High)", status: "running" },
        { name: "self", role: "Verifier Med", model: "Gemini Neon (Medium)", status: "waiting_for_dependents" },
        { name: "self", role: "Tracker", model: "Gemini Helium (High)", status: "running" },
        { name: "self", role: "Legacy Gen3", model: "gemini-3-neon-high", status: "running" }
      ]
    }),
    { config: colorCfg }
  );
  const plain = strip(rendered);
  // Same family without version prefix aligns to parent version "4" and keeps blue color (34).
  assert.ok(plain.includes("◐ Coder Same · 4 Neon High"), plain);
  assert.ok(rendered.includes("\x1b[34m4 Neon High\x1b[0m"), rendered);
  // Same family with different effort aligns version to "4 Neon Med" and highlights magenta (35);
  // waiting_for_dependents renders with running indicator ◐.
  assert.ok(plain.includes("◐ Verifier Med · 4 Neon Med"), plain);
  assert.ok(rendered.includes("\x1b[35m4 Neon Med\x1b[0m"), rendered);
  // Different family (Helium) and explicit different major version (3 Neon High) remain untouched and magenta.
  assert.ok(plain.includes("◐ Tracker · Helium High"), plain);
  assert.ok(rendered.includes("\x1b[35mHelium High\x1b[0m"), rendered);
  assert.ok(plain.includes("◐ Legacy Gen3 · 3 Neon High"), plain);
  assert.ok(rendered.includes("\x1b[35m3 Neon High\x1b[0m"), rendered);
});
