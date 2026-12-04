import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { collectWorkspaceEnv } from "../src/workspaceEnv";

function makeTempDir(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "agy-hud-env-"));
}

test("collectWorkspaceEnv counts workspace rules, MCP servers, and enabled hooks", () => {
  const root = makeTempDir();
  const home = path.join(root, "home");
  const repo = path.join(home, "repo");
  const sub = path.join(repo, "packages", "app");
  fs.mkdirSync(path.join(repo, ".git"), { recursive: true });
  fs.mkdirSync(sub, { recursive: true });
  fs.mkdirSync(path.join(repo, ".agents", "rules"), { recursive: true });
  fs.mkdirSync(path.join(home, ".gemini", "config"), { recursive: true });

  fs.writeFileSync(path.join(repo, "AGENTS.md"), "# root");
  fs.writeFileSync(path.join(sub, "AGENTS.md"), "# sub");
  fs.writeFileSync(path.join(home, ".gemini", "config", "mcp_config.json"), JSON.stringify({
    mcpServers: {
      memory: { command: "npx" },
      github: { url: "https://example.com/mcp" },
      off: { command: "npx", disabled: true }
    }
  }));
  fs.writeFileSync(path.join(repo, ".agents", "mcp_config.json"), JSON.stringify({
    mcpServers: {
      memory: { command: "npx" },
      sqlite: { command: "sqlite-mcp" }
    }
  }));
  fs.writeFileSync(path.join(repo, ".agents", "hooks.json"), JSON.stringify({
    lint: { PostToolUse: [] },
    disabledHook: { enabled: false, PreToolUse: [] }
  }));

  try {
    const env = collectWorkspaceEnv({ cwd: sub, homedir: home });
    assert.equal(env.ruleFiles, 2);
    assert.equal(env.ruleLabel, "AGENTS.md");
    assert.equal(env.mcpCount, 3);
    assert.deepEqual(env.mcpNames, ["github", "memory", "sqlite"]);
    assert.equal(env.hookCount, 1);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("collectWorkspaceEnv handles empty directories and malformed JSON gracefully", () => {
  const root = makeTempDir();
  const home = path.join(root, "home");
  fs.mkdirSync(path.join(home, ".gemini", "config"), { recursive: true });
  fs.writeFileSync(path.join(home, ".gemini", "config", "mcp_config.json"), "{bad json");
  fs.writeFileSync(path.join(home, ".gemini", "config", "hooks.json"), "[]");
  try {
    const env = collectWorkspaceEnv({ cwd: home, homedir: home });
    assert.equal(env.ruleFiles, 0);
    assert.equal(env.mcpCount, 0);
    assert.equal(env.hookCount, 0);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
