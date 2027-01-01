---
title: WePROXA 3.14.0 Release Notes
description: WePROXA 3.14.0 adds the AI Inspector for model API calls, including Codex WebSocket turns, and marks those calls in the request list, Explorer, and filters.
date: 2026-12-14
authors:
  - weproxa
tags:
  - release
  - changelog
excerpt: WePROXA 3.14.0 adds the AI Inspector for model API calls, including Codex WebSocket turns, and marks those calls in the request list, Explorer, and filters.
highlight: "New AI Inspector: read OpenAI and Anthropic API calls as a conversation, including Codex."
---

WePROXA **3.14.0** reads the model API calls your apps and agents make. Open one and you see its instructions, conversation, tools, and token usage in one view, without reading the raw JSON.

## New Features

- **AI Inspector** - open an OpenAI Chat Completions, OpenAI Responses, or Anthropic Messages call in the new **AI** tab of the details panel, or in its own window, to read its model, instructions, messages, tools, tool calls and results, output, and token usage.
- **Any host** - WePROXA reads a call by its path and body, not its host, so a call through a company gateway or to a local server such as Ollama, vLLM, or LM Studio reads the same as a call to the provider.
- **Streamed responses** - WePROXA puts a streamed answer back together. A stream that stopped early is marked **Incomplete** and still shows the text and tool arguments that arrived.
- **Codex WebSocket turns** - a WebSocket in OpenAI Responses' WebSocket mode, which Codex uses, shows each turn as its own model call, and the view updates while the socket is open.
- **AI column** - a new **AI** column in the request list (hidden by default) shows each call's format and model. While it is hidden, a small icon in the URL cell marks each model call.
- **AI Calls in Explorer** - a new **AI Calls** group lists model calls by format, then by model.
- **Filter model calls** - new **AI API** and **AI Model** filter fields find model calls in the query builder and in saved filters. MCP traffic queries can use them too, and a session can record an AI Calls selection.

## Fixes & Improvements

- **New Pro licenses** - WePROXA Pro is now sold through Freemius. New keys activate in **Settings → License** as before, and keys you bought earlier keep working.
- **Renewed licenses** - a license that expired and was then renewed unlocks Pro again at the next launch, with no need to enter the key again.
- **Entering your key again** - activating the key this computer already uses now checks it instead of using up another device activation.
- **Activation links** - `weproxa://activate/` links now work with keys that contain characters such as `%`, `^`, or `+`.

---

Thanks to everyone who reported issues and shared feedback!
