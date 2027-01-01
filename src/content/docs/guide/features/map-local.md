---
title: Map Local
description: Replace remote resources with local files for rapid development.
---

Map Local lets you serve a **local file**, an **inline body written on the rule**, a **response sequence**, or an asset fetched from a **remote URL** in place of a remote resource, without changing your server or application code.

## How It Works

When a request matches a Map Local rule, WePROXA intercepts it and responds from that rule's source instead of forwarding the request to the remote server. The request never reaches the origin.

If the local file is not found, the request falls through and is forwarded to the origin server as normal — unless [Pass-Through containment](/guide/features/pass-through/) is sealing the proxy, in which case an unmatched request is refused instead of forwarded.

## Creating a Map Local Rule

1. Open the **Map Local** tool from the toolbar
2. Click **Add Rule**
3. Fill in the rule details:
   - **Name** — a descriptive label for the rule
   - **URL Pattern** — a glob pattern to match URLs (e.g., `https://api.example.com/v1/*`)
   - **Method** — optionally restrict to a specific HTTP method (GET, POST, PUT, etc.), or leave as "Any" to match all methods
4. Choose the **Response Source** — a local file, an inline body, a sequence, or a remote URL (see [Response Source](#response-source)):
   - **Local file** — **Browse** to select an existing file, **Create File** to save the current editor content as a new mock file, or leave the path empty and WePROXA creates a managed mock file for the rule when you save
   - **Inline body** — write the response body directly in the editor below; nothing is written to disk
   - **Sequence** — define ordered responses with per-step status codes, headers, bodies, and repeat counts so successive matching calls receive different answers
   - **Remote URL** — enter an HTTP(S) URL and WePROXA fetches that asset on demand
5. For single-response sources, optionally set a **Status Code** and **Response Headers** to override what the source returned (see [Status and Header Overrides](#status-and-header-overrides))
6. Optionally add **Request Match Conditions** (including a **GraphQL operation** name) so the rule answers only some of the requests its URL pattern accepts (see [Request Match Conditions](#request-match-conditions))
7. Enable the rule

    ![WePROXA Map Local window](@assets/generated/screenshots/features/map-local/window.png)

:::tip
You can also create a Map Local rule by **right-clicking a request** in the request list and selecting **Map Local**. The URL pattern, HTTP method, status, headers, and response content are pre-filled from the selected request. WePROXA creates an editable mock response file for you so you can save the rule immediately or adjust the payload first.
![Map Local from requests list](@assets/guide/features/maplocal/maplocal_from_request.png)
:::

### Managing Rules

- **Toggle individual rules** on or off using the toggle switch next to each rule
- **Toggle all rules** at once using the global enable/disable button
- **Sort rules** by **Rule order** (the default, matching proxy evaluation order), name, creation date, or last updated date
- **Reorder rules** in **Rule order** view by dragging a rule's handle or using the arrow keys, `Home`, and `End` with the handle focused
- **Edit** or **delete** rules at any time
- **Duplicate** a rule to create an independent copy of its pattern and response content
- **Export** and **import** rule files when you need to share mocks with a team

Each rule card shows its source as a **Local**, **Inline**, **Sequence**, or **Remote** badge, and a rule carrying [request match conditions](#request-match-conditions) shows how many it has, so a rule that answers only part of its URL pattern is visible without opening it.

:::note
Free accounts are limited to **5 Map Local rules**. Upgrade to Pro for unlimited rules.
:::

Toggling a rule takes effect on the next matching request — there is no need to restart the proxy or reload the tool after switching one back on.

### Rule Precedence

When several enabled rules match the same request, the **first rule in precedence order answers** and the rest never run. Precedence is resolved in this order:

1. **Priority** — higher wins. A rule with no priority sits in the neutral band, which is where every rule sat before the field existed.
2. **Creation time** — within one priority band, the **oldest rule wins**.
3. **Rule ID** — a stable tiebreaker for rules that share a timestamp, such as a bulk import.

Tool panels sort by **Rule order** by default — the exact order the proxy evaluates rules in, so the rule shown first is the one that answers first. Switching to another sort (name, created, or updated) only changes the display; it does not change runtime precedence.

To change which overlapping rule wins, switch to **Rule order** and drag a rule into place (or focus its reorder handle and use the arrow keys, `Home`, or `End`). WePROXA adjusts the fewest rule priorities needed in one atomic save. You can also narrow a rule's URL pattern, add [request match conditions](#request-match-conditions), or set explicit priorities through the MCP `weproxa_rules_setPriority` tool. Deleting and recreating a rule makes it the *newest* and therefore the **lowest** priority of its band.

:::note
The same precedence order and **Rule order** drag/keyboard reordering apply to [Map Remote](/guide/features/map-remote/), Breakpoints, Block List, Network Conditioning, and Scripting. Scripting is different in one respect: every matching script runs, and precedence order decides which one runs first.
:::

### Duplicating Rules

Duplicating a Map Local rule copies its current response content into a new WePROXA-managed file. The original and duplicate can then be edited or deleted independently without changing the other rule's response.

When you remove a rule, WePROXA deletes only response files it manages. Files you selected with **Browse** remain on your computer even after the rule is removed.

### Exporting & Importing Rules

:::note
Export & Import is a **Pro feature**. Free users will see a prompt to upgrade when clicking export or import.
:::

You can export and import Map Local rules to share configurations across devices or with your team.

- **Export** — click the download icon on any rule card to save it as a `.weproxa-map-local.json` file. The export includes the rule settings (name, URL pattern, method) and the full response file content.
- **Import** — click the **Import** button in the toolbar to load a previously exported rule file. WePROXA recreates the rule and its mock file automatically.

Exports are limited to **32 MB** of file content, and imported files can be up to **48 MB**.

This is useful for:
- Sharing API mocks with teammates
- Backing up your rules before switching machines
- Distributing pre-configured mock setups for a project

## Response Source

Each Map Local rule serves its response from one of four sources:

- **Local file** — serve JSON, text, images, video, or audio from a file on disk. Paths selected in the file dialog, typed by hand, or authored through MCP all use the same backend reader, so the editor and preview see the same file the proxy serves. WePROXA watches the file for external edits, and this source works offline. This is the default.
- **Inline body** — the response body is stored on the rule itself and **nothing is written to disk**. There is no file to place, no path to keep valid, and no file to lose when the rule moves between machines. Best for small JSON fixtures and forced error payloads.
- **Sequence** — serve different responses on successive matching calls without writing a script. Each step defines a **Status Code** (default `200`), **Times** (how many consecutive calls receive that step, default `1`), **Response Headers**, and **Body**. Use **Move up** / **Move down** to reorder steps (up to 100 steps and 32 MiB of combined body size). After the configured steps run, the final step repeats indefinitely. Editing the rule resets its position, and switching or re-activating the [Scenario](/guide/features/scenarios/) restarts all active sequences from step 1. Sequences work in Scenario/Workspace bundles, [MCP tools](/guide/guides/mcp-integration/#weproxa_maplocal_addrule), and [headless CLI reports](/guide/guides/headless-cli/#har-files-and-reports) (`sequenceHits`).
- **Remote URL** — point the rule at an HTTP or HTTPS URL. WePROXA fetches that asset **on demand** the first time a matching request arrives; the response is **not saved to disk**, and a bounded in-memory cache keeps repeat matches fast. This is handy for swapping in a replacement image, script, or bundle hosted elsewhere without downloading it first.

When you pick **Remote URL**, WePROXA validates the address inline and only accepts a well-formed `http://` or `https://` URL.

Inline and sequence rules carry their responses directly inside the Scenario bundle they are exported in, so fixture sets built from them are portable with no attached files.

## Status and Header Overrides

Any single-response rule (local file, inline body, or remote URL) can override the status code and response headers the source produced. Overrides are applied **after** the source built its response, so they work identically across all three sources. (**Sequence** rules configure status codes and response headers on each step instead.)

- **Status Code** — must be between `100` and `599`. Leave it empty to keep whatever the source returned: `200` for an inline body or a plain local file, the status line of a file written in [HTTP response format](#http-response-format), or the upstream status for a remote URL.
- **Response Headers** — each entry **replaces** a same-named header coming from the source (matched case-insensitively) rather than being appended next to it. Header names not listed are passed through unchanged.

This is what lets one rule turn a captured `200` into a `503` without editing the payload, or attach a `Cache-Control` header to an asset fetched from a remote URL.

:::note[Framing headers belong to the proxy]
WePROXA always restates `Content-Length` from the bytes it is actually sending and removes `Transfer-Encoding`, even if the source or an override set them. A fixture cannot describe its own framing incorrectly.
:::

## Request Match Conditions

A rule matches on URL pattern and method by default. **Request Match Conditions** narrow it further, so several rules can share one endpoint and each answer a different request — `?page=1` versus `?page=2`, valid versus invalid credentials, authenticated versus anonymous. This replaces dropping down to a script for cases that are only about telling requests apart.

Conditions read the **incoming request**, never the mocked response. **Every** condition you add must hold for the rule to answer; a rule whose conditions do not all hold is skipped, and the next rule in precedence order gets its chance.

Five kinds of condition are available:

| Condition | Reads | Notes |
| --- | --- | --- |
| **GraphQL operation** | The GraphQL operation name from GET persisted queries, JSON payloads/batches, or `application/graphql` bodies | Exact GraphQL name match; matching one operation in a batch is enough |
| **Request Query Parameters** | A named query parameter | Names are case-**sensitive** |
| **Request Headers** | A named request header | Names are case-**insensitive** |
| **Request Body Contains** | The whole request body | Plain substring match |
| **Request Body JSON Path** | A value inside a JSON request body | Paths look like `user.email` or `items[0].id`; a leading `$.` is accepted and ignored |

Each condition (except **GraphQL operation** and **Body Contains**) uses one of three operators:

- **equals** — present and exactly equal to the value you gave. For a JSON path, a string also matches the equivalent number or boolean, so `"42"` matches `42`.
- **exists** — present with any value.
- **absent** — not present at all.

A request whose body is not valid JSON satisfies **no** JSON path condition, including `absent` — an unparseable body is not treated as a request that merely omitted the field.

:::tip[GraphQL shortcuts]
Right-click any GraphQL request with a named operation in the request list and choose **Match Operation ({operation}) → Map Local...** to open a new rule prefilled with the endpoint pattern, the exact GraphQL operation name, and the captured response.
:::

:::tip[Conditions narrow, they never widen]
A conditional rule answers only part of the traffic its URL pattern accepts, so it can be shadowed by a broader rule but can never shadow one. When a conditional fixture and a catch-all share a pattern, either create the conditional rule first or give it a higher [priority](#rule-precedence), otherwise the catch-all answers everything.
:::

## Pattern Matching

Map Local rules support flexible URL matching with glob patterns:

- **Exact URLs** — `https://api.example.com/data.json`
- **Glob patterns** — `https://api.example.com/v1/*`
- **Host-only** — `*api.example.com*` to match all requests to a specific domain

As you type a **URL Pattern**, WePROXA validates the glob live and shows whether it's valid. The same check runs across all rule panels — Map Local, Map Remote, Block List, Breakpoints, Network Conditioning, and Scripting — and patterns can't contain spaces. Decrypted HTTPS URLs include non-standard ports (for example `https://api.example.com:8443/v1`), and a pattern without a port matches port `443` only.

## Response File Format

The local file can be a **plain file** or a **full HTTP response** with custom status code and headers.

### Plain File

If the file contains just the response body, WePROXA serves it with a `200` status code and a default `Content-Type` of `application/octet-stream`:

```json
{ "message": "Hello from local file" }
```

### HTTP Response Format

To control the status code and headers, write the file in HTTP response format:

```http
HTTP/1.1 200 OK
Content-Type: application/json
X-Custom-Header: my-value

{ "message": "Hello with custom headers" }
```

![HTTP response format](@assets/guide/features/maplocal/maplocal_editor_response_format.png)

The status line (`HTTP/1.1 NNN`) and headers are parsed automatically. Everything after the blank line is the response body.

This lets you simulate error responses, redirects, or custom headers without any server changes:

```http
HTTP/1.1 503 Service Unavailable
Content-Type: application/json
Retry-After: 30

{ "error": "Service temporarily unavailable" }
```

The editor supports **autocompletion for HTTP headers** — just start typing a header name and press **Ctrl+Space** to see suggestions based on common headers and the headers from the original response.

![Editor autocomplete for headers](@assets/guide/features/maplocal/maplocal_editor_autocomplete.png)

## Editing Response Files

The Map Local panel includes a built-in **Monaco editor** with syntax highlighting for editing text response files directly. The editor auto-detects the language (JSON, HTML, etc.) from the file content.

A typed or MCP-authored path loads after the field settles, just like a path chosen with **Browse**. While a path is still changing, saving is disabled so a half-typed filename cannot be created or overwritten. If the target does not exist yet, the editor keeps your content and creates the file when you save the rule; its parent directory must already exist.

Press **Cmd+S** (macOS) or **Ctrl+S** (Windows/Linux) to save changes to the file. The save button and inline saved indicator confirm when the file has been written.

Saves are atomic: WePROXA writes the complete replacement beside the target and renames it into place. The proxy and file watcher therefore see either the previous complete fixture or the new complete fixture, never a partially written response.

The text editor reads and writes UTF-8 files up to **8 MiB**. WePROXA refuses to overwrite a path it could not safely read and reports the specific reason inline: permission denied, path is not a regular file, file is too large, content is not text, or another I/O failure.

Recognized image, video, and audio files use the media preview instead of the text editor. Raw previews are limited to **24 MiB**; larger media remains available to the proxy but is not decoded in the window. Unsupported binary formats show an explanatory placeholder rather than being interpreted as text.

When the response body is JSON, the editor validates it as you type. A subtle **Valid JSON** indicator confirms well-formed content, and a malformed body shows an inline **Invalid JSON** message with the parser error and a **Line _n_, Col _n_** link that jumps straight to the problem.

If you open Map Local in a detached window, the title bar includes **Import** and **Add Mapping** actions so you can manage mocks without returning to the main window.

## File Watching

WePROXA **automatically watches** your local files for changes. When you edit a mapped file in an external editor, the updated content is picked up immediately — no need to restart or reload rules.

## Use Cases

- **Frontend development** — serve local JS/CSS while using a production API
- **API mocking** — return local JSON files with custom status codes and headers
- **Testing** — simulate error responses (404, 500, 503) without changing server code
- **Offline development** — work without network access by serving cached responses
