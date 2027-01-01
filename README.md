# 🌐 WePROXA

**The HTTP/HTTPS proxy debugger for macOS, Windows, and Linux**

WePROXA is a proxy debugger for macOS, Windows, and Linux for inspecting, intercepting, and replaying HTTP and HTTPS traffic. It gives you a fast, focused way to understand requests and responses, test edge cases, swap remote assets with local files, read AI model API calls, and capture traffic from browsers, apps, simulators, and real devices.

This repository holds the [weproxa.com](https://weproxa.com) website and documentation. The app's source code is not public.

**Found a bug or want a feature?** [Open an issue](https://github.com/ennbou/weproxa.com/issues/new/choose) here. For anything else, see [Contact](https://weproxa.com/contact/).

---

## 🚀 Install from Terminal

On macOS and Linux, download and install the latest WePROXA release in one command:

```sh
curl -fsSL https://weproxa.com/i | bash
```

On Windows, install from Command Prompt with WinGet:

```cmd
winget install weproxa
```

For CI jobs and scripts without a window (`weproxa-cli` on macOS and Linux):

```sh
curl -fsSL https://weproxa.com/cli | bash
```

## 💻 System Requirements

- **macOS** 11.0 (Big Sur) or later — Apple Silicon or Intel Mac
- **Windows** 10 or 11 (64-bit), installed from the [Microsoft Store](https://apps.microsoft.com/detail/9p9npx1zvrjs) or WinGet
- **Linux** (preview): x86_64 or ARM64 with glibc 2.35 or newer, such as Ubuntu 22.04 or later, Debian 12, or Fedora

Every download is on the [Download page](https://weproxa.com/download/).

## ✨ Why WePROXA?

WePROXA combines a native desktop interface with a **Rust backend** through Tauri, so the app stays responsive even when you're inspecting larger sessions or working across multiple tools. It is built for day-to-day API debugging, local development, QA verification, mobile testing, AI debugging, and CI automation.

It's especially useful for:

- 🐞 API debugging
- 🛠️ Local development
- ✅ QA validation
- 📱 Mobile, emulator, and simulator traffic inspection
- 🤖 Inspecting AI model API calls and connecting AI coding agents via MCP

## 🛠️ Main Features

- **Deep inspection**: View request and response headers, bodies, cookies, JWT claims, form tables, GraphQL operations, status, timing, and client details in one focused interface.
- **Sessions & HAR**: Save captures into persistent sessions, record test runs by app, host, or filter, and import or export HAR 1.2 files.
- **AI Inspector**: Read OpenAI, Anthropic, Gemini, Amazon Bedrock, MCP HTTP, and Codex WebSocket calls with turn-by-turn diffs, token usage, and list prices.
- **Breakpoints and interception**: Pause traffic before it reaches the server or client, then edit requests and responses in place.
- **Map Local & Map Remote**: Answer matching requests with local files, inline bodies, response sequences, or remote assets — or redirect matching requests to another origin such as `localhost` or staging.
- **Request replay & composition**: Resend captured requests immediately, edit them in the Repeat editor, or compose brand-new requests from scratch.
- **HTTPS inspection**: Generate and trust a local CA on macOS, Windows, or Linux, or import your own CA, and decrypt only the hosts or apps you choose.
- **Workspaces & Scenarios**: Organize rules by project or environment, package acceptance-criteria setups as portable Scenario bundles, and enforce Pass-Through containment.
- **Scripting**: Automate matching request and response changes with reusable Rhai rules and runtime diagnostics.
- **Block List, Network Conditioning & No Caching**: Block matching traffic (403, close, or hold), inject latency, or force fresh responses on `GET`/`HEAD` requests.
- **Upstream Proxy**: Forward WePROXA's outbound traffic through a corporate HTTP or SOCKS5 proxy with bypass rules and connection testing.
- **WebSocket inspection & JSON Tools**: Follow upgraded WebSocket connections frame by frame, and format, browse, query (`jq` / JSONPath), or infer schemas from JSON payloads.
- **Advanced filtering & Performance Metrics**: Build complex queries with saved filters and inspect detailed timing waterfalls.
- **Side-by-side diff**: Compare two requests or responses to quickly spot changes in payloads, headers, or behavior.
- **Remote device & simulator capture**: Inspect traffic from phones, tablets, iOS Simulators, and Android Emulators.
- **MCP integration & Agent Skills**: Let Claude Code, Codex, Cursor, GitHub Copilot, and JetBrains AI Assistant inspect traffic, write mocks, and replay requests through a local stdio MCP server.
- **Headless CLI**: Run the proxy in CI jobs and scripts with `weproxa-cli run` / `headless`, HAR output, JSON reports, and `--fail-on-*` checks.

## ⚡ Quick Start

1. **Install** WePROXA using the terminal command above on macOS or Linux, or via WinGet / [Microsoft Store](https://apps.microsoft.com/detail/9p9npx1zvrjs) on Windows.
2. **Launch** the app from your Applications folder, Start menu, or app menu.
3. **Start** the proxy by clicking the toolbar play button or pressing `⌘ + P` on macOS or `Ctrl + P` on Windows and Linux. WePROXA starts capture and configures your system proxy automatically.
4. **Trust** the WePROXA root certificate in **Settings → CA Certificate** if you want to inspect HTTPS traffic.
5. **Intercept** by adding a target host to the SSL interception list (lock icon in the toolbar), then use your browser or app normally.
6. **Inspect** any captured request to review its headers, body, timing, and response details.

## 📚 Documentation

If you want the full setup guide, screenshots, and feature walkthroughs, start here:

- [Home](https://weproxa.com)
- [Download](https://weproxa.com/download/)
- [Features](https://weproxa.com/features/)
- [Pricing](https://weproxa.com/pricing/)
- [Installation macOS](https://weproxa.com/guide/getting-started/installation/)
- [Installation Windows](https://weproxa.com/guide/getting-started/installation-windows/)
- [Installation Linux](https://weproxa.com/guide/getting-started/installation-linux/)
- [Quick Start](https://weproxa.com/guide/getting-started/quick-start/)
- [Inspect Requests](https://weproxa.com/guide/features/inspect-requests/)
- [Sessions & HAR](https://weproxa.com/guide/features/sessions/)
- [AI Inspector](https://weproxa.com/guide/features/ai-inspector/)
- [JSON Tools](https://weproxa.com/guide/features/json-tools/)
- [Workspaces](https://weproxa.com/guide/features/workspaces/)
- [Scenarios](https://weproxa.com/guide/features/scenarios/)
- [Pass-Through Containment](https://weproxa.com/guide/features/pass-through/)
- [WebSocket Inspection](https://weproxa.com/guide/features/websocket-inspection/)
- [Breakpoints](https://weproxa.com/guide/features/breakpoints/)
- [Map Local](https://weproxa.com/guide/features/map-local/)
- [Map Remote](https://weproxa.com/guide/features/map-remote/)
- [Block List](https://weproxa.com/guide/features/block-list/)
- [Network Conditioning](https://weproxa.com/guide/features/network-conditioning/)
- [Network Health Monitoring](https://weproxa.com/guide/features/network-health/)
- [Scripting](https://weproxa.com/guide/features/scripting/)
- [Repeat Requests](https://weproxa.com/guide/features/repeat-requests/)
- [Advanced Filtering](https://weproxa.com/guide/features/advanced-filtering/)
- [Network Performance Metrics](https://weproxa.com/guide/features/network-performance-metrics/)
- [Diff Requests](https://weproxa.com/guide/features/diff-requests/)
- [Remote Devices](https://weproxa.com/guide/guides/remote-devices/)
- [MCP Integration](https://weproxa.com/guide/guides/mcp-integration/)
- [Headless CLI](https://weproxa.com/guide/guides/headless-cli/)

## 💡 Typical Use Cases

- **Frontend and mobile development**: Trace API calls in real time while building screens, flows, and integrations.
- **Edge-case testing**: Modify headers, payloads, and responses to simulate failures or unusual server behavior.
- **UI iteration**: Replace CDN or backend assets with local files, or redirect requests to a local dev server with Map Remote.
- **Cross-device inspection**: Monitor HTTPS traffic from iOS Simulators, Android Emulators, and physical devices.
- **AI & CI workflows**: Inspect model API calls, let AI agents build verified mocks via MCP, and run Scenarios headlessly in CI.

## 📌 Notes

- **HTTPS inspection** requires trusting the auto-generated WePROXA root certificate (or an imported CA) in your device's certificate store.
- **Custom proxy settings** may still be needed for apps or CLI tools that do not use the system proxy.
- For screenshots, detailed setup help, and guided walkthroughs, visit the [official documentation](https://weproxa.com).
