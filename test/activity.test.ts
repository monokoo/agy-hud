import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { collectActivity, parseTranscriptActivity } from "../src/activity";

function line(obj: Record<string, unknown>): string {
  return JSON.stringify(obj);
}

test("parseTranscriptActivity detects running tools, completed counts, skills, mcps, and steps", () => {
  const transcript = [
    line({ step_index: 0, type: "USER_INPUT", content: "<USER_REQUEST>hi</USER_REQUEST>" }),
    line({
      step_index: 1,
      type: "PLANNER_RESPONSE",
      tool_calls: [
        { name: "read_file", args: { Path: '"/Users/me/.gemini/skills/commit/SKILL.md"' } },
        { name: "read_file", args: { Path: '"/Users/me/proj/src/index.ts"' } },
        { name: "mcp__memory__search_nodes", args: { query: '"foo"' } },
        {
          name: "update_steps",
          args: {
            steps: JSON.stringify([
              { title: "Read code", status: "done" },
              { title: "Write patch", status: "in_progress" },
              { title: "Run tests", status: "pending" }
            ])
          }
        }
      ]
    }),
    line({ step_index: 2, type: "GENERIC", content: "ok" }),
    line({ step_index: 3, type: "GENERIC", content: "ok" }),
    line({ step_index: 4, type: "GENERIC", content: "ok" }),
    line({ step_index: 5, type: "GENERIC", content: "ok" }),
    line({
      step_index: 6,
      type: "PLANNER_RESPONSE",
      tool_calls: [
        { name: "run_command", args: { CommandLine: '"npm test"', toolSummary: '"Run unit tests"' } },
        { name: "edit_file", args: { Path: '"/Users/me/proj/src/app.ts"' } }
      ]
    }),
    line({ step_index: 7, type: "GENERIC", content: "exit 0" })
  ].join("\n");

  const active = parseTranscriptActivity(transcript, { agentState: "tool_use" });
  assert.deepEqual(active.runningTools, [
    { name: "Edit", rawName: "edit_file", target: "app.ts" }
  ]);
  assert.deepEqual(active.completedTools, [
    { name: "Read", count: 2 },
    { name: "MCP", count: 1 },
    { name: "Bash", count: 1 }
  ]);
  assert.deepEqual(active.skills, ["commit"]);
  assert.deepEqual(active.mcps, ["memory"]);
  assert.deepEqual(active.steps, {
    done: 1,
    total: 3,
    current: "Write patch",
    items: [
      { title: "Read code", status: "done" },
      { title: "Write patch", status: "in_progress" },
      { title: "Run tests", status: "pending" }
    ]
  });

  // When idle, any remaining pending batch counts as completed with no running tools.
  const idle = parseTranscriptActivity(transcript, { agentState: "idle" });
  assert.deepEqual(idle.runningTools, []);
  assert.deepEqual(idle.completedTools, [
    { name: "Read", count: 2 },
    { name: "MCP", count: 1 },
    { name: "Bash", count: 1 },
    { name: "Edit", count: 1 }
  ]);
});

test("parseTranscriptActivity resets tool counts per turn by default and clears finished steps on next turn", () => {
  const transcript = [
    line({ step_index: 0, type: "USER_INPUT", content: "<USER_REQUEST>turn 1</USER_REQUEST>" }),
    line({
      step_index: 1,
      type: "PLANNER_RESPONSE",
      tool_calls: [
        { name: "read_file", args: { Path: '"/Users/me/.gemini/skills/commit/SKILL.md"' } },
        { name: "run_command", args: { CommandLine: '"ls"' } },
        {
          name: "update_steps",
          args: {
            steps: JSON.stringify([
              { title: "Old step 1", status: "done" },
              { title: "Old step 2", status: "done" }
            ])
          }
        }
      ]
    }),
    line({ step_index: 2, type: "GENERIC", content: "ok" }),
    line({ step_index: 3, type: "GENERIC", content: "ok" }),
    line({ step_index: 4, type: "GENERIC", content: "ok" }),
    line({ step_index: 5, type: "USER_INPUT", content: "<USER_REQUEST>turn 2</USER_REQUEST>" }),
    line({
      step_index: 6,
      type: "PLANNER_RESPONSE",
      tool_calls: [{ name: "edit_file", args: { Path: '"/a/b.ts"' } }]
    }),
    line({ step_index: 7, type: "GENERIC", content: "ok" })
  ].join("\n");

  const perTurn = parseTranscriptActivity(transcript, { agentState: "idle", toolsScope: "turn" });
  assert.deepEqual(perTurn.completedTools, [{ name: "Edit", count: 1 }]);
  assert.deepEqual(perTurn.skills, ["commit"]);
  assert.equal(perTurn.steps, null);

  const perSession = parseTranscriptActivity(transcript, { agentState: "idle", toolsScope: "session" });
  assert.deepEqual(perSession.completedTools, [
    { name: "Read", count: 1 },
    { name: "Bash", count: 1 },
    { name: "Edit", count: 1 }
  ]);
});

test("parseTranscriptActivity falls back to command token when toolSummary is absent", () => {
  const transcript = line({
    step_index: 1,
    type: "PLANNER_RESPONSE",
    tool_calls: [
      { name: "run_command", args: { CommandLine: '"cd /tmp && NODE_ENV=test git status --short"' } }
    ]
  });
  const snap = parseTranscriptActivity(transcript, { agentState: "working" });
  assert.deepEqual(snap.runningTools, [
    { name: "Bash", rawName: "run_command", target: "git status" }
  ]);
});

test("collectActivity reads transcript.jsonl from brainDir safely", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-hud-act-"));
  const convId = "conv-123";
  const logsDir = path.join(dir, convId, ".system_generated", "logs");
  fs.mkdirSync(logsDir, { recursive: true });
  fs.writeFileSync(
    path.join(logsDir, "transcript.jsonl"),
    [
      line({
        step_index: 1,
        type: "PLANNER_RESPONSE",
        tool_calls: [{ name: "write_file", args: { Path: '"/a/b/foo.ts"' } }]
      }),
      line({ step_index: 2, type: "GENERIC", content: "created" })
    ].join("\n")
  );
  try {
    const snap = collectActivity(convId, { brainDir: dir, agentState: "idle" });
    assert.ok(snap);
    assert.deepEqual(snap.completedTools, [{ name: "Write", count: 1 }]);
    assert.equal(collectActivity("../escape", { brainDir: dir }), null);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("collectActivity enriches subagent concrete model from subagent transcript without computing tokens", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-hud-sub-"));
  const parentId = "parent-1";
  const subId = "sub-123";
  const parentLogs = path.join(dir, parentId, ".system_generated", "logs");
  const subLogs = path.join(dir, subId, ".system_generated", "logs");
  fs.mkdirSync(parentLogs, { recursive: true });
  fs.mkdirSync(subLogs, { recursive: true });

  fs.writeFileSync(
    path.join(parentLogs, "transcript.jsonl"),
    [
      line({ step_index: 0, type: "USER_INPUT", created_at: "2026-12-04T18:10:59Z", content: "<USER_REQUEST>go</USER_REQUEST>" }),
      line({
        step_index: 1,
        type: "PLANNER_RESPONSE",
        created_at: "2026-12-04T18:10:59Z",
        tool_calls: [{
          name: "invoke_subagent",
          args: {
            Role: '"Package Version Reader"',
            TypeName: '"research"',
            Model: '"flash_lite"',
            Prompt: '"Read package.json and return version"'
          }
        }]
      }),
      line({
        step_index: 2,
        type: "GENERIC",
        created_at: "2026-12-04T18:11:12Z",
        content: `Created the following subagent:\n{\n  "conversationId": "${subId}"\n}`
      }),
      line({
        step_index: 3,
        type: "SYSTEM_MESSAGE",
        created_at: "2026-12-04T18:11:16Z",
        content: `<SYSTEM_MESSAGE>\n[Message] timestamp=2026-12-04T18:11:15Z sender=${subId} priority=MESSAGE_PRIORITY_HIGH content=done\n</SYSTEM_MESSAGE>`
      })
    ].join("\n")
  );

  fs.writeFileSync(
    path.join(subLogs, "transcript.jsonl"),
    [
      line({ step_index: 0, type: "SYSTEM_MESSAGE", created_at: "2026-12-04T18:11:12Z" }),
      line({ step_index: 1, type: "PLANNER_RESPONSE", created_at: "2026-12-04T18:11:12Z", model: "gemini-3.5-flash-lite", input_tokens: 5060, cache_read_tokens: 0, output_tokens: 42 }),
      line({ step_index: 2, type: "PLANNER_RESPONSE", created_at: "2026-12-04T18:11:15Z", model: "gemini-3.5-flash-lite", input_tokens: 3452, cache_read_tokens: 2022, output_tokens: 63 })
    ].join("\n")
  );

  try {
    const snap = collectActivity(parentId, { brainDir: dir, agentState: "tool_use" });
    assert.ok(snap);
    assert.equal(snap.subagents.length, 1);
    const sub = snap.subagents[0];
    assert.equal(sub.id, subId);
    assert.equal(sub.status, "completed");
    assert.equal(sub.model, "gemini-3.5-flash-lite");
    assert.equal(sub.title, "Package Version Reader");
    assert.equal(sub.totalTokens, undefined);
    assert.equal(sub.startedAtMs, Date.parse("2026-12-04T18:11:12Z"));
    assert.equal(sub.endedAtMs, Date.parse("2026-12-04T18:11:15Z"));

    // On idle, completed subagents are hidden so their transcripts must not be opened.
    const idleSnap = collectActivity(parentId, { brainDir: dir, agentState: "idle" });
    assert.ok(idleSnap);
    assert.equal(idleSnap.subagents[0].model, "flash_lite");
    assert.equal(idleSnap.subagents[0].totalTokens, undefined);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("parseTranscriptActivity handles out-of-order GENERIC results and manage_subagents kill", () => {
  const transcript = [
    line({ step_index: 0, type: "USER_INPUT", content: "<USER_REQUEST>parallel</USER_REQUEST>" }),
    line({
      step_index: 1,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-04T18:10:00Z",
      tool_calls: [
        { name: "invoke_subagent", args: { Role: '"Worker A"', TypeName: '"research"', Prompt: '"Task A"' } },
        { name: "read_file", args: { Path: '"/tmp/foo.txt"' } }
      ]
    }),
    // read_file completes BEFORE invoke_subagent
    line({ step_index: 2, type: "GENERIC", created_at: "2026-12-04T18:10:01Z", content: "Showing lines 1-5" }),
    line({
      step_index: 3,
      type: "GENERIC",
      created_at: "2026-12-04T18:10:02Z",
      content: 'Created the following subagent:\n{\n  "conversationId": "sub-aaa"\n}'
    }),
    line({
      step_index: 4,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-04T18:10:10Z",
      tool_calls: [{ name: "manage_subagents", args: { Action: '"kill"', ConversationIds: '["sub-aaa"]' } }]
    }),
    line({ step_index: 5, type: "GENERIC", created_at: "2026-12-04T18:10:10Z", content: "killed" })
  ].join("\n");

  const snap = parseTranscriptActivity(transcript, { agentState: "tool_use" });
  assert.equal(snap.subagents.length, 1);
  assert.equal(snap.subagents[0].id, "sub-aaa");
  assert.equal(snap.subagents[0].status, "completed");
  assert.equal(snap.subagents[0].startedAtMs, Date.parse("2026-12-04T18:10:02Z"));
  assert.equal(snap.subagents[0].endedAtMs, Date.parse("2026-12-04T18:10:10Z"));
});

test("buildSubagentTitle uses concise Role as title and falls back to cleaned Prompt heading when Role is generic", () => {
  const transcript = [
    line({ step_index: 0, type: "USER_INPUT", content: "<USER_REQUEST>go</USER_REQUEST>" }),
    line({
      step_index: 1,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-04T18:10:00Z",
      tool_calls: [
        { name: "invoke_subagent", args: { Role: '"Auth Flow Auditor"', TypeName: '"research"', Prompt: '"Read /a/b/auth.ts and check every route."' } },
        { name: "invoke_subagent", args: { Role: '"research"', TypeName: '"research"', Prompt: JSON.stringify("# Investigate Cache Eviction\nCheck /a/b/cache.ts in detail.") } }
      ]
    })
  ].join("\n");

  const snap = parseTranscriptActivity(transcript, { agentState: "tool_use" });
  assert.equal(snap.subagents.length, 2);
  assert.equal(snap.subagents[0].title, "Auth Flow Auditor");
  assert.equal(snap.subagents[0].prompt, "Read /a/b/auth.ts and check every route.");
  assert.equal(snap.subagents[1].title, "Investigate Cache Eviction");
  assert.equal(snap.subagents[1].prompt, "# Investigate Cache Eviction Check /a/b/cache.ts in detail.");
});

test("parseTranscriptActivity expands sharded swarm add, updates swarm model, skips generic headings, and keeps >6 subagents", () => {
  const transcript = [
    line({ step_index: 0, type: "USER_INPUT", content: "<USER_REQUEST>run swarm</USER_REQUEST>" }),
    line({
      step_index: 1,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-06T07:00:00Z",
      tool_calls: [
        { name: "swarm", args: { action: '"add"', name: '"shard"', tasks: '["fix alpha","fix beta"]', model: '"gemini-4-neon-xhigh"' } },
        { name: "swarm", args: { action: '"add"', name: '"worker"', n: "2", brief: '"run checks"', model: '"gemini-4-neon-high"' } },
        { name: "invoke_subagent", args: { Role: '"self"', TypeName: '"self"', Prompt: JSON.stringify("## Goal\nInvestigate `cache.ts` race condition") } },
        { name: "invoke_subagent", args: { Role: '"self"', TypeName: '"self"', Prompt: '"Task: **Verify** migration script before deploy"' } },
        { name: "invoke_subagent", args: { Role: '"Batch 01"', TypeName: '"judge"', Prompt: '"b1"' } },
        { name: "invoke_subagent", args: { Role: '"Batch 02"', TypeName: '"judge"', Prompt: '"b2"' } },
        { name: "invoke_subagent", args: { Role: '"Batch 03"', TypeName: '"judge"', Prompt: '"b3"' } },
        { name: "invoke_subagent", args: { Role: '"Batch 04"', TypeName: '"judge"', Prompt: '"b4"' } }
      ]
    }),
    line({
      step_index: 2,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-06T07:02:00Z",
      tool_calls: [
        { name: "swarm", args: { action: '"model"', name: '"shard-1"', model: '"gemini-4-hydrogen-high"' } }
      ]
    })
  ].join("\n");

  const snap = parseTranscriptActivity(transcript, { agentState: "working" });
  assert.equal(snap.subagents.length, 10);
  const shard1 = snap.subagents.find(s => s.role === "shard-1");
  const shard2 = snap.subagents.find(s => s.role === "shard-2");
  const worker2 = snap.subagents.find(s => s.role === "worker-2");
  assert.equal(shard1?.model, "gemini-4-hydrogen-high");
  assert.equal(shard2?.model, "gemini-4-neon-xhigh");
  assert.equal(worker2?.typeName, "swarm");
  assert.equal(snap.subagents[4].title, "Investigate cache.ts race condition");
  assert.equal(snap.subagents[5].title, "Verify migration script before deploy");
});

test("parseTranscriptActivity detects lazy call_mcp_tool/resources, friendly swarm tools, and links swarm GENERIC JSON", () => {
  const transcript = [
    line({ step_index: 0, type: "USER_INPUT", content: "<USER_REQUEST>audit graph and run swarm</USER_REQUEST>" }),
    line({
      step_index: 1,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-06T08:00:00Z",
      tool_calls: [
        { name: "call_mcp_tool", args: { ServerName: '"codegraph"', ToolName: '"codegraph_impact"', Arguments: '{}' } },
        { name: "call_mcp_tool", args: { ServerName: '"gitnexus"', ToolName: '"impact"', Arguments: '{}' } },
        { name: "read_resource", args: { ServerName: '"docs"', Uri: '"file:///repo/spec.md"' } },
        { name: "swarm", args: { action: '"add"', name: '"worker-a"', brief: '"Fix parser"' } },
        { name: "read_board", args: { since: "1" } },
        { name: "post_message", args: { text: '"@worker-a go"' } },
        { name: "swarm_wait", args: { since: "1" } },
        { name: "send_message", args: { Recipient: '"12345678-aaaa-bbbb-cccc-1234567890ab"', Message: '"ping"' } }
      ]
    }),
    line({ step_index: 2, type: "GENERIC", content: "impact result 1" }),
    line({ step_index: 3, type: "GENERIC", content: "impact result 2" }),
    line({ step_index: 4, type: "GENERIC", content: "spec body" }),
    line({
      step_index: 5,
      type: "GENERIC",
      created_at: "2026-12-06T08:00:02Z",
      content: 'Created At: 2026-12-06T16:00:02+08:00\n{"status":"added","name":"worker-a","model":"gemini-4-neon-high","model_display_name":"Gemini 4 Neon (High)","conversation_id":"swarm-conv-1"}'
    }),
    line({ step_index: 6, type: "GENERIC", content: '{"messages":[]}' }),
    line({ step_index: 7, type: "GENERIC", content: '{"status":"posted"}' }),
    line({ step_index: 8, type: "GENERIC", content: '{"messages":[]}' }),
    line({ step_index: 9, type: "GENERIC", content: "sent" }),
    line({
      step_index: 10,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-06T08:01:00Z",
      tool_calls: [{ name: "swarm", args: { action: '"status"' } }]
    }),
    line({
      step_index: 11,
      type: "GENERIC",
      created_at: "2026-12-06T08:01:01Z",
      content: 'Created At: 2026-12-06T16:01:01+08:00\n{"board":"local","members":[{"name":"coordinator","state":"working","model_display_name":"Gemini 4 Neon (XHigh)"},{"name":"worker-a","state":"working","model_display_name":"Gemini 4 Hydrogen (High)"},{"name":"worker-b","state":"waiting","model_display_name":"Gemini 3.8 Flash (Low)"}]}'
    }),
    line({
      step_index: 12,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-06T08:02:00Z",
      tool_calls: [
        { name: "swarm", args: { action: '"model"', name: '"worker-a"' } },
        { name: "send_message", args: { Recipient: '"12345678-aaaa-bbbb-cccc-1234567890ab"', Message: '"done"' } }
      ]
    })
  ].join("\n");

  const snap = parseTranscriptActivity(transcript, { agentState: "tool_use" });
  // Stable first-seen order without reshuffling on repeat calls.
  assert.deepEqual(snap.mcps, ["codegraph", "gitnexus", "docs"]);
  const toolNames = new Map(snap.completedTools.map(t => [t.name, t.count]));
  assert.equal(toolNames.get("MCP"), 3);
  assert.equal(toolNames.get("codegraph:impact"), undefined);
  assert.equal(toolNames.get("gitnexus:impact"), undefined);
  assert.equal(toolNames.get("docs:resource"), undefined);
  assert.equal(toolNames.get("Swarm"), 2);
  assert.equal(toolNames.get("Board"), 1);
  assert.equal(toolNames.get("Post"), 1);
  assert.equal(toolNames.get("SwarmWait"), 1);
  assert.equal(toolNames.get("Msg"), 1);
  assert.deepEqual(snap.runningTools, [
    { name: "Swarm", rawName: "swarm", target: "model worker-a" },
    { name: "Msg", rawName: "send_message", target: "12345678" }
  ]);

  // worker-a linked conversation_id and updated model from swarm status; worker-b recovered; coordinator skipped.
  assert.equal(snap.subagents.length, 2);
  const wa = snap.subagents.find(s => s.role === "worker-a");
  const wb = snap.subagents.find(s => s.role === "worker-b");
  assert.equal(wa?.id, "swarm-conv-1");
  assert.equal(wa?.model, "Gemini 4 Hydrogen (High)");
  assert.equal(wa?.status, "running");
  assert.equal(wb?.model, "Gemini 3.8 Flash (Low)");
  assert.equal(wb?.status, "completed");
});

test("parseTranscriptActivity keeps specific server:tool while running, rolls completed MCP calls into MCP, rolls back GENERIC INVALID, and clears stale running subagents on CHECKPOINT", () => {
  const transcript = [
    line({ step_index: 0, type: "USER_INPUT", content: "<USER_REQUEST>investigate trace</USER_REQUEST>" }),
    line({
      step_index: 1,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-08T11:38:00Z",
      tool_calls: [
        { name: "swarm", args: { action: '"add"', name: '"verifier"', brief: '"Verify patch"' } },
        { name: "invoke_subagent", args: { TypeName: '"research"', Role: '"Bad Args"', Prompt: '"x"' } }
      ]
    }),
    line({
      step_index: 2,
      type: "GENERIC",
      status: "DONE",
      created_at: "2026-12-08T11:38:02Z",
      content: '{"status":"added","name":"verifier","model":"gemini-4-neon-high","conversation_id":"swarm-verifier-1"}'
    }),
    line({
      step_index: 3,
      type: "GENERIC",
      status: "INVALID",
      created_at: "2026-12-08T11:38:03Z",
      error: "invalid arguments:\n- missing property 'Prompt'",
      content: "Error invalid tool call: invalid arguments"
    }),
    // Compaction happens much later; stale running verifier from before compaction must settle.
    line({
      step_index: 4,
      type: "CHECKPOINT",
      status: "DONE",
      created_at: "2026-12-30T08:28:33Z",
      content: "# Resuming from a compaction"
    }),
    line({
      step_index: 5,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-30T08:30:00Z",
      tool_calls: [
        { name: "call_mcp_tool", args: { ServerName: '"trace-tools"', ToolName: '"get_span_detail"', Arguments: "{}" } },
        { name: "call_mcp_tool", args: { ServerName: '"trace-tools"', ToolName: '"query_logs"', Arguments: "{}" } }
      ]
    }),
    line({ step_index: 6, type: "GENERIC", status: "DONE", content: "span detail" })
  ].join("\n");

  const snap = parseTranscriptActivity(transcript, { agentState: "tool_use", toolsScope: "session" });
  // INVALID invoke_subagent was rolled back; pre-checkpoint running verifier was marked completed.
  assert.equal(snap.subagents.length, 1);
  assert.equal(snap.subagents[0].role, "verifier");
  assert.equal(snap.subagents[0].status, "completed");

  // Completed MCP tool rolls up into MCP ×1, while in-flight MCP tool keeps its specific label.
  const completed = new Map(snap.completedTools.map(t => [t.name, t.count]));
  assert.equal(completed.get("MCP"), 1);
  assert.equal(completed.get("trace-tools:get_span_detail"), undefined);
  assert.deepEqual(snap.runningTools, [
    { name: "trace-tools:query_logs", rawName: "call_mcp_tool", target: undefined }
  ]);
  assert.deepEqual(snap.mcps, ["trace-tools"]);
});

test("parseTranscriptActivity drops failed swarm add/invoke_subagent and handles switched model + long-error timestamps", () => {
  const longErr = "x".repeat(260);
  const transcript = [
    line({ step_index: 0, type: "USER_INPUT", created_at: "2026-12-10T01:00:00Z", content: "<USER_REQUEST>run</USER_REQUEST>" }),
    line({
      step_index: 1,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-10T01:00:01Z",
      tool_calls: [
        { name: "swarm", args: { action: '"add"', name: '"way-too-long-worker-name-here"', brief: '"bad"' } },
        { name: "swarm", args: { action: '"add"', name: '"good-worker"', brief: '"ok"' } },
        { name: "invoke_subagent", args: { Role: '"Failed Sub"', TypeName: '"research"', Prompt: '"fail"' } }
      ]
    }),
    line({
      step_index: 2,
      type: "GENERIC",
      status: "ERROR",
      error: `name "way-too-long-worker-name-here" is longer than 24 characters: ${longErr}`,
      created_at: "2026-12-10T01:00:02Z",
      content: "Encountered error in step execution"
    }),
    line({
      step_index: 3,
      type: "GENERIC",
      status: "DONE",
      created_at: "2026-12-10T01:00:03Z",
      content: 'Created At: 2026-12-10T09:00:03+08:00\n{"status":"added","name":"good-worker","model":"gemini-4-neon-high","model_display_name":"Gemini 4 Neon (High)","conversation_id":"good-conv-1"}'
    }),
    line({
      step_index: 4,
      type: "GENERIC",
      status: "ERROR",
      error: `failed to launch subagent: ${longErr}`,
      created_at: "2026-12-10T01:00:04Z",
      content: "Encountered error"
    }),
    line({
      step_index: 5,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-10T01:01:00Z",
      tool_calls: [{ name: "swarm", args: { action: '"model"', name: '"good-worker"', model: '"claude-opus-5-5-high"' } }]
    }),
    line({
      step_index: 6,
      type: "GENERIC",
      status: "DONE",
      created_at: "2026-12-10T01:01:01Z",
      content: 'Created At: 2026-12-10T09:01:01+08:00\n{"status":"switched","name":"good-worker","model":"claude-opus-5-5-high","model_display_name":"Claude Opus 5.5 (High)"}'
    }),
    line({
      step_index: 7,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-10T01:02:00Z",
      tool_calls: [{ name: "swarm", args: { action: '"model"', name: '"good-worker"', model: '"bad-model"' } }]
    }),
    line({
      step_index: 8,
      type: "GENERIC",
      status: "ERROR",
      error: `invalid model: ${longErr}`,
      created_at: "2026-12-10T01:02:01Z",
      content: "Encountered error"
    })
  ].join("\n");

  const snap = parseTranscriptActivity(transcript, { agentState: "working" });
  assert.equal(snap.subagents.length, 1);
  assert.equal(snap.subagents[0].role, "good-worker");
  assert.equal(snap.subagents[0].id, "good-conv-1");
  assert.equal(snap.subagents[0].model, "Claude Opus 5.5 (High)");
  assert.equal(snap.subagents[0].status, "running");
});

test("parseTranscriptActivity extracts targets for read_board, swarm_wait, post_message, schedule, and manage_subagents", () => {
  const transcript = [
    line({
      step_index: 1,
      type: "PLANNER_RESPONSE",
      tool_calls: [
        { name: "read_board", args: { since: "42" } },
        { name: "read_board", args: { seqs: "[10, 12]" } },
        { name: "swarm_wait", args: { since: "42", mentions_only: "true" } },
        { name: "post_message", args: { text: '"@verifier [done] ready for review"' } },
        { name: "schedule", args: { DurationSeconds: "120", Prompt: '"check build"' } },
        { name: "schedule", args: { CronExpression: '"*/5 * * * *"', Prompt: '"poll"' } },
        { name: "manage_subagents", args: { Action: '"list"' } }
      ]
    })
  ].join("\n");

  const snap = parseTranscriptActivity(transcript, { agentState: "tool_use" });
  assert.deepEqual(
    snap.runningTools.map(t => ({ name: t.name, target: t.target })),
    [
      { name: "Board", target: ">#42" },
      { name: "Board", target: "#10,#12" },
      { name: "SwarmWait", target: ">#42 @" },
      { name: "Post", target: "@verifier" },
      { name: "Schedule", target: "2m" },
      { name: "Schedule", target: "*/5 * * * *" },
      { name: "Agent", target: "list" }
    ]
  );
});

test("collectActivity reads latest truncated swarm status output.txt safely and skips unseen killed history", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-hud-trunc-status-"));
  const convId = "conv-swarm";
  const logsDir = path.join(dir, convId, ".system_generated", "logs");
  const stepsDir = path.join(dir, convId, ".system_generated", "steps", "42");
  fs.mkdirSync(logsDir, { recursive: true });
  fs.mkdirSync(stepsDir, { recursive: true });
  const outputPath = path.join(stepsDir, "output.txt");

  const members: Array<Record<string, unknown>> = [
    { name: "coordinator", state: "working", model_display_name: "Gemini 4 Neon (XHigh)" },
    { name: "active-worker", state: "working", model_display_name: "Claude Opus 5.5 (High)" },
    { name: "waiting-worker", state: "waiting", model_display_name: "Gemini 4 Neon (High)" }
  ];
  // Add 25 historical killed workers alphabetically after active-worker to ensure they cannot crowd it out.
  for (let i = 1; i <= 25; i += 1) {
    members.push({
      name: `z-killed-${String(i).padStart(2, "0")}`,
      state: "killed",
      killed: true,
      model_display_name: "Gemini 4 Neon (High)"
    });
  }
  fs.writeFileSync(outputPath, JSON.stringify({ title: "Big swarm", board: "local", members }), "utf8");

  fs.writeFileSync(
    path.join(logsDir, "transcript.jsonl"),
    [
      line({ step_index: 0, type: "USER_INPUT", content: "<USER_REQUEST>swarm</USER_REQUEST>" }),
      line({
        step_index: 1,
        type: "PLANNER_RESPONSE",
        created_at: "2026-12-10T02:00:00Z",
        tool_calls: [{ name: "swarm", args: { action: '"add"', name: '"active-worker"', brief: '"work"' } }]
      }),
      line({
        step_index: 2,
        type: "GENERIC",
        created_at: "2026-12-10T02:00:01Z",
        content: 'Created At: 2026-12-10T10:00:01+08:00\n{"status":"added","name":"active-worker","model":"gemini-4-neon-high","conversation_id":"aw-1"}'
      }),
      line({
        step_index: 3,
        type: "PLANNER_RESPONSE",
        created_at: "2026-12-10T02:05:00Z",
        tool_calls: [{ name: "swarm", args: { action: '"status"' } }]
      }),
      line({
        step_index: 4,
        type: "GENERIC",
        created_at: "2026-12-10T02:05:01Z",
        content: `Created At: 2026-12-10T10:05:01+08:00\nThe tool's output was truncated due to being too long. You can find the full output in a file at file://${outputPath}.\n\nHere is a preview with the middle of the output truncated:\n{"title":"Big swarm","board":"local","members":[{"name":"coord...`
      })
    ].join("\n"),
    "utf8"
  );

  try {
    const snap = collectActivity(convId, { brainDir: dir, agentState: "working", prefixCacheDir: "" });
    assert.ok(snap);
    const aw = snap.subagents.find(s => s.role === "active-worker");
    const ww = snap.subagents.find(s => s.role === "waiting-worker");
    assert.ok(aw, "active-worker must not be crowded out by 25 historical killed workers");
    assert.equal(aw.id, "aw-1");
    assert.equal(aw.model, "Claude Opus 5.5 (High)");
    assert.equal(aw.status, "running");
    assert.ok(ww);
    assert.equal(ww.status, "completed");
    assert.equal(snap.subagents.some(s => s.role.startsWith("z-killed-")), false);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("collectActivity preserves early skills, mcps, and subagent IDs across large transcripts and reads subagent head/tail accurately", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-hud-large-"));
  const cacheDir = path.join(dir, "prefix-cache");
  const parentId = "large-parent";
  const subId = "large-sub";
  const parentLogs = path.join(dir, parentId, ".system_generated", "logs");
  const subLogs = path.join(dir, subId, ".system_generated", "logs");
  fs.mkdirSync(parentLogs, { recursive: true });
  fs.mkdirSync(subLogs, { recursive: true });

  // Subagent transcript larger than 256KB so tail-only read would miss startedAtMs and distort cumulative tokens.
  const subFiller = "a".repeat(20_000);
  const subLines: string[] = [
    line({ step_index: 0, type: "SYSTEM_MESSAGE", created_at: "2026-12-10T03:00:00Z", content: "boot" }),
    line({ step_index: 1, type: "PLANNER_RESPONSE", created_at: "2026-12-10T03:00:05Z", model: "gemini-4-neon-high", input_tokens: 10000, cache_read_tokens: 0, output_tokens: 500 })
  ];
  for (let i = 2; i < 20; i += 1) {
    subLines.push(line({ step_index: i, type: "GENERIC", created_at: "2026-12-10T03:01:00Z", content: subFiller }));
  }
  subLines.push(
    line({ step_index: 20, type: "PLANNER_RESPONSE", created_at: "2026-12-10T03:05:00Z", model: "gemini-4-neon-xhigh", input_tokens: 4000, cache_read_tokens: 200000, output_tokens: 1200 }),
    line({ step_index: 21, type: "GENERIC", status: "ERROR", error: "e".repeat(300), created_at: "2026-12-10T03:05:30Z", content: "err" })
  );
  fs.writeFileSync(path.join(subLogs, "transcript.jsonl"), subLines.join("\n"), "utf8");

  // Parent transcript larger than maxBytes (we pass maxBytes=8192 to keep the test fast).
  const parentFiller = "b".repeat(4000);
  const parentLines: string[] = [
    line({ step_index: 0, type: "USER_INPUT", created_at: "2026-12-10T03:00:00Z", content: "<USER_REQUEST>big</USER_REQUEST>" }),
    line({
      step_index: 1,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-10T03:00:00Z",
      tool_calls: [
        { name: "read_file", args: { Path: '"/Users/me/.gemini/skills/early-skill/SKILL.md"' } },
        { name: "call_mcp_tool", args: { ServerName: '"dewu-devtools"', ToolName: '"query_logs"', Arguments: "{}" } },
        { name: "swarm", args: { action: '"add"', name: '"long-worker"', brief: '"run"' } }
      ]
    }),
    line({ step_index: 2, type: "GENERIC", created_at: "2026-12-10T03:00:01Z", content: "skill" }),
    line({ step_index: 3, type: "GENERIC", created_at: "2026-12-10T03:00:01Z", content: "mcp" }),
    line({
      step_index: 4,
      type: "GENERIC",
      created_at: "2026-12-10T03:00:02Z",
      content: `Created At: 2026-12-10T11:00:02+08:00\n{"status":"added","name":"long-worker","model":"gemini-4-neon-high","conversation_id":"${subId}"}`
    })
  ];
  for (let i = 5; i < 12; i += 1) {
    parentLines.push(line({ step_index: i, type: "GENERIC", created_at: "2026-12-10T03:02:00Z", content: parentFiller }));
  }
  parentLines.push(
    line({ step_index: 12, type: "PLANNER_RESPONSE", created_at: "2026-12-10T03:04:00Z", tool_calls: [{ name: "swarm", args: { action: '"status"' } }] }),
    line({
      step_index: 13,
      type: "GENERIC",
      created_at: "2026-12-10T03:04:01Z",
      content: 'Created At: 2026-12-10T11:04:01+08:00\n{"board":"local","members":[{"name":"long-worker","state":"working","model_display_name":"Gemini 4 Neon (High)"}]}'
    })
  );
  fs.writeFileSync(path.join(parentLogs, "transcript.jsonl"), parentLines.join("\n"), "utf8");

  try {
    const first = collectActivity(parentId, { brainDir: dir, agentState: "working", maxBytes: 8192, prefixCacheDir: cacheDir });
    assert.ok(first);
    assert.deepEqual(first.skills, ["early-skill"]);
    assert.deepEqual(first.mcps, ["dewu-devtools"]);
    const lw = first.subagents.find(s => s.role === "long-worker");
    assert.ok(lw);
    assert.equal(lw.id, subId);
    assert.equal(lw.model, "Gemini 4 Neon (High)");
    assert.equal(lw.totalTokens, undefined);
    assert.equal(lw.startedAtMs, Date.parse("2026-12-10T03:00:02Z"));

    // Second read should hit the incremental prefix cache with identical results.
    const second = collectActivity(parentId, { brainDir: dir, agentState: "working", maxBytes: 8192, prefixCacheDir: cacheDir });
    assert.ok(second);
    assert.deepEqual(second.skills, ["early-skill"]);
    assert.deepEqual(second.mcps, ["dewu-devtools"]);
    assert.equal(second.subagents.find(s => s.role === "long-worker")?.id, subId);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("parseTranscriptActivity decodes CLI-truncated JSON string briefs cleanly", () => {
  const truncatedBrief =
    '"你是 Session `#108413` 的编码作者。\\n\\n### 隔离工作区约束（极重要）\\n- 严禁修改主工作区。\\n- 检查 `status=\\"upload_required\\"` 处理逻辑\\uFFFD\n<truncated 1157 bytes>';
  const transcript = [
    line({ step_index: 0, type: "USER_INPUT", content: "<USER_REQUEST>go</USER_REQUEST>" }),
    line({
      step_index: 1,
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-14T11:40:00Z",
      truncated_fields: ["tool_calls"],
      tool_calls: [
        {
          name: "swarm",
          args: {
            action: '"add"',
            name: '"fix-108413-dbg-author"',
            brief: truncatedBrief
          }
        }
      ]
    })
  ].join("\n");

  const snap = parseTranscriptActivity(transcript, { agentState: "working" });
  assert.equal(snap.subagents.length, 1);
  assert.equal(snap.subagents[0].role, "fix-108413-dbg-author");
  const prompt = snap.subagents[0].prompt ?? "";
  assert.ok(prompt.startsWith("你是 Session `#108413` 的编码作者。 ### 隔离工作区约束（极重要）"), prompt);
  assert.ok(prompt.includes('status="upload_required"'), prompt);
  assert.ok(!prompt.includes("<truncated"), prompt);
  assert.ok(!prompt.includes("\\n"), prompt);
  assert.ok(!prompt.includes("\uFFFD"), prompt);
});

test("parseTranscriptActivity keeps stable first-seen order for tools/skills/mcps and resets them on CHECKPOINT compaction", () => {
  const transcript = [
    line({ step_index: 0, type: "USER_INPUT", content: "<USER_REQUEST>before compact</USER_REQUEST>" }),
    line({
      step_index: 1,
      type: "PLANNER_RESPONSE",
      tool_calls: [
        { name: "read_file", args: { Path: '"/Users/me/.gemini/skills/old-skill/SKILL.md"' } },
        { name: "call_mcp_tool", args: { ServerName: '"old-mcp"', ToolName: '"ping"', Arguments: "{}" } }
      ]
    }),
    line({ step_index: 2, type: "GENERIC", content: "ok" }),
    line({ step_index: 3, type: "GENERIC", content: "ok" }),
    line({ step_index: 4, type: "CHECKPOINT", content: "# Resuming from a compaction" }),
    line({
      step_index: 5,
      type: "PLANNER_RESPONSE",
      tool_calls: [
        { name: "read_file", args: { Path: '"/Users/me/.gemini/skills/skill-a/SKILL.md"' } },
        { name: "read_file", args: { Path: '"/Users/me/.gemini/skills/skill-b/SKILL.md"' } },
        { name: "read_file", args: { Path: '"/Users/me/.gemini/skills/skill-a/SKILL.md"' } },
        { name: "call_mcp_tool", args: { ServerName: '"mcp-1"', ToolName: '"a"', Arguments: "{}" } },
        { name: "call_mcp_tool", args: { ServerName: '"mcp-2"', ToolName: '"b"', Arguments: "{}" } },
        { name: "call_mcp_tool", args: { ServerName: '"mcp-1"', ToolName: '"c"', Arguments: "{}" } }
      ]
    })
  ].join("\n");

  const snap = parseTranscriptActivity(transcript, { agentState: "idle" });
  assert.deepEqual(snap.skills, ["skill-a", "skill-b"]);
  assert.deepEqual(snap.mcps, ["mcp-1", "mcp-2"]);
  assert.deepEqual(snap.completedTools, [
    { name: "Read", count: 3 },
    { name: "MCP", count: 3 }
  ]);
});

test("send_message reactivates completed subagents, rolls back on error, and resolves running target to role name", () => {
  const convId = "2843e775-39fa-48e5-828b-5b8eeef6d1f2";
  const baseLines = [
    JSON.stringify({
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-23T01:00:00Z",
      tool_calls: [{ name: "invoke_subagent", args: { TypeName: '"self"', Role: '"Stage4 Dedup Architect"', Model: '"Gemini Carbon (High)"', Prompt: '"Design dedup"' } }]
    }),
    JSON.stringify({
      type: "GENERIC",
      status: "DONE",
      created_at: "2026-12-23T01:00:02Z",
      content: `Created the following subagent: {\n  "conversationId": "${convId}"\n}`
    }),
    JSON.stringify({
      type: "SYSTEM_MESSAGE",
      created_at: "2026-12-23T01:05:00Z",
      content: `[Message] timestamp=2026-12-23T01:05:00Z sender=${convId}\nDone`
    }),
    JSON.stringify({ type: "USER_INPUT", content: "next wave" }),
    JSON.stringify({
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-23T01:10:00Z",
      tool_calls: [{ name: "send_message", args: { Recipient: JSON.stringify(convId), Message: '"Review Wave 32"' } }]
    })
  ];

  // While send_message is in flight: target displays the subagent's role name instead of 8-char UUID,
  // and the subagent transitions back to running in the current turn.
  const inflight = parseTranscriptActivity(baseLines.join("\n"), { agentState: "tool_use" });
  assert.equal(inflight.runningTools.length, 1);
  assert.equal(inflight.runningTools[0].name, "Msg");
  assert.equal(inflight.runningTools[0].target, "Stage4 Dedup Architect");
  assert.equal(inflight.subagents.length, 1);
  assert.equal(inflight.subagents[0].status, "running");
  assert.equal(inflight.subagents[0].inCurrentTurn, true);

  // If send_message fails with GENERIC ERROR, reactivation rolls back to completed.
  const errored = parseTranscriptActivity(
    [
      ...baseLines,
      JSON.stringify({ type: "GENERIC", status: "ERROR", created_at: "2026-12-23T01:10:01Z", error: "subagent not found" })
    ].join("\n"),
    { agentState: "working" }
  );
  assert.equal(errored.subagents[0].status, "completed");

  // If send_message succeeds, subagent remains running until its next SYSTEM_MESSAGE arrives.
  const active = parseTranscriptActivity(
    [
      ...baseLines,
      JSON.stringify({ type: "GENERIC", status: "DONE", created_at: "2026-12-23T01:10:01Z", content: "Message delivered." })
    ].join("\n"),
    { agentState: "idle" }
  );
  assert.equal(active.subagents[0].status, "running");

  const doneAgain = parseTranscriptActivity(
    [
      ...baseLines,
      JSON.stringify({ type: "GENERIC", status: "DONE", created_at: "2026-12-23T01:10:01Z", content: "Message delivered." }),
      JSON.stringify({ type: "SYSTEM_MESSAGE", created_at: "2026-12-23T01:15:00Z", content: `[Message] timestamp=2026-12-23T01:15:00Z sender=${convId}\nWave 32 approved` })
    ].join("\n"),
    { agentState: "working" }
  );
  assert.equal(doneAgain.subagents[0].status, "completed");
});

test("manage_subagents list snapshot parses active states (including waiting_for_dependents) and truncated JSON arrays", () => {
  const idRun = "2843e775-39fa-48e5-828b-5b8eeef6d1f2";
  const idWait = "82d2cc6a-dd2f-4601-9922-c45d85ad5ffe";
  const idIdle = "a978cf7e-aaf8-4200-af39-118cd10694bb";
  const truncatedContent =
    'Created At: 2026-12-24T15:29:09+08:00\nCompleted At: 2026-12-24T15:29:17+08:00\nYou have 6 active subagent(s):\n' +
    `[{"role":"R25 Mission Tracker","type":"self","conversationId":"${idWait}","state":"waiting_for_dependents","lastStepTime":"2026-12-24T06:50:51Z"},` +
    `{"role":"Stage4 Dedup Architect","type":"self","conversationId":"${idRun}","state":"running","lastStepTime":"2026-12-24T06:51:00Z"},` +
    `{"role":"Wave31 Verifier","type":"self","conversationId":"${idIdle}","state":"idle","lastStepTime":"2026-12-24T06:40:00Z"},` +
    `{"role":"Truncated Tail Worker","type":"self","conversationId":"deadbeef-0000-0000-0000-000000000000","state":"runni`;

  const text = [
    JSON.stringify({ type: "USER_INPUT", content: "check subagents" }),
    JSON.stringify({
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-24T06:51:05Z",
      tool_calls: [{ name: "manage_subagents", args: { Action: '"list"' } }]
    }),
    JSON.stringify({
      type: "GENERIC",
      status: "DONE",
      created_at: "2026-12-24T06:51:06Z",
      content: truncatedContent,
      truncated_fields: ["content"]
    }),
    // Subsequent send_message to the idle member resolved via list recovers its role name.
    JSON.stringify({
      type: "PLANNER_RESPONSE",
      created_at: "2026-12-24T06:52:00Z",
      tool_calls: [{ name: "send_message", args: { Recipient: JSON.stringify(idIdle), Message: '"Verify fix"' } }]
    })
  ].join("\n");

  const snap = parseTranscriptActivity(text, { agentState: "tool_use" });
  const byId = new Map(snap.subagents.map(s => [s.id, s]));
  assert.equal(byId.get(idWait)?.role, "R25 Mission Tracker");
  assert.equal(byId.get(idWait)?.status, "running");
  assert.equal(byId.get(idRun)?.role, "Stage4 Dedup Architect");
  assert.equal(byId.get(idRun)?.status, "running");
  assert.equal(byId.get(idIdle)?.role, "Wave31 Verifier");
  assert.equal(byId.get(idIdle)?.status, "running");
  assert.equal(snap.runningTools[0]?.target, "Wave31 Verifier");
  // The incomplete trailing JSON object must be skipped cleanly.
  assert.ok(!snap.subagents.some(s => s.role === "Truncated Tail Worker"));
});

test("prefix index preserves invoke_subagent metadata across 2MB tail boundary for reused long-lived subagents", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-hud-prefix-invoke-"));
  try {
    const brainDir = path.join(dir, "brain");
    const cacheDir = path.join(dir, "cache");
    const convId = "parent-conv-prefix-sub";
    const subId = "2843e775-39fa-48e5-828b-5b8eeef6d1f2";
    const logsDir = path.join(brainDir, convId, ".system_generated", "logs");
    fs.mkdirSync(logsDir, { recursive: true });

    const padding = "x".repeat(4000);
    const lines = [
      JSON.stringify({
        type: "PLANNER_RESPONSE",
        created_at: "2026-12-23T01:00:00Z",
        tool_calls: [{ name: "invoke_subagent", args: { TypeName: '"self"', Role: '"Stage4 Dedup Architect"', Model: '"Gemini Carbon (High)"', Prompt: '"Design dedup"' } }]
      }),
      JSON.stringify({
        type: "GENERIC",
        status: "DONE",
        created_at: "2026-12-23T01:00:02Z",
        content: `Created the following subagent: {\n  "conversationId": "${subId}"\n}`
      }),
      // Push the invoke_subagent record past a small maxBytes tail window.
      ...Array.from({ length: 12 }, (_, idx) => JSON.stringify({ type: "GENERIC", status: "DONE", content: `pad-${idx}-${padding}` })),
      JSON.stringify({ type: "USER_INPUT", content: "next wave" }),
      JSON.stringify({
        type: "PLANNER_RESPONSE",
        created_at: "2026-12-24T02:00:00Z",
        tool_calls: [{ name: "send_message", args: { Recipient: JSON.stringify(subId), Message: '"Review Wave 33"' } }]
      })
    ];
    fs.writeFileSync(path.join(logsDir, "transcript.jsonl"), lines.join("\n") + "\n", "utf8");

    const snap = collectActivity(convId, {
      brainDir,
      prefixCacheDir: cacheDir,
      agentState: "tool_use",
      maxBytes: 8192
    });
    assert.ok(snap);
    assert.equal(snap.runningTools[0]?.name, "Msg");
    assert.equal(snap.runningTools[0]?.target, "Stage4 Dedup Architect");
    const architect = snap.subagents.find(s => s.id === subId);
    assert.ok(architect, JSON.stringify(snap.subagents));
    assert.equal(architect.role, "Stage4 Dedup Architect");
    assert.equal(architect.model, "Gemini Carbon (High)");
    assert.equal(architect.status, "running");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
