# posterly for AI agents

Schedule, publish, and manage social content across **18 platforms** with [posterly](https://www.poster.ly) from Claude Code, other Claude surfaces that support plugins, and any agent that can run MCP or shell commands.

**Platforms:** Instagram, TikTok, LinkedIn, YouTube, X, Facebook, Threads, Pinterest, Google Business Profile, Telegram, Bluesky, Discord, Slack, Mastodon, Dev.to, Hashnode, WordPress, Lemmy.

## What it does

- List connected social accounts, brands, and brand voice profiles
- Upload media (up to 20 files per call or drop link, including PDFs for LinkedIn document posts) and create, schedule, update, pause, and repair posts
- Find open posting slots and avoid schedule collisions
- Pull account and per-post analytics
- Manage Google Business Profile reviews, replies, audits, and gallery media
- Generate text captions through the Claude plugin. Standalone posterly integrations also offer image and video generation.
- Monitor publish outcomes via activity feeds and webhooks

A posterly plan with API access supports these interfaces:

| Interface | Best for | Entry point |
| --- | --- | --- |
| MCP | Claude and other MCP clients | The Claude plugin connects with OAuth. Other clients can use [hosted or local setup](https://www.poster.ly/mcp). |
| CLI | Terminal agents, scripts, CI | `npx -y @posterly/cli@0.2.0` |
| REST | Everything else | `https://www.poster.ly/api/v1` |

## Install for Claude Code

Add the marketplace, then install the plugin:

```
/plugin marketplace add awpthorp/posterly-agent
/plugin install posterly@posterly-agent
```

Open `/mcp` in Claude Code, select the posterly server, and choose **Authenticate**. Sign in to posterly in your browser. The plugin connects over HTTPS to `https://www.poster.ly/api/mcp?profile=claude` and uses the permissions you grant. Existing plugin users can update to 1.3.6 and sign in there.

### Guided setup skill

After the plugin is installed, run:

```
/posterly:setup
```

The walkthrough checks your sign-in and helps you connect a social account. The Claude plugin uses the restricted tool catalog for social publishing, existing-media uploads, captions, inboxes, and analytics. AI media generation and billing changes are unavailable in this profile. See the [privacy policy](https://www.poster.ly/privacy) for how posterly handles connected data.

## Install for Gemini CLI

```bash
gemini extensions install https://github.com/awpthorp/posterly-agent
```

Enter your posterly API key in the sensitive setting when prompted. The extension loads the same pinned local MCP package as the Cursor plugin. Run `/mcp` to check the connection, then ask it to list your connected accounts.

To update: `gemini extensions update posterly`. The Gemini CLI gallery indexes public repositories tagged `gemini-cli-extension`; gallery availability requires its crawler to validate this release.

## skills.sh

This repo ships a public **posterly** agent skill for [skills.sh](https://skills.sh/awpthorp/posterly-agent/posterly). It is MCP-first guidance for scheduling and publishing across social platforms, not a second product surface.

The skill teaches when to use hosted MCP and the safe publish loop: `whoami`, list accounts, draft and validate, then schedule or publish with human confirmation on writes.

Install:

```bash
npx -y skills@1.7.1 add awpthorp/posterly-agent
```

To install only this skill:

```bash
npx -y skills@1.7.1 add awpthorp/posterly-agent --skill posterly
```

Or copy [SKILL.md](SKILL.md) (identical to [skills/posterly/SKILL.md](skills/posterly/SKILL.md)) into your agent's skills directory.

- MCP docs: [poster.ly/mcp](https://www.poster.ly/mcp)
- Hosted MCP URL: `https://www.poster.ly/api/mcp`

## Install for Cursor

This repo also ships a Cursor plugin at [`plugins/posterly/`](plugins/posterly/).

After marketplace listing, search **posterly** in Cursor Marketplace / Customize and install it.

Until then, symlink the plugin for local testing:

```bash
mkdir -p ~/.cursor/plugins/local
ln -s "$(pwd)/plugins/posterly" ~/.cursor/plugins/local/posterly
```

Reload Cursor, then set `POSTERLY_API_KEY` under **Plugins -> Configure**.

Validate the Cursor plugin layout from this repo root:

```bash
node scripts/validate-template.mjs
```

## OpenAI plugin

The ChatGPT and Codex directory package is maintained separately at
[`openai/posterly-openai/`](openai/posterly-openai/). It connects to the existing posterly hosted
MCP server through OAuth. See [OpenAI packaging and review](openai/README.md) for
the listing, review cases, and ZIP build instructions. Directory review and
publication are still pending.

## Rakazo plugin

A neutral hosted plugin for the Rakazo marketplace lives at [`rakazo/posterly/`](rakazo/posterly/). It uses the full profile at `https://www.poster.ly/api/mcp`.

## Setup

1. Create a posterly account at [poster.ly](https://www.poster.ly) and connect your social accounts.
2. Enable API access ([Dashboard -> Settings -> API Keys](https://www.poster.ly/dashboard/api)). Requires a paid plan with API access. Starter + API is available from $10/month.
3. Sign in through Claude’s MCP connection screen, or follow the [CLI authentication guide](https://www.poster.ly/docs/integrations/cli) for a standalone shell setup.

4. Smoke test:

```bash
npx -y @posterly/cli@0.2.0 doctor --pretty
npx -y @posterly/cli@0.2.0 accounts:list --pretty
```

Global install is optional:

```bash
npm i -g @posterly/cli@0.2.0
posterly doctor --pretty
```

## Example prompts

- "List my connected posterly accounts"
- "Schedule a LinkedIn post about our launch for tomorrow at 10am"
- "Upload this image and create an Instagram post for Friday 9am"
- "Which of my recent posts failed, and what is missing?"
- "How did my Instagram account perform over the last 14 days?"
- "Suggest a reply to this Google Business review, then wait for my approval before posting"

## Human in the loop

- CLI commands that delete, disconnect, or write public review replies refuse to run without `--confirm`.
- The skill tells agents to confirm before immediate publish, AI credit spend, or irreversible actions.
- Idempotency keys prevent duplicate posts on retries.

Agents draft and schedule; people sign off on anything that goes live.

## Links

- Agent overview: [poster.ly/agents](https://www.poster.ly/agents)
- MCP setup: [poster.ly/mcp](https://www.poster.ly/mcp)
- CLI: [poster.ly/cli](https://www.poster.ly/cli) ([@posterly/cli on npm](https://www.npmjs.com/package/@posterly/cli))
- API reference: [poster.ly/reference](https://www.poster.ly/reference)
- Docs: [poster.ly/docs](https://www.poster.ly/docs)
- Agent skill: [SKILL.md](SKILL.md) ([skills.sh listing](https://skills.sh/awpthorp/posterly-agent/posterly))
- Hosted MCP: `https://www.poster.ly/api/mcp`
- Directory submission checklist: [SUBMISSION.md](SUBMISSION.md)

## License

MIT
