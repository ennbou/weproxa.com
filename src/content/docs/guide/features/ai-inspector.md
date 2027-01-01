---
title: AI Inspector
description: Read captured OpenAI, Anthropic, Gemini, Amazon Bedrock, and MCP HTTP calls in WePROXA — with turn-by-turn diffs, list prices, and Codex WebSocket turns.
---

The AI Inspector reads a captured model API call and shows it as the model saw it. You see the instructions, the conversation, the tools the model was offered, the tool calls it made, its answer, and the tokens it used. You don't have to read the JSON body.

It works for calls your own app makes, for coding agents, and for any other client that sends traffic through WePROXA.

## Supported Formats

WePROXA reads five model API formats plus MCP over HTTP:

| Format | Path ends in | The body must also have |
|---|---|---|
| OpenAI Chat Completions | `/chat/completions` | a `messages` array |
| OpenAI Responses | `/responses` | an `input`, a `previous_response_id`, or a `prompt`, and no `messages` |
| Anthropic Messages | `/messages` | a `messages` array, and `max_tokens` or `anthropic_version` |
| Anthropic Messages (cloud) | `:rawPredict` / `:streamRawPredict` (Vertex AI), or `/model/{modelId}/invoke` / `invoke-with-response-stream` (Amazon Bedrock) | a `messages` array and `anthropic_version` |
| Gemini `generateContent` | `/models/{model}:generateContent` or `:streamGenerateContent` (Gemini API and Vertex AI) | a `contents` array |
| Amazon Bedrock Converse | `/model/{modelId}/converse` or `/converse-stream` | a `messages` array |
| MCP (over HTTP) | Any path | JSON-RPC 2.0 messages naming an MCP method, or carrying MCP transport headers (`Mcp-Session-Id`, `MCP-Protocol-Version`, or `Accept` with both JSON and SSE) |

The request must be a `POST`. WePROXA checks both the path and the body (or, for MCP, the JSON-RPC 2.0 payload and transport headers), so an ordinary `POST /api/messages` or non-Claude cloud request (such as Mistral on Vertex AI) is not misread.

Gemini streams arrive either as server-sent events or as a growing JSON array — WePROXA reads complete elements even when the connection drops mid-stream. Amazon Bedrock streams use Amazon's binary event stream (`application/vnd.amazon.eventstream`), which WePROXA verifies with CRC checks and renders as server-sent events in the **Raw** tab. Percent-encoded Bedrock model IDs and inference-profile ARNs are decoded automatically.

The host does not matter. A call through a company gateway, a proxy in front of a provider, Azure OpenAI, Vertex AI, Amazon Bedrock, or a local server such as Ollama, vLLM, or LM Studio reads the same as a direct call. The format says how the request was written, not who answered it. That is why the AI Inspector always shows the host the call went to next to the format name.

For HTTPS calls, turn on [SSL interception](/guide/guides/ssl-interception/) for the host or for the client app first. WePROXA cannot read a call it does not decrypt.

## Open a Model Call

1. Select a model call in the request list. A sparkle icon marks model calls (see [Find Model Calls](#find-model-calls)).
2. Click the **AI** tab in the request pane or the response pane of the details panel.

The **AI** tab appears only for requests WePROXA reads as a model call. It also works for [Saved Requests](/guide/features/inspect-requests/#source-view) and requests in a [Session](/guide/features/sessions/).

- The **AI** tab of the request pane shows what the model was asked: a summary line, **Instructions**, **Messages**, **Tools**, and **Parameters**. Click a section title to collapse it.
- The **AI** tab of the response pane shows what came back: the response state, **Output**, and **Token usage**.

The summary line shows the format, the host the call went to, the model the request asked for, and **Streaming** when the client asked for a streamed answer.

### The AI Inspector Window

To read a call in a larger window, click the sparkle button next to either **AI** tab (**Open in AI Inspector**). For model calls, the window has five tabs (four for standalone Saved Requests, which have no **Changes** tab):

- **Conversation** shows the whole exchange in reading order: instructions, messages, then the response. If you opened it from the response pane, it starts at the response.
- **Changes** compares this call (or WebSocket turn) against the previous turn to show only what is new. See [Changes Tab](#changes-tab).
- **Tools** lists every tool the request offered, with its description and input schema.
- **Details** shows token usage, list price (when available), the format, the endpoint, the model the request asked for, the model that answered, the response ID, the stop reason, and the other request parameters.
- **Raw** shows the request body and the response body as they were captured (with Amazon Bedrock binary event streams rendered as server-sent events).

For MCP HTTP requests, the window shows **Messages** (the paired JSON-RPC exchange) and **Raw**.

There is one AI Inspector window. Opening another call shows that call in the same window. Click **Refresh** in the window's title bar to read the call again. If you open a live call that is still waiting for its response, the window updates when the response arrives.

## Changes Tab

Agents resend the entire conversation on every turn, making it hard to spot what changed since the previous call. Open the **Changes** tab in the AI Inspector window to see only what this call or WebSocket turn sends that the previous turn did not:

- **Messages** — unchanged runs fold into a count (`N messages unchanged`), highlighting only added or removed messages. When a turn uses `previous_response_id` to continue a server-side response, WePROXA notes the response ID and shows the new input as added.
- **Instructions and tools** — inline diffs show changes to system instructions and added, removed, or edited tool definitions.
- **Parameters and model** — a before/after table highlights changed request parameters and model switches.
- **Prompt size** — summarizes the token delta across the two turns (`Prompt: before → after tokens`).

WePROXA picks the previous turn automatically:

- For a **WebSocket turn**, it follows `previous_response_id` or the latest earlier non-warm-up turn on the same stream lane.
- For an **HTTP call**, it follows `previous_response_id`, or finds the earlier call of the same format whose messages share the longest matching prefix — skipping unrelated subagent or title calls made in between.

Use the **Compared with** selector at the top of the tab to compare against any of the 50 newest earlier calls instead. **Changes** works for live traffic, [Sessions](/guide/features/sessions/), and WebSocket turns. Standalone Saved Requests have no earlier turns to compare against.

## MCP Requests over HTTP

WePROXA also reads Model Context Protocol (MCP) JSON-RPC 2.0 requests sent over HTTP (Streamable HTTP and HTTP+SSE), on any host or path. In the details panel, the request **AI** tab shows what the client **Sent** and the response **AI** tab shows what the server **Received** / answered; in the AI Inspector window, **Messages** pairs each answer with its request by JSON-RPC id.

Structured views are shown for common MCP operations:

- **`initialize`** — client and server info, capabilities, negotiated protocol version, and `Mcp-Session-Id`.
- **`tools/call`** — formatted tool arguments and result parts (text, media, resources, structured content). A tool result with `isError: true` is marked **Tool failed** (treated as a tool result rather than a JSON-RPC protocol error, per the MCP spec).
- **`tools/list`, `prompts/list`, `resources/list`, `resources/templates/list`** — browsable lists with a note when `nextCursor` indicates another page.
- **`prompts/get` and `resources/read`** — prompt messages and resource contents (binary blobs show type and size rather than raw bytes).
- **JSON-RPC errors** — error code, message, and structured data. Any other JSON-RPC method is displayed as formatted JSON.

MCP requests appear in the **AI** column, the **AI Calls** Explorer group, and the **AI API** / **AI Model or MCP Call** filters. Where a model call carries its model name, an MCP request carries what it calls — for example `tools/call search` or `resources/read file:///notes.md`.

## What Each Message Shows

Each message shows its role: **System**, **Developer**, **User**, **Assistant**, or **Tool**. Inside a message you may see:

- **Text**. Long text is cut short. Click **Show more** to read all of it, and **Copy** to copy it.
- **Reasoning**, when the provider sends it. If the provider hid the reasoning, WePROXA says so.
- **Refusal**, when the model refused to answer.
- **Tool calls**, with the tool name and the arguments as formatted JSON. A tool the provider runs itself, such as web search, is marked **Run by the provider**.
- **Tool results**, named after the call they answer, such as **Result of get_weather**. A result the client reported as an error is marked **Error**.
- **Images, audio, files, and documents**, described by type. WePROXA does not show their contents.

JSON such as a tool's input schema or a call's arguments keeps the key order the client wrote.

## Response States

The response pane and the window show how the response ended:

| State | Meaning |
|---|---|
| **Complete** | The response finished normally. |
| **Accepted** | An MCP `202 Accepted` response — either a notification/response that expects no reply, or an HTTP+SSE request whose answer arrives on the separate GET event stream. |
| **Incomplete** | A streamed response stopped before its end event (`[DONE]`, `response.completed`, `message_stop`, a Gemini `finishReason`, or Bedrock `messageStop`), or an MCP batch/stream ended before every request was answered. WePROXA still shows the output and tool arguments that arrived. Arguments that are not complete JSON are flagged. |
| **Streaming** | The response is still arriving. You see the output so far. |
| **Waiting for the response** | No response yet. A streamed HTTP response shows when its stream ends. |
| **Error** | The provider answered with an error, or the server answered with an HTTP error status. |
| **No response** | The request ended before a response arrived. |
| **Not captured** | The response body was too large for WePROXA to keep. |
| **Unrecognized** | The response is not in the request's format. Open the **Body** tab to see what came back. |

**Stop reason** says why the model stopped: **Finished**, **Stopped for a tool call**, **Token limit reached**, **Content filter**, **Stop sequence**, **Refused**, or **Paused**.

## Token Usage and List Price

**Token usage** shows the counts the provider reported:

- **Input**, **Output**, and **Total** always show. A count the provider did not report reads **Unavailable**, never `0`.
- **Cache read**, **Cache write**, and **Reasoning** show for formats that report them.
- OpenAI and Gemini count cached tokens inside the input (**Included in input**). Anthropic and Amazon Bedrock Converse count them apart from the input (**Counted apart from input**). WePROXA labels this so you can compare formats directly.
- OpenAI counts reasoning tokens inside the output (**Included in output**), while Gemini reports `thoughtsTokenCount` separately (**Counted apart from output**).
- Anthropic does not report a total. WePROXA adds the counts up and marks the total as **Sum of the reported counts**.

### List Price

When WePROXA's remote price list covers the exact **host**, **format**, and **answering model** of a call, the usage section shows a **List price** tile in US dollars (with the date the prices were checked and a per-token-kind breakdown on hover), and the AI Inspector window header shows `≈ $…` beside the token counts.

WePROXA only prices calls it can be sure of — vendor prices never apply to gateways, local servers, or cloud hosts not explicitly listed, and standard-tier token pricing only is used. When a call cannot be priced, the tile shows **Unavailable** with the reason (for example, the call has not finished or failed, a Map Local or Map Remote rule answered it instead of the host, token counts are missing, a non-standard service tier or special pricing parameter was used, or a token kind such as audio or unsplit cache writes has no list price). If no current price list is available, the tile is omitted.

## Codex and WebSocket Turns

OpenAI Responses also has a WebSocket mode, which Codex uses. One socket carries many model calls, one per turn. The client starts each turn with a `response.create` message, and the server answers with the same events a streamed HTTP response sends.

When you select such a socket, the **AI** tab shows one turn at a time:

- **Turn N of M** names the turn you see. Use the arrows to step through the turns.
- When you are on the latest turn, a new turn shows as soon as the client starts it. Click **Latest turn** to go back to the newest one.
- **Stream N** shows when a client runs several streams on one socket.
- **Warm-up** marks a turn where the client only asked the server to prepare. It has no output.
- **Socket open** or **Socket closed** shows whether the connection is still live.

While the socket is open, a turn without its end event reads **Streaming**, and the view updates as messages arrive. Once the socket closes, or the client moves on to the next turn, an unfinished turn reads **Incomplete**.

In the window, the **Raw** tab of a socket turn shows the request message and the response events of that turn.

WePROXA keeps the text messages of such a socket whole, up to 16 MiB each, next to the usual [frame previews](/guide/features/websocket-inspection/). Older messages are dropped when a socket's log fills up. If a turn's request or one of its messages was dropped, WePROXA says so and shows what it still has. Socket turns are read from the live log only. They are not stored in Saved Requests or Sessions.

### Capture Codex

Codex sends its traffic through a proxy only when you tell it to:

1. Start Codex with `HTTPS_PROXY` and `HTTP_PROXY` set to WePROXA's address. With the default port, that is `http://127.0.0.1:4545`.
2. For the Codex extension in VS Code, start VS Code from a terminal that exports both variables.
3. If an interactive `codex` session talks to a Codex app-server that is already running, restart that app-server too. It keeps the environment it started with.
4. Turn on SSL interception for the host Codex connects to, or for the app named `codex`.

Codex trusts the macOS Keychain, so once WePROXA's certificate is [trusted](/guide/guides/certificate-trust/) on your Mac, Codex needs no extra certificate setting.

## Find Model Calls

WePROXA marks every model API call and MCP HTTP request it captures, so you can find them without opening each request:

- **AI column.** The request list has an **AI** column, hidden by default. It shows each call's model (or MCP call such as `tools/call search`) and format. Turn it on from the column visibility picker. See [Request List](/guide/features/inspect-requests/#request-list).
- **Sparkle icon.** While the **AI** column is hidden, a sparkle icon in the **URL** cell (or the **Path** cell when **URL** is hidden) marks each model or MCP call. Hover over it to see the model or MCP call, the format, and the host.
- **AI Calls in Explorer.** The **AI Calls** group lists calls by format, then by model or MCP call. See [Source View](/guide/features/inspect-requests/#source-view).
- **Filters.** The **AI API** and **AI Model or MCP Call** fields of the query builder find model and MCP calls. See [Advanced Filtering](/guide/features/advanced-filtering/#enum-fields).
- **Sessions.** Select an item in **AI Calls**, right-click the request list, and choose **Record Session with This View...** to record matching calls. See [Sessions](/guide/features/sessions/#start-from-an-app-host-or-filtered-view).
- **MCP.** Captured requests report `aiCall` (redacted when MCP privacy protection is on), and `weproxa_requests_list` filters by `aiFormat` and `aiModel`. See [MCP Integration](/guide/guides/mcp-integration/#weproxa_requests_list).

WePROXA reads the model name from the request body, or from the path for Azure OpenAI, Gemini, Vertex AI, and Amazon Bedrock (percent-decoded for Bedrock model IDs and inference-profile ARNs). A WebSocket shows the model of its latest turn.

WePROXA tags a live call in the background, so a call captured a moment ago may take a moment to get its mark.

## Related Docs

- [Inspect Requests](/guide/features/inspect-requests/)
- [WebSocket Inspection](/guide/features/websocket-inspection/)
- [SSL Interception](/guide/guides/ssl-interception/)
- [Advanced Filtering](/guide/features/advanced-filtering/)
