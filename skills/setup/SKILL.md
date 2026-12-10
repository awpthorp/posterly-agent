---
name: setup
description: >-
  First-time posterly connect. Probe for an existing key, then onboard with
  agent signup, CLI login, or human pages. Never collect cards or passwords.
disable-model-invocation: true
---

# posterly setup

Use this skill when the user runs `/posterly:setup` or asks to connect posterly for the first time.

## When installed as the posterly plugin for Claude

If `whoami` fails or the tools are missing, open the posterly connection in Claude and sign in to posterly. In Claude Code, open `/mcp`, select the plugin’s posterly server, and authenticate. New users can [create an account](https://www.poster.ly/agents/signup) in their browser and then return to Claude. Keep credentials out of the conversation. Once connected, continue at **After auth**.

## First run in other installations

Probe once. If MCP `whoami` or `npx -y @posterly/cli@0.2.0 doctor --pretty` succeeds, skip onboarding. Never start signup. Never ask the user to paste a key they already have. Prefer MCP tools for day-to-day work after the probe succeeds.

If the probe fails, posterly is a social scheduler. API and MCP access need a paid plan with API access. Starter + API is available from $10/month; check current pricing on the signup page. Never collect card numbers, posterly passwords, or social passwords. Payment and password setup stay in the user's browser.

Signup APIs never return a `pst_live_` key. Do not dump raw JSON. Narrate progress in plain language.

### Path 1: agent signup (preferred when public MCP signup tools exist)

1. Call `get_agent_signup_info`.
2. Ask the user for their email, then call `start_signup` with the Starter plan and `api_addon=true`.
3. Send them `checkout_redirect_url` so they can pay in the browser.
4. Poll `get_signup_session` and tell them what is happening (checkout pending, payment confirmed, password required, agent access required).
5. When status is `agent_access_required`, ask them to follow the dashboard setup instructions and configure credentials securely in their own client.

### Path 2: CLI login (shell, existing or new account)

```bash
npx -y @posterly/cli@0.2.0 auth:login
npx -y @posterly/cli@0.2.0 doctor --pretty
```

### Path 3: human pages

- New users: https://www.poster.ly/agents/signup
- Existing users: https://www.poster.ly/dashboard/api
- Store the key in the client’s credential settings.

### After auth

1. Call `whoami`.
2. Ask which social account to connect first.
3. Use `create_connect_session`, send the connect URL, and poll until connected. For CLI-only installations, use `connect:link`.
4. Help schedule the first post.

If doctor or whoami failed, stay on this script. Do not invent a second setup.

## Human in the loop

Confirm with the user before:

- Publishing immediately (publish now)
- Deleting posts or post groups
- Disconnecting accounts
- Posting or deleting Google Business review replies
- Spending AI credits (image/video generation)
- Any CLI command that requires `--confirm`

## Smoke checklist

- [ ] Probe succeeded (`whoami` or `doctor --pretty`)
- [ ] At least one social account is connected, or the user has a connect URL
- [ ] User understands human-in-the-loop rules

## Links

- Agents: https://www.poster.ly/agents
- Agent signup: https://www.poster.ly/agents/signup
- MCP: https://www.poster.ly/mcp
- CLI: https://www.poster.ly/cli
- Docs: https://www.poster.ly/docs

## Claude directory scope

The posterly plugin for Claude connects to the Claude directory profile over HTTPS using OAuth. In this profile, AI image, video, and audio generation, billing mutations, and legacy tool aliases are unavailable. Do not switch profiles or use CLI or REST fallbacks for excluded operations. Use canonical live tool schemas and their view or action selectors. Other clients retain the standard catalog.
