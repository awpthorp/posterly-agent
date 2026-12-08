# posterly for Rakazo

Neutral hosted plugin for the Rakazo marketplace. It connects to the full posterly profile at `https://www.poster.ly/api/mcp`.

## Authentication

Sign in with OAuth. The server advertises protected-resource metadata, dynamic client registration, and PKCE S256. Rakazo discovers that from the server when the user chooses Sign in. Passwords and consent stay in the browser.

Or add a bearer API key that starts with `pst_live_`. Create it at https://www.poster.ly/dashboard/api, then put it in the installed server's access token field (Integrations, Manage MCP servers, edit the server, Advanced). Do not commit the key or put it in these files.

API and MCP access needs the API and MCP add-on on a paid plan. Enable it from the same dashboard page.

## Skills

- `posterly-connect` signs the server in and connects a social account.
- `posterly-publish` drafts, validates, and schedules or publishes only after the user approves.
