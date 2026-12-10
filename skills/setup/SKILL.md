---
name: setup
description: Help users sign in to posterly and connect a social account through Claude.
disable-model-invocation: true
---

# Set up posterly

1. If the posterly tools are available, call `whoami` to check the connection. When it succeeds, confirm which workspace the user wants to use.
2. If the tools are missing or the connection needs attention, have the user open the posterly connection in Claude and choose Authenticate. In Claude Code, open the MCP menu with `/mcp` and select posterly.
3. Sign-in happens on posterly in the user’s browser. New users can [create a posterly account](https://www.poster.ly/agents/signup) there. A posterly plan with API access is required. Keep credentials and payment information out of the conversation.
4. After sign-in, call `whoami` and `list_accounts` to verify the connection. If the user wants to connect a social account, ask which platform they want, then use `create_connect_session` to provide the browser handoff.
5. To help the user schedule a first post, draft it, use `validate_post`, and show them the account, caption, media and scheduled time. Wait for their explicit approval before sending the scheduling request.

If sign-in fails, use [posterly’s Claude setup guide](https://www.poster.ly/claude) or contact [posterly support](mailto:alex@poster.ly).

## Claude directory scope

The plugin supports social publishing, existing-media uploads, text captions, analytics and social inboxes. AI image, video and audio generation and billing changes are unavailable through the plugin.
