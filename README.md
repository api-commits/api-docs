# Bit2Me API documentation (Mintlify)

Mintlify-powered developer docs for **Bit2Me Gateway**, **Embed**, and **Trading Spot**, with OpenAPI-vendored references.

## Prerequisites

- Node.js 18+
- npm 9+

## Local preview

```bash
cd api-docs
npm install
npm run docs:dev
```

This runs the Mintlify dev server (default `http://localhost:3000`).

## Refresh OpenAPI bundles

Public split specs can be refreshed from `api.bit2me.com`:

```bash
npm run sync:openapi
```

To also overwrite `openapi/gateway.json` from the network (use only when you intend to match the public bundle exactly):

```bash
BIT2ME_OVERWRITE_GATEWAY=1 npm run sync:openapi
```

To vendor a **reviewed** gateway export (recommended for production doc releases):

```bash
cp /path/to/gateway-export.json ./openapi/gateway.json
```

## Validate

```bash
npm run docs:validate
```

## Repository layout

| Path | Purpose |
|------|---------|
| `docs.json` | Mintlify configuration and navigation |
| `openapi/*.json` | Vendored OpenAPI 3.1 documents |
| `guides/*.mdx` | Long-form tutorials and operational notes |
| `concepts/*.mdx` | Foundational product concepts |
| `scripts/sync-openapi.mjs` | Download helper for split specs |

## Upstream sources

- OpenAPI: `https://api.bit2me.com/openapi.json` and sibling `/openapi/*.json` paths.
- Code samples: [bit2me-devs/trading-spot-samples](https://github.com/bit2me-devs/trading-spot-samples).

## Publishing to GitHub

This folder maps to [`api-commits/api-docs`](https://github.com/api-commits/api-docs).

If you already have a local git repository with branch **`mintlify-initial`** and remote **`origin`**, authenticate with GitHub (HTTPS PAT, `gh auth login`, or SSH) and run:

```bash
git push -u origin mintlify-initial
```

To add the remote from scratch:

```bash
git remote add origin https://github.com/api-commits/api-docs.git
# or: git remote add origin git@github.com:api-commits/api-docs.git
git push -u origin mintlify-initial
```

Then open a pull request into `main`, or merge according to your team policy.

### OpenAPI validation

Upstream Bit2Me OpenAPI files may not pass Mintlify’s strict schema checker. Use:

```bash
npm run docs:validate
```

which runs `mintlify validate --disable-openapi`. For full OpenAPI validation (may fail until upstream tightens schemas):

```bash
npm run docs:validate:strict
```

## Note on `crypto.json`

The public `openapi/crypto.json` duplicates the Gateway surface. It is omitted here to avoid double navigation; fetch it manually if you need a byte-for-byte comparison.
