import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const config = JSON.parse(await readFile(new URL("../.mcp.json", import.meta.url), "utf8"));
const endpoint = new URL(config.mcpServers.posterly.url);
const requestOptions = () => ({ redirect: "error", signal: AbortSignal.timeout(15_000) });

const challenge = await fetch(endpoint, {
  ...requestOptions(),
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2025-06-18",
      capabilities: {},
      clientInfo: { name: "posterly-claude-plugin-smoke-test", version: "1.0.0" },
    },
  }),
});
assert.equal(challenge.status, 401);
const header = challenge.headers.get("www-authenticate") ?? "";
assert.match(header, /^Bearer /i);

const resourceMetadata = new URL(header.match(/\bresource_metadata="([^"]+)"/)?.[1]);
assert.equal(resourceMetadata.origin, endpoint.origin);
const metadataResponse = await fetch(resourceMetadata, requestOptions());
assert.equal(metadataResponse.status, 200);
const metadata = await metadataResponse.json();
const resource = new URL(metadata.resource);
assert.equal(resource.origin, endpoint.origin);
assert.equal(resource.pathname, endpoint.pathname);
assert.deepEqual(metadata.authorization_servers, [endpoint.origin]);

const discoveryResponse = await fetch(
  new URL("/.well-known/oauth-authorization-server", endpoint.origin),
  requestOptions(),
);
assert.equal(discoveryResponse.status, 200);
const discovery = await discoveryResponse.json();
assert.equal(discovery.issuer, endpoint.origin);
for (const field of ["authorization_endpoint", "token_endpoint", "registration_endpoint"]) {
  assert.equal(new URL(discovery[field]).origin, endpoint.origin, field);
}
assert(discovery.code_challenge_methods_supported.includes("S256"));
console.log("Claude plugin endpoint advertises posterly OAuth with PKCE.");
