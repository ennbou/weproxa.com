---
title: Settings
description: Every section of the WePROXA Settings window, plus updates, deep links, and where WePROXA stores its data.
---

Open Settings with `⌘ ,` on macOS or `Ctrl + ,` on Windows and Linux, from the app menu, or from the tray. Settings opens in its own window, and a [`weproxa://` link](#deep-links) can open it on a specific section.

Success and error messages appear in the Settings window where you performed the action, including license activation and configuration changes. Certificate operations also show progress and their result beside the certificate controls.

| Section | What it holds | Read more |
|---|---|---|
| **Appearance** | Tray icon, style, brightness, font size, language, toolbar buttons | [Appearance](#appearance) |
| **Proxy Config** | Port, auto-start, terminal setup, TLS passthrough hosts | [Proxy Config](#proxy-config) |
| **Upstream Proxy** | Forward outbound traffic through an HTTP or SOCKS5 proxy | [Upstream Proxy](#upstream-proxy) |
| **Network health** | Health checks and alerts | [Network Health Monitoring](/guide/features/network-health/) |
| **CA Certificate** | Certificate details, install, download, regenerate, remove, import your own CA | [CA Certificate](#ca-certificate) |
| **Remote Access** | LAN proxy address, certificate setup page, PAC URL | [Remote Devices](/guide/guides/remote-devices/) |
| **MCP Server** (Pro) | AI client connections and privacy | [MCP Integration](/guide/guides/mcp-integration/) |
| **License** | Activate, revalidate, or deactivate a Pro license | [License](#license) |
| **Keyboard Shortcuts** | The most common shortcuts and the global marker shortcut | [Keyboard Shortcuts](/guide/guides/keyboard-shortcuts/) |
| **About** | Version, build, and links | [About](#about) |
| **Reset** | Factory reset | [Reset](#reset) |

## Appearance

- **Show tray icon** keeps WePROXA in the menu bar on macOS, the notification area on Windows, or the system tray on Linux. See [Show or Hide the Tray Icon](/guide/guides/tray-and-toolbar/#show-or-hide-the-tray-icon).
- **Style** picks the color palette. **Colorized** is the default. **Blueprint** is a Pro style. Without an active Pro license its button is locked, and a saved Blueprint choice shows as Colorized until the license is active again.
- **Brightness** is **Light**, **Dark**, or **System**. It also sets the native window chrome. See [Theme and Native Window Chrome](/guide/guides/tray-and-toolbar/#theme-and-native-window-chrome).
- **Font Size** is **Small** (12 px), **Medium** (14 px, the default), or **Large** (16 px). `⌘ +` and `⌘ -` (`Ctrl +` and `Ctrl -` on Windows and Linux) step through the same three sizes.
- **Language** is **English** or **Français**. It also covers the menu bar, the tray, and window titles. See [Appearance and Language](/guide/guides/tray-and-toolbar/#appearance-and-language).
- **Toolbar Tools** chooses which tool buttons the toolbar shows. Hidden tools stay in the app menu. See [Customize Visible Tool Buttons](/guide/guides/tray-and-toolbar/#customize-visible-tool-buttons).
- **Show workspace and scenario switcher** adds the active Workspace and Scenario to the toolbar. See [Show the Workspace and Scenario Switcher](/guide/guides/tray-and-toolbar/#show-the-workspace-and-scenario-switcher).

## Proxy Config

![WePROXA Proxy Config settings](@assets/generated/screenshots/settings/proxy.png)

- **Status** and **Address** show whether the proxy is running and where clients should send traffic.
- **Port** accepts any value from `1024` to `65535`. Stop the proxy before you change it. WePROXA saves the port and uses it on the next start.
- **Auto-start proxy on launch** starts capture when WePROXA opens. See [Auto-start Behavior](/guide/getting-started/quick-start/#auto-start-behavior).
- **Terminal** opens a terminal with the proxy variables already set, or copies them for your current shell. On Linux it only copies them, because Linux has no standard way to name your terminal app. See [Terminal Proxy Setup](/guide/getting-started/quick-start/#terminal-proxy-setup).
- **TLS passthrough hosts** stay tunneled even when SSL interception covers a whole app. See [TLS Passthrough Hosts](/guide/guides/ssl-interception/#tls-passthrough-hosts).

## Upstream Proxy

Send the requests WePROXA forwards through another proxy — such as a corporate HTTP or SOCKS5 proxy — while your apps, browsers, and devices still connect to WePROXA as before.

- **Use an upstream proxy** — turns forwarding on or off. Turning it off connects directly while keeping your saved host, port, login, and bypass rules for next time.
- **Kind** — **HTTP** (`CONNECT` tunnels) or **SOCKS5**.
- **Host** and **Port** — enter a hostname or IP address without a scheme (`http://` or `socks5://`) and a port from `1` to `65535`.
- **Login** — optional **Username** and **Password**. Leave **Username** empty when the proxy requires no login. The password is stored locally in a file only your user account can read (`0600` on macOS and Linux) and is never shown again; a saved password is reused only while the host, port, and username stay the same.
- **Bypass hosts** — destinations that connect directly instead of going through the upstream proxy, one per line: a domain (which also covers its subdomains), an IP address, or a CIDR range such as `10.0.0.0/8`. `localhost` and loopback addresses always connect directly.
- **Test connection** — connects to `example.com:443` through the settings currently filled in without saving them. A passing test reports the round-trip time; a failure classifies the cause (host not found, connection refused, unreachable, timeout, login required or rejected, unsupported NTLM/Kerberos login, target refused, or protocol mismatch) with a hint and technical details.

Changes apply to new connections when you click **Save** (or click **Revert** to discard unsaved edits).

- When a proxied request fails to dial through the upstream proxy, WePROXA returns `502` (or `504` on timeout) with the same failure reason in the response body.
- If your corporate proxy requires NTLM or Kerberos authentication, run a local proxy helper such as Cntlm or Px and point WePROXA at it.
- WePROXA's own requests — Map Local remote URLs, license checks, and app updates — connect directly and do not use the upstream proxy.
- Connected [MCP](/guide/guides/mcp-integration/#weproxa_proxy_status) clients can read the active upstream proxy configuration (without credentials) to help diagnose `502` errors, but cannot change it.

## CA Certificate

![WePROXA CA Certificate settings](@assets/generated/screenshots/settings/certificate.png)

The top of the section shows the **Certificate Path** with a copy button, and the **Valid from** and **Valid until** dates. **Valid from** is two days before WePROXA made the certificate, so a phone, VM, or container whose clock runs a little behind still accepts it. On macOS it also shows the **Trust status**. On Linux it shows the **System trust store** status and the status of each browser's certificate store. See [Trust Status on Linux](/guide/guides/linux-https-certificate-setup/#trust-status).

The buttons depend on your platform:

| Button | Platform | What it does |
|---|---|---|
| **Download certificate** | macOS, Windows, Linux | Saves a copy of the CA certificate where you choose |
| **Open Location** | macOS, Linux | Shows the certificate file in Finder or your file manager |
| **Install to macOS** | macOS | Installs and trusts the certificate in the System keychain. See [Certificate Trust](/guide/guides/certificate-trust/) |
| **Install to booted iOS Simulators** | macOS | Installs the certificate into every booted simulator, with feedback naming successful installs and individual failures. See [iOS Simulator](/guide/guides/ios-simulator/) |
| **Install & Trust** | Linux | Adds the certificate to the system store, then to Chrome, Chromium, and Firefox when `certutil` is installed. See [Linux HTTPS Certificate Setup](/guide/guides/linux-https-certificate-setup/) |
| **Learn More** | Windows | Opens [Windows HTTPS Certificate Setup](/guide/guides/windows-https-certificate-setup/) |

**Certificate lifecycle** holds **Generate certificate** (or **Regenerate certificate** when one exists) and **Remove local certificate**. It also holds **Import CA…**. Stop the proxy before you use any of them. A regenerated certificate is a new identity, so you must install and trust it again on every device. See [Managing the Certificate Lifecycle](/guide/guides/certificate-trust/#managing-the-certificate-lifecycle).

**Import CA…** makes WePROXA sign with a CA you already have, for apps that trust only that CA. While an imported CA signs, the section shows its name with an **Imported** badge and its SHA-256 fingerprint, and **Certificate lifecycle** holds **Stop using imported CA** and **Import another CA…** instead. WePROXA keeps its own CA, so stopping the imported one needs no new install on your devices. See [Use Your Own CA](/guide/guides/certificate-trust/#use-your-own-ca).

## License

Paste a key into **License Key** and click **Activate**. Successful activation shows a confirmation in Settings and clears the key field; a failed activation shows its error there so you can correct the key and retry. An active license shows its details and two buttons:

- **Revalidate** checks the license again with the license server.
- **Deactivate** frees this machine's activation, for example before you move the license to another computer.

WePROXA Pro is sold through Freemius. Its keys start with `sk_`. Keys bought earlier through Lemon Squeezy keep working. Paste either kind into the same field: WePROXA sends each key to the store that sold it, and later checks go to that same store.

- **Entering the key you already use.** If you activate the key this computer already uses, WePROXA checks that activation again. It does not use up another of the key's device activations.
- **Replacing a license.** When you activate a different key, WePROXA releases the old key's activation only after the new key is active. If the new key fails, the old license stays.
- **Renewing.** If your license expired and you renew it, WePROXA checks it again at the next launch and unlocks Pro. You don't need to enter the key again.
- **Working offline.** If WePROXA cannot reach the license server, or the server answers with an error, an active license keeps working for up to seven days after its last successful check. Only a clear answer from the server about your license changes its state.

### When Activation Fails

The error message says what went wrong and what to do next:

| Message | What to do |
|---|---|
| Could not reach the license server. Check your internet connection and try again. | Check your connection, VPN, or firewall, then click **Activate** again |
| This license key was not found. Check that you entered it correctly. | Copy the key again from your purchase email, with no extra spaces |
| This license key has reached its activation limit. Deactivate it on another device, then try again. | Open **Settings** → **License** on the computer that uses the license now and click **Deactivate**. Then activate it here |
| This license key has expired. | Renew the license. See [Pricing](/pricing/) |
| This license key has been disabled. | The key can no longer be activated. Use a key that is still active. See [Pricing](/pricing/) |
| The license server is not available right now. Try again in a few minutes. | Wait a few minutes. The server is busy or down, and your key is fine |
| This license key is not a WePROXA key. | Check that you pasted the key for WePROXA, not one for another product |
| The license server sent a reply WePROXA could not read. Try again later. | Try again later. If it keeps happening, check whether a proxy or firewall changes the reply |

Any other refusal shows the license server's own message.

See [What license details does WePROXA show?](/guide/faq/#what-license-details-does-weproxa-show) and [Pricing](/pricing/).

## About

![WePROXA About settings](@assets/generated/screenshots/settings/about.png)

About shows your version and the exact build commit next to it. Include both when you report a problem. It also links to WePROXA for the other platform (the Microsoft Store from macOS, the macOS install guide from Windows), and to WePROXA on LinkedIn and X.

## Reset

**Reset all settings** returns WePROXA to its factory defaults and restarts the app. Your license, CA certificate, saved requests, and traffic Sessions stay. Settings, preferences, and Workspace rules are cleared. See [Reset WePROXA to Defaults](/guide/guides/troubleshooting/#reset-weproxa-to-defaults).

## Updates

On macOS and Linux, WePROXA checks for a new version each time it starts. If the check fails, for example because you are offline, WePROXA checks again when the connection comes back, or ten minutes later. When a new version is available, an **Update Available** dialog shows the new version, its release date, and its release notes.

- **Update Now** starts the download.
- **Later** closes the dialog. The [toolbar update button](/guide/guides/tray-and-toolbar/#update-button) stays, so you can start the update from there.
- A required update has no **Later** button. Install it to keep using WePROXA.

### While the Update Downloads

The update downloads in the background. The dialog shows how much has downloaded so far.

- **Continue in Background** closes the dialog. The download keeps running, and the toolbar button shows its progress.
- **Cancel Download** stops the download.

If the connection drops, the dialog shows **Download Paused**. WePROXA resumes the download where it stopped when the connection comes back. It does not start over. **Retry Now** tries again at once.

When the download finishes, WePROXA checks the update's signature before it installs anything. An update that fails this check is not installed.

### Restart to Finish

When the update is installed, the dialog shows **Update Ready**:

- **Restart Now** restarts WePROXA on the new version.
- **Keep Working** closes the dialog. The new version starts the next time you open WePROXA.

If you closed the dialog, a message tells you when the update is ready, with a **Restart Now** button. A required update restarts WePROXA on its own when it is ready.

On Linux, an update installs a system package, so your desktop asks for your password while the update installs. If you cancel the password prompt, **Try Again** asks again without downloading the update again.

### When an Update Fails

The dialog shows **Update Failed** with the reason: the download failed, the signature check failed, the password prompt was cancelled, or the install failed. **Try Again** starts the update again. If you closed the dialog, a message tells you that the update failed, with a **Details** button that opens the dialog.

On Windows, the Microsoft Store installs updates. See [Installation Windows](/guide/getting-started/installation-windows/).

## Deep Links

WePROXA registers the `weproxa://` URL scheme. Open one of these links in a browser, a chat message, or a terminal (`open 'weproxa://settings/license'` on macOS, `xdg-open 'weproxa://settings/license'` on Linux), and WePROXA comes to the front and acts on it. If WePROXA is not running, the link starts it first. If it is already running, the running copy handles the link and no second copy starts. See [Opening WePROXA Again](/guide/guides/tray-and-toolbar/#opening-weproxa-again).

| Link | What it does |
|---|---|
| `weproxa://settings` | Opens Settings |
| `weproxa://settings/<section>` | Opens Settings on one section |
| `weproxa://settings?section=<section>` | Same as above |
| `weproxa://activate?key=<license-key>` | Activates a Pro license. If activation fails, WePROXA opens **License** so you can see the error and retry |
| `weproxa://activate/<license-key>` | Same as above |
| `weproxa://mcp/connect?client=<client>` | Opens **MCP Server** with an AI client's setup selected |
| `weproxa://mcp/connect?client=<client>&scope=<scope>` | Same, with the configuration scope selected |

A license key can contain characters such as `%`, `^`, `+`, or `;`. Encode the key in an activation link the way JavaScript's `encodeURIComponent` does, for example `%` as `%25` and `+` as `%2B`. Both activation link forms decode it.

Section names are `theme` (Appearance), `proxy`, `upstreamProxy`, `networkHealth`, `certificate`, `remoteAccess`, `mcpServer`, `license`, `shortcuts`, `about`, and `reset`.

For `mcp/connect`, `client` is one of `vscode`, `cursor`, `codex`, `claude-code`, or `jetbrains`, and `scope` is `user` or `workspace`. The link only selects the setup to show. It never starts the MCP server or writes a configuration, and WePROXA ignores a link that carries any other field. See [Generate the configuration inside WePROXA](/guide/guides/mcp-integration/#generate-the-configuration-inside-weproxa).

## Where WePROXA Stores Its Data

WePROXA keeps its settings, rules, Workspaces, saved requests, [traffic Sessions](/guide/features/sessions/), license file, and CA certificate files in its data folder. Sessions and their captured bodies are stored in `sessions.db`:

| Platform | Data folder |
|---|---|
| macOS | `~/Library/Application Support/com.ennbou.weproxa` |
| Windows | `%APPDATA%\com.ennbou.weproxa` |
| Linux | `~/.local/share/com.ennbou.weproxa`, or `$XDG_DATA_HOME/com.ennbou.weproxa` when that variable is set |

On macOS, WePROXA also keeps cached data in `~/Library/Caches/com.ennbou.weproxa`, window and layout preferences in `~/Library/WebKit/com.ennbou.weproxa`, and a small `~/Library/Preferences/com.ennbou.weproxa.plist` file. On Windows, the window and layout preferences live in `%LOCALAPPDATA%\com.ennbou.weproxa`. On Linux, cached data lives in `~/.cache/com.ennbou.weproxa`.

Uninstalling WePROXA does not delete these folders on any platform. Keep them private. They hold the CA private key, which can decrypt any traffic your devices send through WePROXA. To remove them, see [Uninstall on macOS](/guide/getting-started/installation/#uninstall), [Uninstall on Windows](/guide/getting-started/installation-windows/#uninstall), or [Uninstall on Linux](/guide/getting-started/installation-linux/#uninstall).
