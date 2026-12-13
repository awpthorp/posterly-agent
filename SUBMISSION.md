# posterly distribution releases

## Current package

Plugin version 1.4.0. The Claude plugin connects to the hosted Claude profile through OAuth in `.mcp.json`. Cursor, Gemini CLI, Cline, and the Grok plugin pin `posterly-mcp-server@0.71.9`, the latest version published on npm. `package.json` and `package-lock.json` lock that same version. CLI fallbacks use `@posterly/cli@0.2.3`. The published server still depends on Zod 3.25.76, which `npm audit` reports as a high advisory. This release does not override that dependency. The OpenAI package has its own release process under `openai/`.

Run from this repository root for a Claude release:

```bash
node scripts/validate-template.mjs
node scripts/validate-distribution.mjs
node scripts/test-claude-runtime.mjs
claude plugin validate .
claude plugin validate .claude-plugin/marketplace.json
```

Keep the three posterly skill copies identical and the two setup skill copies identical. Raise the Claude plugin and its marketplace version together. Raise the other distributions only when shipping a release for them. Update npm pins and registry metadata after the matching server version is published and deployed. Do not add broad shell pre-approvals to a skill.

## Claude

Use the existing records at https://claude.ai/directory/manage. The plugin records previously needed changes because package launchers were unpinned. The hosted MCP connector was in review as of 2026-10-08. The hosted connector and plugin have separate submission records.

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

`registry/server.json` is the public release metadata copied from the MCP server's canonical metadata in the main app. The **Publish MCP Registry** workflow validates and publishes it using GitHub OIDC. It runs manually, with no long-lived GitHub or registry secret.

After merging a metadata update:

```bash
gh workflow run publish-registry.yml --repo awpthorp/posterly-agent
```

Verify the exact version appears as latest in the public registry API. Keep old release history. Do not npm publish from this wrapper repository.

## Further directories

- Cline requires a real installation test with Cline using only the README or `llms-install.md`, plus a 400 by 400 PNG. Complete that test before attesting it on a submission issue.
- ClawHub requires MIT-0 licensing for published skills. Agree on that license before publishing a copy; the repository currently uses MIT.
- Muse needs business verification and reviewer access. No submission history was visible under the personal login on 2026-10-08. Resolve the original publisher identity before submitting again.
- Glama and Smithery already have public listings; update existing records rather than creating duplicates.

Never commit API keys, reviewer credentials, private logs, or customer data. Reviewer access for one directory does not authorize sharing credentials with another.

## Claude runtime

The Claude plugin uses the existing HTTPS MCP endpoint at `https://www.poster.ly/api/mcp?profile=claude`. Claude manages OAuth and stores the resulting tokens. That connection does not launch a local process. Cursor, Gemini CLI, Cline, and the Grok plugin launch the pinned npm package, and `package.json` locks that dependency. The default `skills/` entries include the publishing workflow and setup.

The restricted catalog covers social publishing, existing-media uploads, text captions, social inboxes, and analytics. AI media generation, billing mutations, and legacy aliases are unavailable. Claude skills keep those operations out of the plugin workflow. Cursor and Gemini keep the standard local catalog.
