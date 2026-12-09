# posterly distribution releases

## Current package

The Claude, Cursor, and Gemini CLI packages use version 1.3.5 and pin `posterly-mcp-server@0.52.1`. CLI fallbacks pin `@posterly/cli@0.2.0`. The OpenAI package has its own version and release process under `openai/`.

Run from this repository root before every release:

```bash
node scripts/validate-template.mjs
node scripts/validate-distribution.mjs
claude plugin validate .claude-plugin/plugin.json
claude plugin validate .claude-plugin/marketplace.json
```

Unreleased changes after 1.3.5: the skills now document batch signed uploads (up to 20 files), 20-file media drops, PDF uploads for LinkedIn document posts, and created-by fields, and the pins moved to `posterly-mcp-server@0.52.1` and `@posterly/cli@0.2.0`. The plugin version was deliberately not raised, because a new version means a fresh Claude directory review and a Cursor re-review while that submission is still pending. Raise all plugin versions together (Claude, Cursor, Gemini, both marketplace files, package.json, package-lock.json) when the next store release is cut. Until then, installs that already cached 1.3.5 keep the MCP version they cached.

Keep the three posterly skill copies identical and the two setup skill copies identical. Raise plugin versions together when changing these shared packages. Update a package pin only after that MCP version is published on npm and deployed, and only as part of the next store release. `registry/server.json` tracks the published official registry entry and can move ahead of the plugin pin. Do not add broad shell pre-approvals to a skill.

## Claude

Use the existing records at https://claude.ai/directory/manage. The plugin records previously needed changes because package launchers were unpinned. The hosted MCP connector was in review as of 2026-10-08. Local stdio runs in Claude Code and Cowork; web chat uses the separately submitted hosted connector at https://www.poster.ly/api/mcp.

Merge fixes, then use **Check for new commits** on a non-rejected record. A rejected record needs **Resubmit for review** on its Review tab. Verify the scanner is reading the new commit before claiming any finding has cleared. Do not create a duplicate submission or withdraw a record just to refresh it.

Verification has no separate application: Anthropic decides whether to escalate a connector to deeper testing. A pending review is not approval or verification. Follow https://claude.com/docs/plugins/submit and https://claude.com/docs/connectors/verification.

## Cursor

Submitted 2026-08-12. Receipt: "We've received your submission. We'll follow up at marketplace-publishing@cursor.com once we review your plugin." The logged-in publisher portal showed a new application form, without the older receipt's status, on 2026-10-08. Do not duplicate the application until the publisher identity or original submission has been resolved.

The submitted organization and handle were `posterly`; website https://www.poster.ly; repository https://github.com/awpthorp/posterly-agent. The prepared plugin remains in `plugins/posterly/`.

## Gemini CLI

The root `gemini-extension.json` exposes the pinned MCP server and requests an API key as a sensitive setting. Install using:

```bash
gemini extensions install https://github.com/awpthorp/posterly-agent
```

Add the `gemini-cli-extension` GitHub topic after merging. Google's gallery crawls public tagged repositories daily and lists packages that pass its validation. Tagging does not prove listing. See https://geminicli.com/docs/extensions/releasing/.

## Official MCP Registry

`registry/server.json` is the public release metadata copied from the MCP server's canonical metadata in the main app. It currently matches the published entry `io.github.awpthorp/posterly` 0.71.6: the same version on `posterly-mcp-server`, the remote `https://www.poster.ly/api/mcp`, and the existing icon URL `https://www.poster.ly/android-chrome-512x512.png`. That version is already the latest public entry, so do not run the publish workflow only to repeat it. The Claude, Cursor, and Gemini packages stay on `posterly-mcp-server@0.52.1` until the next store release. 0.71.6 depends on `@modelcontextprotocol/sdk` 1.32.1, while this plugin still overrides that SDK to 1.31.0.

The **Publish MCP Registry** workflow validates and publishes `registry/server.json` using GitHub OIDC. It runs manually, with no long-lived GitHub or registry secret.

After merging a later metadata update that is not already published:

```bash
gh workflow run publish-registry.yml --repo awpthorp/posterly-agent
```

Verify the exact version appears as latest in the public registry API. Keep old release history. Do not npm publish from this wrapper repository.

## Further directories

- Cline requires a real installation test with Cline using only the README or `llms-install.md`, plus a 400 by 400 PNG. That file is `assets/icon-400.png`: the existing posterly logo from `plugins/posterly/assets/logo.png`, resized to 400 by 400 with the same padding, on solid black (`#000000`). The mark uses transparent cutouts for the face and the fold, so those areas take the background colour. The registry `icons` field stays on the published HTTPS icon, because that schema only accepts an HTTPS URL. Gemini's manifest has no icon field. Do not submit the icon from this change. Complete the installation test before attesting it on a submission issue.
- ClawHub requires MIT-0 licensing for published skills. Agree on that license before publishing a copy; the repository currently uses MIT.
- Muse needs business verification and reviewer access. No submission history was visible under the personal login on 2026-10-08. Resolve the original publisher identity before submitting again.
- Glama and Smithery already have public listings; update existing records rather than creating duplicates.

Never commit API keys, reviewer credentials, private logs, or customer data. Reviewer access for one directory does not authorize sharing credentials with another.

## Claude locked runtime

Release 1.3.5 declares MCP 0.52.1 in the root package.json and package-lock.json. Claude installs those frozen dependencies without lifecycle scripts when it copies the plugin into its cache. The local server runs the installed Node entry point and gets its key from the sensitive userConfig option. For a local path install, run npm ci --ignore-scripts first. Cursor and Gemini retain their exactly pinned npx launchers.

## Claude directory scope

The Claude marketplace entry explicitly loads `claude-skills/posterly` and `claude-skills/setup` and sets `POSTERLY_DIRECTORY_PROFILE=claude`. MCP 0.52.1 supplies 55 local tools with functional descriptions. AI media generation, generation-job helpers, billing mutations, and legacy aliases are unavailable. Claude skills do not offer CLI or REST fallbacks for excluded operations. Cursor and Gemini use the standard catalog. The matching hosted review endpoint is `https://www.poster.ly/api/mcp?profile=claude`; approval and endpoint changes are separate portal actions.

The frozen runtime overrides the MCP SDK to 1.31.0, the patched 1.x version for GHSA-6qxp-vccf-f47h. The advisory explicitly excludes server and stdio roles, but the override also clears the dependency audit. A real stdio test validates the installed published package and rejects excluded names before any REST request.
