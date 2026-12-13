import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (file) => readFile(file, "utf8");
const json = async (file) => JSON.parse(await read(file));
const claude = await json(".claude-plugin/plugin.json");
const cursor = await json("plugins/posterly/.cursor-plugin/plugin.json");
const gemini = await json("gemini-extension.json");
const grok = await json(".grok-plugin/plugin.json");
assert.equal(cursor.version, gemini.version);
assert.equal(grok.version, cursor.version);
assert.equal(claude.version, cursor.version);
assert.equal(grok.mcpServers, "./.grok-plugin/mcp.json");
const claudeMarketplace = await json(".claude-plugin/marketplace.json");
assert.equal(claudeMarketplace.metadata.version, claude.version);
assert.equal((await json(".cursor-plugin/marketplace.json")).metadata.version, cursor.version);
const registry = await json("registry/server.json");
assert.equal(registry.version, registry.packages[0].version);
assert.equal(registry.description.length <= 100, true);
const stdioPin = ["-y", `posterly-mcp-server@${registry.version}`];
for (const file of ["plugins/posterly/mcp.json", "gemini-extension.json", ".grok-plugin/mcp.json"]) {
  const server = (await json(file)).mcpServers.posterly;
  assert.equal(server.command, "npx", file);
  assert.deepEqual(server.args, stdioPin, file);
}
assert((await read("llms-install.md")).includes(`posterly-mcp-server@${registry.version}`));
const packageManifest = await json("package.json");
const lock = await json("package-lock.json");
assert.equal(packageManifest.version, cursor.version);
assert.equal(packageManifest.dependencies["posterly-mcp-server"], registry.version);
assert.equal(packageManifest.overrides, undefined);
assert.deepEqual(lock.packages[""].dependencies, packageManifest.dependencies);
assert.equal(lock.packages["node_modules/posterly-mcp-server"].version, registry.version);
assert.equal(lock.packages["node_modules/@modelcontextprotocol/sdk"].version, "1.32.1");
for (const [path, pkg] of Object.entries(lock.packages)) {
  if (!path) continue;
  assert(pkg.version && pkg.integrity && pkg.resolved.startsWith("https://registry.npmjs.org/"), path);
}
const claudeServer = (await json(".mcp.json")).mcpServers.posterly;
assert.deepEqual(claudeServer, {
  type: "http",
  url: "https://www.poster.ly/api/mcp?profile=claude",
});
assert.equal(claude.userConfig, undefined);
const claudeEntry = claudeMarketplace.plugins[0];
assert.equal(claudeEntry.source, "./");
assert.equal(claudeEntry.strict, true);
assert.equal(claudeEntry.skills, undefined);
assert.equal(claude.skills, undefined);
for (const name of ["posterly", "setup"]) {
  const instructions = await read(`skills/${name}/SKILL.md`);
  assert(instructions.includes("Claude directory scope"), name);
  assert(instructions.includes("/mcp"), name);
}
const skill = await read("skills/posterly/SKILL.md");
assert(skill.includes(`posterly-mcp-server@${registry.version}`));
assert(skill.includes("@posterly/cli@0.2.3"));
assert(skill.includes("list_analytics"));
assert(!skill.includes("get_platform_schema"));
assert(!skill.includes("get_post_missing"));
assert((await read("skills/setup/SKILL.md")).includes("@posterly/cli@0.2.3"));
assert.equal(await read("SKILL.md"), skill);
assert.equal(await read("plugins/posterly/skills/posterly/SKILL.md"), skill);
assert.equal(await read("skills/setup/SKILL.md"), await read("plugins/posterly/skills/setup/SKILL.md"));
for (const file of ["skills/posterly/SKILL.md", "skills/setup/SKILL.md", "plugins/posterly/commands/setup.md", "README.md"]) {
  const content = await read(file);
  assert(!content.includes("@latest"), `${file}: launcher must have an exact version`);
  assert(!/^allowed-tools:/m.test(content), `${file}: shell approvals belong to the user`);
}
assert(gemini.settings.some((setting) => setting.envVar === "POSTERLY_API_KEY" && setting.sensitive === true));
await read(gemini.contextFileName);
const icon = await readFile(".claude-plugin/icon.png");
assert.equal(icon.readUInt32BE(16), 512);
assert.equal(icon.readUInt32BE(20), 512);
assert(icon.length < 2 * 1024 * 1024);
console.log(`Distribution validation passed: plugin ${claude.version}, local MCP ${registry.version}`);
