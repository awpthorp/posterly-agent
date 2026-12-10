# posterly for Claude

![posterly](.claude-plugin/icon.png)

Use Claude to draft, validate and schedule posts, upload existing media, respond to social inboxes, and read analytics across 18 social platforms.

## Connect

Install the posterly plugin and select its posterly MCP connection. To install directly from the posterly marketplace in Claude Code:

```
/plugin install posterly --marketplace awpthorp/posterly-agent
```
 In Claude Code, open the MCP menu with `/mcp` and select **Authenticate**. Sign in on posterly in your browser, then run `/posterly:setup` to check your connection. A posterly plan with API access is required.

The plugin connects to [posterly’s Claude MCP endpoint](https://www.poster.ly/api/mcp?profile=claude) over HTTPS. It sends your tool requests and OAuth authorization to posterly. Claude stores the connection tokens. posterly uses the tools you request to read or update your selected workspace and its connected social accounts. The plugin ships no local runtime or third-party dependencies.

## Example prompts

- List the social accounts connected to my posterly workspace.
- Draft a LinkedIn post and validate it for Thursday at 10 a.m. Show me the preview before scheduling.
- Summarize the last 14 days of Instagram performance for my brand.

Review the target account, content and timing before approving a post. You can also review drafts, publishing status and results in your posterly dashboard. AI media generation and billing changes are outside the Claude plugin’s tool catalog.

## Help and privacy

- [Claude setup and troubleshooting](https://www.poster.ly/claude)
- [MCP documentation](https://www.poster.ly/docs/integrations/mcp)
- [Privacy policy](https://www.poster.ly/privacy)
- [Support](mailto:alex@poster.ly)

This branch contains only the Claude plugin package. The [default branch](https://github.com/awpthorp/posterly-agent/tree/main) contains the shared sources and other distributions.
