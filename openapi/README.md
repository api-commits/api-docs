# Vendored OpenAPI files

| File | Description |
|------|-------------|
| `gateway.json` | Main Bit2Me Gateway REST API (`https://gateway.bit2me.com`). Replace with your reviewed export when preparing a release. |
| `embed.json` | Embed product REST surface. |
| `trading-spot-rest.json` | Trading Spot REST (`/v1/trading/...`). |
| `trading-spot-websockets.json` | Trading Spot WebSocket protocol (prose; empty `paths`). |
| `money-flow.json` | Diagram-first money flow explainer (empty `paths`). |

The public site also hosts `openapi/crypto.json`, which duplicates the Gateway bundle; it is intentionally omitted here.

Refresh commands: see [Syncing OpenAPI files](/guides/openapi-sync).
