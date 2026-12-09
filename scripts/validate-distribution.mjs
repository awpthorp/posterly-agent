import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (file) => readFile(file, "utf8");
const json = async (file) => JSON.parse(await read(file));
const claude = await json(".claude-plugin/plugin.json");
const cursor = await json("plugins/posterly/.cursor-plugin/plugin.json");
const gemini = await json("gemini-extension.json");
assert.equal(claude.version, cursor.version);
assert.equal(claude.version, gemini.version);
for (const file of [".claude-plugin/marketplace.json", ".cursor-plugin/marketplace.json"]) {
  assert.equal((await json(file)).metadata.version, claude.version, file);
}
const registry = await json("registry/server.json");
assert.equal(registry.name, "io.github.awpthorp/posterly");
assert.equal(registry.version, registry.packages[0].version);
assert.equal(registry.packages[0].registryType, "npm");
assert.equal(registry.packages[0].identifier, "posterly-mcp-server");
assert.equal(registry.remotes[0].type, "streamable-http");
assert.equal(registry.remotes[0].url, "https://www.poster.ly/api/mcp");
assert.equal(registry.icons[0].src, "https://www.poster.ly/android-chrome-512x512.png");
assert.equal(registry.icons[0].mimeType, "image/png");
assert.deepEqual(registry.icons[0].sizes, ["512x512"]);
const packageManifest = await json("package.json");
const pinnedMcp = packageManifest.dependencies["posterly-mcp-server"];
// Registry metadata can be newer than the store-pinned MCP package. See SUBMISSION.md.
for (const file of ["plugins/posterly/mcp.json", "gemini-extension.json"]) {
  const server = (await json(file)).mcpServers.posterly;
  assert.equal(server.command, "npx", file);
  assert.ok(Array.isArray(server.args) && server.args.length > 0, file);
  assert.deepEqual(server.args, ["-y", `posterly-mcp-server@${pinnedMcp}`], file);
}
const claudeServer = (await json(".mcp.json")).mcpServers.posterly;
assert.equal(claudeServer.command, "node");
assert.deepEqual(claudeServer.args, ["${CLAUDE_PLUGIN_ROOT}/node_modules/posterly-mcp-server/dist/index.js"]);
assert.equal(claudeServer.env.POSTERLY_API_KEY, "${user_config.api_key}");
assert.equal(claudeServer.env.POSTERLY_DIRECTORY_PROFILE, "claude");
const claudeEntry = (await json(".claude-plugin/marketplace.json")).plugins[0];
assert.deepEqual(claudeEntry.skills, ["./claude-skills/posterly", "./claude-skills/setup"]);
assert.equal(claudeEntry.strict, true);
assert.equal(claude.skills, undefined);
for (const name of ["posterly", "setup"]) assert((await read(`claude-skills/${name}/SKILL.md`)).includes("Claude directory scope"));
assert.equal(claude.userConfig.api_key.sensitive, true);
const lock = await json("package-lock.json");
assert.equal(packageManifest.dependencies["posterly-mcp-server"], pinnedMcp);
assert.deepEqual(lock.packages[""].dependencies, packageManifest.dependencies);
assert.equal(packageManifest.overrides["@modelcontextprotocol/sdk"], "1.31.0");
assert.equal(lock.packages["node_modules/@modelcontextprotocol/sdk"].version, "1.31.0");
for (const [path, pkg] of Object.entries(lock.packages)) {
  if (!path) continue;
  assert(pkg.version && pkg.integrity && pkg.resolved.startsWith("https://registry.npmjs.org/"), path);
}
const skill = await read("skills/posterly/SKILL.md");
assert.equal(await read("SKILL.md"), skill);
assert.equal(await read("plugins/posterly/skills/posterly/SKILL.md"), skill);
assert.equal(await read("skills/setup/SKILL.md"), await read("plugins/posterly/skills/setup/SKILL.md"));
for (const file of ["skills/posterly/SKILL.md", "skills/setup/SKILL.md", "plugins/posterly/commands/setup.md", "README.md"]) {
  const content = await read(file);
  assert(!content.includes("@latest"), `${file}: launcher must have an exact version`);
  assert(!/^allowed-tools:/m.test(content), `${file}: shell approvals belong to the user`);
}
assert.match(gemini.name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
assert.match(gemini.version, /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/);
assert.equal(gemini.mcpServers.posterly.httpUrl, undefined);
assert(gemini.settings.some((setting) => setting.envVar === "POSTERLY_API_KEY" && setting.sensitive === true));
await read(gemini.contextFileName);
for (const file of ["README.md", "llms-install.md", "SKILL.md"]) {
  assert((await read(file)).includes(`posterly-mcp-server@${pinnedMcp}`), file);
}
const icon = await readFile(".claude-plugin/icon.png");
assert.equal(icon.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
assert.equal(icon.readUInt32BE(16), 512);
assert.equal(icon.readUInt32BE(20), 512);
assert(icon.length < 2 * 1024 * 1024);
const directoryIcon = await readFile("assets/icon-400.png");
assert.equal(directoryIcon.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
assert.equal(directoryIcon.readUInt32BE(16), 400);
assert.equal(directoryIcon.readUInt32BE(20), 400);
assert(directoryIcon.length < 2 * 1024 * 1024);
console.log(`Distribution validation passed: plugin ${claude.version}, pinned MCP ${pinnedMcp}, registry ${registry.version}`);
