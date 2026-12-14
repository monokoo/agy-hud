import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { defaultConfig, loadFromPaths, parseConfig } from "../src/config";

test("default config matches fork defaults", () => {
  const got = defaultConfig();
  assert.equal(got.showModel, true);
  assert.equal(got.showPlan, false);
  assert.equal(got.flowHeader, true);
  assert.equal(got.showProgressBar, true);
  assert.equal(got.multiline, true);
  assert.equal(got.color, true);
  assert.equal(got.showGitBranch, true);
  assert.equal(got.showCWD, true);
  assert.equal(got.showAgentState, true);
  assert.equal(got.showCost, true);
  assert.equal(got.showIcons, true);
  assert.equal(got.showTokens, false);
  assert.equal(got.showCacheHit, true);
  assert.equal(got.showTokenSpeed, true);
  assert.equal(got.showTtft, false);
  assert.equal(got.showEnv, true);
  assert.equal(got.showTools, true);
  assert.equal(got.showSkills, true);
  assert.equal(got.showMcps, true);
  assert.equal(got.showTodos, false);
  assert.equal(got.showAgents, true);
  assert.equal(got.toolsMaxItems, 5);
  assert.equal(got.toolsScope, "turn");
  assert.equal(got.debug, false);
  assert.equal(got.contextValue, "both");
  assert.equal(got.usageValue, "remaining");
  assert.equal(got.usageStyle, "compact");
});

test("load merges partial overrides", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-hud-"));
  const configPath = path.join(dir, "config.json");
  fs.writeFileSync(configPath, `{"color":false,"multiline":false,"debug":true,"show_agent_state":false,"show_icons":false,"context_value":"both","usage_value":"percent"}`);

  const got = loadFromPaths([configPath]);

  assert.equal(got.color, false);
  assert.equal(got.multiline, false);
  assert.equal(got.debug, true);
  assert.equal(got.showAgentState, false);
  assert.equal(got.showIcons, false);
  assert.equal(got.contextValue, "both");
  assert.equal(got.usageValue, "percent");
  assert.equal(got.showModel, true);
  assert.equal(got.showProgressBar, true);
  assert.equal(got.showGitBranch, true);
  assert.equal(got.showCWD, true);
});

test("load falls back on invalid JSON", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-hud-"));
  const configPath = path.join(dir, "config.json");
  fs.writeFileSync(configPath, "not json");

  assert.deepEqual(loadFromPaths([configPath]), defaultConfig());
});

test("show_cost false is honored from config JSON", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-hud-"));
  const configPath = path.join(dir, "config.json");
  fs.writeFileSync(configPath, JSON.stringify({ show_cost: false }));
  assert.equal(loadFromPaths([configPath]).showCost, false);
});

test("load uses first existing path", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-hud-"));
  const first = path.join(dir, "missing.json");
  const second = path.join(dir, "config.json");
  fs.writeFileSync(second, `{"show_cwd":false}`);

  assert.equal(loadFromPaths([first, second]).showCWD, false);
});

test("show_title is off by default and honored from config JSON", () => {
  assert.equal(defaultConfig().showTitle, false);
  assert.equal(defaultConfig().titlePosition, "adaptive");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-hud-"));
  const configPath = path.join(dir, "config.json");
  fs.writeFileSync(configPath, JSON.stringify({ show_title: true, title_position: "inline" }));
  const loaded = loadFromPaths([configPath]);
  assert.equal(loaded.showTitle, true);
  assert.equal(loaded.titlePosition, "inline");
  assert.equal(parseConfig(JSON.stringify({ title_position: "bogus" })).titlePosition, "adaptive");
});

test("show_mode is on by default and honored from config JSON", () => {
  assert.equal(defaultConfig().showMode, true);
  assert.equal(parseConfig(JSON.stringify({ show_mode: false })).showMode, false);
});

test("token metrics options honor defaults and boolean overrides", () => {
  const defaults = defaultConfig();
  assert.equal(defaults.showTokens, false);
  assert.equal(defaults.showTokenSpeed, true);
  assert.equal(defaults.showCacheHit, true);
  assert.equal(defaults.showTtft, false);

  const disabled = parseConfig(JSON.stringify({
    show_tokens: false,
    show_token_speed: false,
    show_cache_hit: false
  }));
  assert.equal(disabled.showTokens, false);
  assert.equal(disabled.showTokenSpeed, false);
  assert.equal(disabled.showCacheHit, false);

  const partial = parseConfig(JSON.stringify({
    show_tokens: true,
    show_token_speed: "yes"
  }));
  assert.equal(partial.showTokens, true);
  assert.equal(partial.showTokenSpeed, true);
});

// Notepad and Windows PowerShell's Set-Content -Encoding utf8 write a UTF-8 BOM. JSON.parse rejects
// it, which used to drop the whole file silently and render with the defaults.
test("a config file that starts with a UTF-8 byte order mark is still read", () => {
  assert.equal(parseConfig("\uFEFF" + JSON.stringify({ show_icons: false })).showIcons, false);
});
