---
name: posterly
description: >-
  Use posterly MCP to schedule and publish social posts across connected
  platforms (Instagram, TikTok, LinkedIn, YouTube, X, Facebook, Threads,
  Pinterest, Google Business Profile, and others). Use when the user wants
  to list accounts, draft or validate a post, schedule or publish, or
  manage social publishing through hosted MCP rather than a dashboard.
metadata:
  openclaw:
    requires:
      env:
        - POSTERLY_API_KEY
    primaryEnv: POSTERLY_API_KEY
  clawdbot:
    emoji: "📣"
    requires:
      bins: []
      env:
        - POSTERLY_API_KEY
        - POSTERLY_URL
---

# posterly

Agent skill for the posterly hosted MCP. Prefer MCP tools over inventing REST or CLI calls. Live tool schemas are the source of truth.

Use this skill when the user wants to schedule or publish social posts, list connected accounts, or validate a draft before it goes live.

## When to use hosted MCP

Use hosted MCP when the runtime can call MCP tools (Claude Code plugin, Cursor, or any MCP client).

- Docs: https://www.poster.ly/mcp
- Endpoint: `POST https://www.poster.ly/api/mcp`
- `GET https://www.poster.ly/api/mcp` returns server info without auth

Do not invent a second product surface, a dashboard UI, or a live Claude Connectors listing. If MCP tools are missing, point the user at the MCP docs rather than pasting a long REST map.

The posterly plugin for Claude configures its [restricted MCP endpoint](https://www.poster.ly/api/mcp?profile=claude) in `.mcp.json`. Sign in to posterly through Claude’s connection controls. Claude Code users can open `/mcp` to authenticate. Standalone clients that support stdio, including Cursor, Gemini CLI, Cline, and the Grok plugin, use the pinned `posterly-mcp-server@0.71.9` package.

## Auth

API and MCP access need a paid posterly plan with API access. Starter + API is available from $10/month; check current pricing on the signup page.

- Claude plugin: sign in to posterly in the browser when Claude prompts you.
- Standalone clients that use API keys: follow the secure setup in the [MCP docs](https://www.poster.ly/docs/integrations/mcp).

If the key is missing, send the user to https://www.poster.ly/mcp or https://www.poster.ly/agents/signup. Do not collect card numbers, posterly passwords, or social passwords. Do not invent a signup flow.

Never start signup if `whoami` already works. Never ask the user to paste a key they already have.

## Safe publish loop

Follow this loop for almost every publishing task. Confirm with the human before any write.

1. **whoami**
   Confirm the key, workspace, and scopes. Call this at the start of a session.

2. **List accounts**
   Call `list_accounts`. If the user named a brand or client, resolve it with brand tools first, then use the social account IDs.

3. **Draft and validate**
   Draft caption, media, account, and `scheduled_at`. Call `validate_post` with the complete payload. Fix errors before you ask for a live create.

4. **Schedule or publish with confirmation**
   Show account, platform, caption, schedule (or publish now), media, and workspace. Wait for an explicit yes. Then call `create_post` with the same payload and `confirm: true`.

Omitting `scheduled_at` publishes immediately. Never infer consent from an earlier standing instruction.

## Writes that need a human yes

Confirm the exact target before:

- Immediate publish (no `scheduled_at`)
- `create_post` / `create_posts_batch`
- Delete post, post group, comment, or disconnect
- Review replies, DMs, hide or unhide comments
- Spending AI credits
- Billing or API-key changes

Do not pass `confirm: true` until the user has approved that action.

## Useful read tools

Prefer MCP names. Do not dump raw JSON unless the user is debugging.

- `whoami`, `list_accounts`, `list_brands`, `list_platforms` (pass `view` `schema` for one account's settings)
- `validate_post`, `list_posts`, `get_post` (pass `view` `missing` for an incomplete or failed post)
- `find_available_slot`, `list_media`, `list_activity`
- `list_analytics` when the user asks how content performed. `view` is required: `accounts` for a period summary, `posts` for per-post metrics, or `insights` for feedback on a post. `accounts` and `posts` need `account_id`.

`get_post` and `list_posts` show when each post was created and who created it (`created_by`: `user_id`, `name`, `source`).

## Media

Chat paperclips do not reach hosted MCP. Use the upload path the runtime can actually run:

- Small files: `upload_media`.
- A laptop file in a client that cannot send bytes (ChatGPT web, Claude.ai, Gemini web): `create_media_drop`, then send the user the drop URL. One link takes up to 20 files (`max_files` is 1 to 20, default 10). Afterwards call `list_media` with the drop session ID to read each `public_url`.
- Larger files, or several files at once, when the runtime can HTTP PUT: `create_signed_upload`. Pass one file (`filename`, `content_type`, `size`) or `files` with up to 20 `{filename, content_type, size}` items in one call. Do not mix the two forms. Each file gets its own slot (`upload_url`, `public_url`, `headers`) or its own error, so check every slot and retry only the files that failed. PUT the raw bytes to `upload_url` with the returned headers. Slots expire after 15 minutes.

Accepted types are an explicit allowlist: JPEG, PNG, GIF, WebP, MP4, MOV, WebM, and PDF (up to 50MB). HEIC is not accepted, so ask the user to export it as JPG or PNG. A PDF is only for LinkedIn document posts: set `post_type` to `document`, `media_url` to the PDF `public_url`, and `settings.document_title` (required).

Fresh uploads are checked when a post is created, updated, or created in a batch. A video that cannot be repaired automatically, such as one with a low frame rate, comes back as a warning rather than a block, so show any `warnings` to the user before they confirm.

## After create

Tell the user the post was created, share any dashboard link the tool returned, and offer the next natural step. Inspect failed posts before retrying. Do not republish reconnect, re-upload, or edit-and-retry failures until the user has done that work.

## Fallback

If you are using the posterly plugin for Claude, reconnect its MCP server in Claude. For other installations, if MCP is unavailable and the user has a shell, `npx -y @posterly/cli@0.2.3` uses the same key. Prefer MCP when tools are present. For several files at once, `npx -y @posterly/cli@0.2.3 media:signed-upload a.jpg b.jpg` (or `--files '<json>'`) mints a slot per file; multiple files need CLI 0.2.0 or later.

## Links

- MCP: https://www.poster.ly/mcp
- Hosted MCP: https://www.poster.ly/api/mcp
- Agents signup: https://www.poster.ly/agents/signup

## Claude directory scope

The posterly plugin for Claude connects to the Claude directory profile over HTTPS using OAuth. In this profile, AI image, video, and audio generation, billing mutations, and legacy tool aliases are unavailable. Do not switch profiles or use CLI or REST fallbacks for excluded operations. Use canonical live tool schemas and their view or action selectors. Other clients retain the standard catalog.
