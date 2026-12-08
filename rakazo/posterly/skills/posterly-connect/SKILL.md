---
name: posterly-connect
description: >-
  Connect posterly with browser OAuth, or with a pst_live_ API key from the
  dashboard. Use when the server is not signed in, whoami fails, or API and
  MCP access is missing.
---

# Connect posterly

Use this skill when posterly is not connected yet, or when `whoami` fails. The
installed server is the hosted endpoint `https://www.poster.ly/api/mcp` (the
full profile, with no profile or toolsets query). Live tool schemas take
priority over this skill.

Do not ask for a posterly password, a social password, a card number, or a
client secret in chat. Do not invent a key, and do not print a key the user
pastes.

## Check the current connection

Call `whoami` once.

- If it succeeds, keep that connection. Do not start a second sign-in and do
  not ask for an API key.
- If `onboarding.completed` is false, finish onboarding in this chat before
  scheduling. Ask what to call the user and their IANA timezone, unless the
  returned instruction asks only for the timezone. Save that with
  `complete_onboarding`. Do not send the user to `/onboarding-v2`. Once
  onboarding is complete, do not ask again. Then offer
  `create_connect_session` for the first network.
- If the call is rejected because API access is missing, explain the add-on
  below and send the user to https://www.poster.ly/dashboard/api. Do not
  pretend the call worked.

## Sign in

OAuth is the preferred path. The server advertises protected-resource
metadata, dynamic client registration, and PKCE S256 (`S256` only). Ask the
user to choose Sign in on the installed posterly server and approve access in
the browser. The host discovers OAuth from the server. Nothing in this plugin
declares an OAuth client. If registration is unavailable, the user can add a
client id they already registered under Manage MCP servers, Advanced. Do not
ask them to paste a client secret here.

A bearer key is the alternative. The user creates a key at
https://www.poster.ly/dashboard/api. It starts with `pst_live_`. They add it
as the access token on the installed server: Integrations, Manage MCP
servers, edit posterly, Advanced, Access token. Do not put the key in the
plugin files, the endpoint URL, or a header placeholder. If a key appears in
chat, tell the user to store it in that access token field and remove it from
the conversation. Do not repeat the key.

## API and MCP add-on

API and MCP calls need a paid plan plus the API and MCP add-on. The add-on is
$3 a month on Starter, $4 on Pro, $5 on Power, or $29 on Agency. Bought with a
yearly plan, or added to a yearly trial, it is $29, $38, $48, or $278 a year
for those same plans. Added later to a plan that is already paid, it is the
monthly price. It is not available on weekly plans.

A new account can include the add-on in the 7-day free trial on a monthly or
yearly plan. A card is required to start the trial, and the add-on is billed
with the plan after the trial. During the trial the limits are 20 write and
100 read requests an hour, and 25 posts created through the API and MCP.
Enable the add-on at https://www.poster.ly/dashboard/api. New accounts can
sign up at https://www.poster.ly/signup.

## Connect a social account

After `whoami` works, call `list_accounts`.

If the user wants a network that is not connected yet, ask which one. For an
OAuth network, call `create_connect_session` or `list_platforms` with
`view: "connect_link"`, send the returned connect URL, and poll `list_accounts`
with `view: "connect_session"` and the session id. Narrate progress in plain
language.

Credential networks are Telegram, Bluesky, Discord, WordPress, Dev.to,
Hashnode, and Lemmy. Call `list_platforms` with `view: "connect_link"` first
and use only the `credential_fields` it returns with `connect_account`. Prefer
an app password, bot token, webhook URL, or API token over a primary password.
Warn the user that a credential they type passes through this conversation.

Publishing destinations are the 18 platforms Instagram, Facebook, TikTok, X,
LinkedIn, YouTube, Pinterest, Threads, Google Business, Telegram, Bluesky,
Discord, Slack, Mastodon, Dev.to, Hashnode, WordPress, and Lemmy. Do not offer
any other network as a place to publish.

When an account is connected, use the `posterly-publish` skill for the first
post. Show the validated preview and wait for approval before `create_post`.
