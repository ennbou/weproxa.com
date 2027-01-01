---
title: WePROXA 3.15.0 Release Notes
description: WePROXA 3.15.0 adds Map Remote, Upstream Proxy, GraphQL operation matching, Gemini/Bedrock/MCP support and turn diffs in the AI Inspector, HAR import, No Caching, and new headless CLI workflows.
date: 2027-01-01
authors:
  - weproxa
tags:
  - release
  - changelog
excerpt: WePROXA 3.15.0 adds Map Remote, Upstream Proxy, GraphQL operation matching, Gemini/Bedrock/MCP support and turn diffs in the AI Inspector, HAR import, No Caching, and new headless CLI workflows.
highlight: "Map Remote, GraphQL matching, Upstream Proxy, expanded AI Inspector, and weproxa-cli run."
---

WePROXA **3.15.0** brings major additions across traffic rewriting, inspection, AI debugging, and CI automation. Redirect requests to local servers with Map Remote, route through corporate proxies, match GraphQL operations by name, inspect Gemini, Bedrock, and MCP calls with turn-by-turn diffs, and run tests directly inside `weproxa-cli`.

## New Features

- **Map Remote** - redirect matching requests to another origin (such as `http://localhost:3000`) while keeping their method, path, query, headers, and body, with loop prevention, MCP tools, Scenario/Workspace bundle support, and a **Sent to** target shown in request details.
- **Upstream Proxy** - forward WePROXA's outbound traffic through a corporate HTTP or SOCKS5 proxy from **Settings → Upstream Proxy**, with optional authentication, host and CIDR bypass rules, an on/off toggle that preserves settings, and a **Test connection** check with clear error messages.
- **GraphQL operations** - automatically identify GraphQL operations from GET persisted queries, JSON bodies and batches, or `application/graphql` requests, with a **GraphQL** column, an Explorer group by operation, `graphqlType` and `graphqlOperation` filters, and operation matching in Map Local, Breakpoints, and Block List (plus a **Match Operation** context menu action).
- **AI Inspector for Gemini, Amazon Bedrock, and MCP** - inspect Gemini (`generateContent` and `streamGenerateContent` on Gemini API and Vertex AI), Amazon Bedrock Converse, Claude via Bedrock invoke (including binary event streams), and MCP JSON-RPC requests over HTTP alongside OpenAI and Anthropic calls.
- **AI Inspector Changes tab & list pricing** - compare a model call or WebSocket turn against the previous turn in the new **Changes** tab to see added or dropped messages, instruction, tool, and parameter diffs, and token deltas, alongside standard-tier list prices when configured.
- **No Caching** - toggle **No Caching** in the toolbar to strip conditional cache headers and inject `no-cache` and `no-store` on GET and HEAD requests so clients always fetch fresh responses.
- **HAR file import** - import HAR 1.2 files as new traffic sessions from **File → Import HAR File** (⌘O / Ctrl+O), the Explorer Sessions header, drag-and-drop onto the window, or MCP (`weproxa_trafficSessions_importHar`).
- **Map Local response sequences** - configure ordered per-call mock responses with repeat counts, status codes, headers, and bodies in the Map Local editor, Scenario/Workspace bundles, MCP tools, and headless reports.
- **Rule ordering & drag-to-reorder** - tool panels now sort by **Rule order** by default to match proxy evaluation order, and rules can be reordered by dragging or using the arrow keys.
- **Request composition, Copy as Code, JWT & Form viewers** - compose new requests from scratch via **File → New Request** (⌘N / Ctrl+N), copy captured requests as cURL, fetch, axios, Python `requests`, Swift `URLSession`, Kotlin OkHttp, or Go `net/http`, decode JWTs directly in the details panel, and inspect multipart and URL-encoded bodies as tables.
- **Headless CLI `run` command & iOS Simulator capture** - wrap a single command with `weproxa-cli run -- <command>` (injecting proxy and CA variables and propagating exit codes and signals), route one booted iOS Simulator without touching macOS proxy settings via `--simulator <udid>`, and pre-trust a CA in a Simulator with `weproxa-cli ca trust`.
- **Headless Scenario selection & control endpoint** - choose a starting Scenario inside a Workspace bundle with `--workspace` and `--scenario-name`, or pass `--control-port` to expose a local authenticated HTTP control endpoint for test runners to switch Scenarios and inspect or wait on captured traffic.

## Fixes & Improvements

- **Non-standard HTTPS ports** - decrypted HTTPS requests now preserve non-443 ports in their URL so rule matching, Repeat, HAR export, and URL editing target the real port.
- **AI tags in reopened windows and MCP lists** - fixed filtered request summaries (used by `weproxa_requests_list` and reopened main windows) omitting AI call tags.
- **AI Inspector detection and error states** - failed or unreadable model calls now report the error clearly instead of appearing unfinished, and cloud endpoints such as Vertex `rawPredict` now require `anthropic_version` so non-Claude requests are not misclassified as Anthropic Messages.
- **Headless CLI signal handling** - debounced duplicate signals arriving within 500ms so wrappers like `npm run` or `pnpm run` forwarding Ctrl+C twice no longer abort a run before writing its HAR and report files.
- **Headless CLI temporary directories** - temporary data directories are now created with owner-only permissions and cleaned up reliably when a run fails to start.

---

Thanks to everyone who reported issues and shared feedback!
