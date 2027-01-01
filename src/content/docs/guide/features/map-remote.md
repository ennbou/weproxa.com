---
title: Map Remote
description: Redirect matching HTTP and HTTPS requests to another origin while keeping their method, path, query, headers, and body.
---

Map Remote sends matching requests to another origin — such as a local development server (`http://localhost:3000`) or a staging host — while keeping each request's method, path, query string, headers, and body. Only the scheme, host, and port change.

## Map Remote vs. Map Local

[Map Local](/guide/features/map-local/) answers a request itself with a local file, an inline body, a response sequence, or a single cached remote asset. Map Remote never answers a request on its own: it forwards the live request to another server and returns that server's live response.

When both tools have a matching rule, **Map Local runs first**. If a Map Local rule answers the request, Map Remote does not run.

## Creating a Map Remote Rule

1. Open **Map Remote** from the **Tools** menu, the toolbar, or press `⌘ ⇧ R` (macOS) / `Ctrl + Shift + R` (Windows and Linux).
2. Click **Add Rule**.
3. Fill in the rule details:
   - **Name** — a descriptive label (e.g., `API to local server`).
   - **URL Pattern (glob)** — a glob pattern matching the incoming URL (e.g., `https://api.example.com/*`). Patterns cannot contain spaces.
   - **HTTP Method** — optionally restrict to one HTTP method, or leave as **Any** to match all methods.
   - **Send To** — the target origin: a scheme, host, and optional port, such as `http://localhost:3000` or `https://staging.example.com:8443`.
   - **Keep the original Host header** — turn this on when the target server or ingress routes requests by the original hostname. When left off (the default), WePROXA sets the `Host` header to the target origin.
4. Enable and save the rule.

:::tip
Right-click any captured request in the request list and choose **Tools → Map Remote...** to create a rule prefilled with that request's origin pattern (for example `https://api.example.com/*`), so every path on that origin forwards to your chosen target.
:::

### Target Origin Rules

**Send To** accepts an origin only: scheme, host, and optional port. Paths, query strings, fragments, and embedded logins (`user@host`) are rejected because each matched request keeps its own path and query. WePROXA validates both the **URL Pattern** and **Send To** as you type.

For HTTPS traffic, turn on [SSL Interception](/guide/guides/ssl-interception/) for the original host so WePROXA can read the request URL and forward it.

## Managing Rules

- **Toggle individual rules** on or off with each rule's switch, or toggle the whole tool with the global switch.
- **Reorder rules** by dragging them or using the arrow keys, `Home`, and `End` while sorted by **Rule order** (the default). The first enabled rule that matches a request wins. See [Rule Precedence](/guide/features/map-local/#rule-precedence).
- **Edit**, **duplicate**, **copy to another Workspace**, or **delete** rules at any time.

:::note
Free accounts are limited to **3 Map Remote rules**. Upgrade to Pro for unlimited rules.
:::

Scenarios created before Map Remote existed start with Map Remote turned off. When the tool is off for the active Scenario, the panel shows a **Map Remote is off** banner with a **Turn On** button so rules do not appear silently inactive. Newly created Scenarios start with Map Remote enabled.

The Map Remote button is hidden in the toolbar by default on fresh installs. Add it under **Settings → Appearance → Toolbar Tools** if you use it often.

## Inspecting Redirected Requests

In the request list, a redirected request keeps the **URL the client asked for** and carries the **Map Remote** tool marker. In the details panel, a **Sent to** line shows the actual target URL WePROXA forwarded the request to.

Requests redirected by Map Remote also appear under **Explorer → Modified by Tool → Map Remote**, and [MCP](/guide/guides/mcp-integration/#weproxa_requests_list) reports the redirected URL as `remoteMapping`.

## Behavior with Containment, TLS, and Ports

- **Pass-Through containment** — [Pass-Through containment](/guide/features/pass-through/) evaluates the **target URL**, not the original URL, so a Map Remote rule cannot carry a request past a sealed proxy to a disallowed host. If containment refuses the target, the refusal names the target host and no **Sent to** target is recorded.
- **Loop prevention** — if a rule points at WePROXA's own proxy port, WePROXA refuses the request with HTTP `508` instead of forwarding it in a loop.
- **TLS verification** — forwarding to an `https://` target connects using the target's hostname and verifies its certificate like any other upstream origin. An HTTPS target with a self-signed certificate fails with `502`; for a local development server, point **Send To** at `http://` instead.
- **Non-standard HTTPS ports** — decrypted HTTPS requests preserve non-443 ports in their URL (such as `https://api.example.com:8443/v1`), and a pattern without an explicit port matches port `443` only.
- **Repeat** — [replayed requests](/guide/features/repeat-requests/) bypass Map Remote (like other rule tools) and go straight to the URL in the editor.

## Workspaces, Scenarios, and MCP

Map Remote rules belong to a [Workspace](/guide/features/workspaces/), are assigned to [Scenarios](/guide/features/scenarios/) or Shared Rules, and travel in Scenario and Workspace bundles.

AI clients connected through MCP can manage Map Remote rules with `weproxa_mapRemote_addRule`, `weproxa_mapRemote_listRules`, `weproxa_mapRemote_updateRule`, `weproxa_mapRemote_removeRule`, and `tool: "mapRemote"` in `weproxa_rules_createBatch`. See [MCP Integration → Map Remote](/guide/guides/mcp-integration/#map-remote).

## Use Cases

- **Point a mobile or desktop app at a local backend** — send `https://api.example.com/*` to `http://localhost:3000` without rebuilding the app or editing `/etc/hosts`.
- **Switch between staging and production** — redirect one API origin to a staging host while keeping all other origins untouched.
- **Test a local reverse proxy or virtual host** — enable **Keep the original Host header** when your local server routes by the original hostname.
