---
title: HTTPS Debugging
description: How to debug HTTPS/SSL traffic with WePROXA.
---

WePROXA provides full HTTPS interception (MITM) so you can inspect encrypted traffic just like plain HTTP.

## How It Works

When HTTPS interception is enabled:

1. Your client connects to WePROXA's proxy
2. WePROXA establishes a secure connection with the real server
3. WePROXA dynamically generates a certificate for the target domain
4. Your client connects to WePROXA using that certificate
5. WePROXA decrypts, inspects, and re-encrypts all traffic

This is fully transparent — your app sees valid HTTPS responses as long as the WePROXA CA is trusted.

## The Certificates WePROXA Makes

WePROXA signs a certificate for each host it decrypts. These certificates follow the rules that strict TLS clients check:

- **IP addresses work.** When a client connects to an IP address, such as `https://192.168.1.20/`, the certificate names that address in an IP address entry. Clients match an IP address only against such an entry. Add the address as an SSL host to decrypt it.
- **A small clock difference is fine.** Every certificate, the CA included, is valid from two days before WePROXA made it. A phone, a VM restored from a snapshot, or a container whose clock runs behind still accepts it.
- **Host certificates are renewed early.** A host certificate lasts one day. WePROXA makes a new one after twelve hours, so a long session never reaches the expiry date.
- **Strict clients accept them.** Python 3.13 and later check certificates strictly by default. WePROXA's certificates include the fields those checks require.
- **Host certificates cannot sign.** Each host certificate can only identify a server.
- **The CA cannot make other CAs.** A CA made by WePROXA 3.12.0 or later can sign host certificates but no further CA, so a stolen key can do less harm. A CA made by an older version keeps working as before. [Regenerate it](/guide/guides/certificate-trust/#managing-the-certificate-lifecycle) to get this limit.

Very long host names still work. A host name longer than 64 characters is left out of the certificate's common name (an older name field with a length limit), and the certificate names the host in its alternative name entry, which is what clients check.

## HTTP/2 and WebSockets

Modern browsers and APIs often negotiate HTTP/2 over TLS. WePROXA advertises HTTP/2 and HTTP/1.1 to HTTPS clients, records the negotiated protocol in the request list, and uses HTTP/2 upstream connections when the origin supports them.

Cookie-heavy browser sessions are supported with a larger bounded HTTP/2 header limit. When HTTP/2 clients split `Cookie` headers and the origin is reached over HTTP/1.1, WePROXA combines them into a single `Cookie` header so session cookies keep working with servers that only read the first cookie field.

If the upstream server does not support HTTP/2, WePROXA falls back to HTTP/1.1 automatically. WebSocket-over-HTTP/2 handshakes are translated into the compatible upstream shape when needed, and successful WebSocket upgrades can be inspected in the [WebSocket Inspection](/guide/features/websocket-inspection/) Frames tab.

## Enabling HTTPS Interception

HTTPS interception works on a per-host basis. To start inspecting HTTPS traffic:

1. **Understand certificate trust** — on macOS, see [Certificate Trust](/guide/guides/certificate-trust/). On Windows, see [Windows HTTPS Certificate Setup](/guide/guides/windows-https-certificate-setup/). On Linux, see [Linux HTTPS Certificate Setup](/guide/guides/linux-https-certificate-setup/).
2. **Add SSL hosts** — add the hosts you want to inspect to the SSL Interception Hosts list. See [SSL Interception](/guide/guides/ssl-interception/) for the two ways to do this.

## Viewing HTTPS Traffic

HTTPS requests appear in the request list just like HTTP requests. You can:

- View full request and response headers
- Inspect decrypted request and response bodies
- See whether traffic used HTTP/1.1 or HTTP/2.0
- Inspect WebSocket frames for upgraded connections
- Set breakpoints on HTTPS requests
- Map HTTPS URLs to local files

## Troubleshooting

### Certificate errors in browser
Make sure the WePROXA CA certificate is trusted in your operating system's certificate store. On macOS, see [Certificate Trust](/guide/guides/certificate-trust/). On Windows, see [Windows HTTPS Certificate Setup](/guide/guides/windows-https-certificate-setup/). On Linux, see [Linux HTTPS Certificate Setup](/guide/guides/linux-https-certificate-setup/).

### Certificate errors for an IP address
WePROXA certificates for an IP address name that address in an IP address entry, which every client accepts. If a client still refuses the certificate, check that the address is in your SSL hosts and that the client trusts the WePROXA CA. A CA made with `weproxa-cli ca create --only-hosts` can never sign for an IP address. See [Use a CA You Keep](/guide/guides/headless-cli/#use-a-ca-you-keep).

### Certificate is not valid yet
The device's clock is probably more than two days behind. Set the date and time on the device, or turn on automatic time, then try again.

### TLS root compatibility
WePROXA includes fallback trust roots for newer Microsoft TLS roots, so upstream sites that rely on those roots continue to connect even before every platform trust store has caught up.

### Some apps ignore system proxy
Some applications use their own proxy settings or certificate stores. You may need to configure them manually to use the WePROXA proxy address.

### Certificate pinning
Apps with certificate pinning will reject WePROXA's generated certificates. This is a security feature of those apps and cannot be bypassed through WePROXA. If the pinned host is only being captured because of an app-wide SSL rule, add it to **TLS passthrough hosts** so the connection stays tunneled.
