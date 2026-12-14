---
title: AI Inspector
description: Read captured OpenAI and Anthropic model API calls in WePROXA, including the WebSocket turns Codex sends, without reading raw JSON.
---

The AI Inspector reads a captured model API call and shows it as the model saw it. You see the instructions, the conversation, the tools the model was offered, the tool calls it made, its answer, and the tokens it used. You don't have to read the JSON body.

It works for calls your own app makes, for coding agents, and for any other client that sends traffic through WePROXA.

## Supported Formats

WePROXA reads three API formats:

| Format | Path ends in | The body must also have |
|---|---|---|
| OpenAI Chat Completions | `/chat/completions` | a `messages` array |
| OpenAI Responses | `/responses` | an `input`, a `previous_response_id`, or a `prompt`, and no `messages` |
| Anthropic Messages | `/messages`, or `:rawPredict` / `:streamRawPredict` (Claude on Vertex AI) | a `messages` array, and `max_tokens` or `anthropic_version` |

The request must be a `POST`. WePROXA checks both the path and the body, so an ordinary `POST /api/messages` from a chat app is not read as a model call.

The host does not matter. A call through a company gateway, a proxy in front of a provider, Azure OpenAI, or a local server such as Ollama, vLLM, or LM Studio reads the same as a call to OpenAI or Anthropic. The format says how the request was written, not who answered it. That is why the AI Inspector always shows the host the call went to next to the format name.

For HTTPS calls, turn on [SSL interception](/guide/guides/ssl-interception/) for the host or for the client app first. WePROXA cannot read a call it does not decrypt.

## Open a Model Call

1. Select a model call in the request list. A sparkle icon marks model calls (see [Find Model Calls](#find-model-calls)).
2. Click the **AI** tab in the request pane or the response pane of the details panel.

The **AI** tab appears only for requests WePROXA reads as a model call. It also works for [Saved Requests](/guide/features/inspect-requests/#source-view) and requests in a [Session](/guide/features/sessions/).

- The **AI** tab of the request pane shows what the model was asked: a summary line, **Instructions**, **Messages**, **Tools**, and **Parameters**. Click a section title to collapse it.
- The **AI** tab of the response pane shows what came back: the response state, **Output**, and **Token usage**.

The summary line shows the format, the host the call went to, the model the request asked for, and **Streaming** when the client asked for a streamed answer.

### The AI Inspector Window

To read a call in a larger window, click the sparkle button next to either **AI** tab (**Open in AI Inspector**). The window has four tabs:

- **Conversation** shows the whole exchange in reading order: instructions, messages, then the response. If you opened it from the response pane, it starts at the response.
- **Tools** lists every tool the request offered, with its description and input schema.
- **Details** shows token usage, the format, the endpoint, the model the request asked for, the model that answered, the response ID, the stop reason, and the other request parameters.
- **Raw** shows the request body and the response body as they were captured.

There is one AI Inspector window. Opening another call shows that call in the same window. Click **Refresh** in the window's title bar to read the call again. If you open a live call that is still waiting for its response, the window updates when the response arrives.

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
| **Incomplete** | A streamed response stopped before its end event (`[DONE]`, `response.completed`, or `message_stop`). WePROXA still shows the text and tool arguments that arrived. Arguments that are not complete JSON are flagged. |
| **Streaming** | The response is still arriving. You see the output so far. |
| **Waiting for the response** | No response yet. A streamed HTTP response shows when its stream ends. |
| **Error** | The provider answered with an error, or the server answered with an HTTP error status. |
| **No response** | The request ended before a response arrived. |
| **Not captured** | The response body was too large for WePROXA to keep. |
| **Unrecognized** | The response is not in the request's format. Open the **Body** tab to see what came back. |

**Stop reason** says why the model stopped: **Finished**, **Stopped for a tool call**, **Token limit reached**, **Content filter**, **Stop sequence**, **Refused**, or **Paused**.

## Token Usage

**Token usage** shows the counts the provider reported:

- **Input**, **Output**, and **Total** always show. A count the provider did not report reads **Unavailable**, never `0`.
- **Cache read**, **Cache write**, and **Reasoning** show for formats that report them.
- OpenAI counts cached tokens inside the input. Anthropic counts them apart from the input. WePROXA labels this as **Included in input** or **Counted apart from input**, so you can compare the two.
- Anthropic does not report a total. WePROXA adds the counts up and marks the total as **Sum of the reported counts**.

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

WePROXA marks every model call it captures, so you can find them without opening each request:

- **AI column.** The request list has an **AI** column, hidden by default. It shows each call's model and format. Turn it on from the column visibility picker. See [Request List](/guide/features/inspect-requests/#request-list).
- **Sparkle icon.** While the **AI** column is hidden, a sparkle icon in the **URL** cell (or the **Path** cell when **URL** is hidden) marks each model call. Hover over it to see the model, the format, and the host.
- **AI Calls in Explorer.** The **AI Calls** group lists calls by format, then by model. See [Source View](/guide/features/inspect-requests/#source-view).
- **Filters.** The **AI API** and **AI Model** fields of the query builder find model calls. See [Advanced Filtering](/guide/features/advanced-filtering/#enum-fields).
- **Sessions.** Select an item in **AI Calls**, right-click the request list, and choose **Record Session with This View...** to record matching calls. See [Sessions](/guide/features/sessions/#start-from-an-app-host-or-filtered-view).
- **MCP.** Captured requests report `aiCall`, and `weproxa_requests_list` filters by `aiFormat` and `aiModel`. See [MCP Integration](/guide/guides/mcp-integration/#weproxa_requests_list).

WePROXA reads the model name from the request body. For Azure OpenAI and Claude on Vertex AI, it reads the deployment or model name from the path instead. A socket shows the model of its latest turn.

WePROXA tags a live call in the background, so a call captured a moment ago may take a moment to get its mark.

## Related Docs

- [Inspect Requests](/guide/features/inspect-requests/)
- [WebSocket Inspection](/guide/features/websocket-inspection/)
- [SSL Interception](/guide/guides/ssl-interception/)
- [Advanced Filtering](/guide/features/advanced-filtering/)
