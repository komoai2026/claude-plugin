# KolmoPDF plugin, Skill and MCP server

[![npm version](https://img.shields.io/npm/v/@kolmopdf/mcp-server)](https://www.npmjs.com/package/@kolmopdf/mcp-server)
[![GitHub release](https://img.shields.io/github/v/release/komoai2026/claude-plugin)](https://github.com/komoai2026/claude-plugin/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D20-brightgreen)](https://nodejs.org)

High-fidelity PDF→Markdown parsing, layout-preserving PDF translation, and Markdown→DOCX/HTML/PDF/LaTeX conversion — delivered as a Claude Code plugin, a Codex CLI / Cursor skill, and a standalone MCP server.

## Install (Claude Code)

Adding a marketplace and installing a plugin are separate steps:

```text
/plugin marketplace add komoai2026/claude-plugin
/plugin install kolmopdf@kolmopdf
```

Set `KOLMOPDF_API_KEY` in the environment that launches Claude Code, then restart it:

```bash
export KOLMOPDF_API_KEY=sk-xxxxxxxxxxxxxxxx
claude
```

On macOS, a variable exported in Terminal is inherited only by apps started from that shell. IDE and Claude Desktop sessions launched from Finder/Dock need the key in their private MCP settings or launch environment. If a GUI client cannot find `npx`, run `command -v npx` and use that absolute path in its MCP config.

[Client setup and troubleshooting](doc/plan/TESTING_AND_USAGE.md)

The standalone skill is also available from [`komoai2026/kolmopdf-skill`](https://github.com/komoai2026/kolmopdf-skill).

## Usage

Ask for PDF conversion, translation, reading, summaries, paper analysis, or Q&A in ordinary language. Conversion tasks use KolmoPDF. Reading tasks reuse adequate text or offer high-fidelity parsing with a cost estimate before uploading.

See [SKILL.md](plugins/kolmopdf/skills/kolmopdf/SKILL.md) for routing and cost rules.

### Without MCP

```bash
npx skills add komoai2026/kolmopdf-skill
```

Configure `KOLMOPDF_API_KEY` in the agent's launch environment. The standalone skill includes a zero-dependency Node.js Jobs API helper, so macOS does not need `jq`, GNU `timeout`, or Homebrew coreutils; MCP remains optional. See the [skill instructions](plugins/kolmopdf/skills/kolmopdf/SKILL.md) and [chain recipes](plugins/kolmopdf/skills/kolmopdf/references/chain-recipes.md).

## Tools

| Tool | Capability |
| --- | --- |
| `kolmopdf_parse_pdf` | PDF → Markdown (optional translation) |
| `kolmopdf_translate_pdf` | Layout-preserving PDF translation |
| `kolmopdf_convert_markdown` | Markdown → DOCX / HTML / PDF / LaTeX |
| `kolmopdf_estimate_cost` | Pre-flight credit estimate |
| `kolmopdf_check_balance` | Current credit balance |
| `kolmopdf_get_task_status` | Check a submitted job by ID |

## Requirements

- Node.js ≥ 20
- KolmoPDF account ([sign up](https://www.kolmopdf.com)); a subscription is not required
- API key from [API Management](https://www.kolmopdf.com/api-keys): Free, PAYG, Go, and Plus support one key; Pro supports up to ten
- Sufficient processing credits; Web, API, and MCP share the same balance. [One-time credits](https://www.kolmopdf.com/credits) are available without subscribing.

## Repository layout

| Path | Contents |
| --- | --- |
| `packages/mcp-server` | `@kolmopdf/mcp-server` (MCP server) |
| `plugins/kolmopdf` | Claude Code plugin (skill, commands, manifest) |
| `.claude-plugin/marketplace.json` | Marketplace entry |
| `codex-skill/kolmopdf` | Codex CLI / Cursor skill mirror |
| `doc/` | [Development](doc/plan/DEVELOPMENT.md), [routing](doc/ROUTING.md) and [distribution](doc/plan/DISTRIBUTION.md) |

For direct integrations, see the [Jobs API guide](https://www.kolmopdf.com/api-docs).

## Development

```bash
corepack enable pnpm
pnpm install
pnpm lint
pnpm typecheck
pnpm test:unit
pnpm build
```

## License

[MIT](LICENSE)
