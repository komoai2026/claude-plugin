# KolmoPDF 客户端发布

| 分发渠道 | 来源 | 需要更新的内容 |
| --- | --- | --- |
| Claude Code 插件 | `plugins/kolmopdf/` | 插件清单、命令、Skill、`.mcp.json` 固定的 MCP 版本 |
| Marketplace | `.claude-plugin/marketplace.json` | 插件条目与版本 |
| npm | `packages/mcp-server/` | `@kolmopdf/mcp-server` 的代码、包清单和包内 README |
| Codex / Cursor | `codex-skill/kolmopdf/` | 与插件内 `skills/kolmopdf/` 同步整个目录 |
| [独立 Skill](https://github.com/komoai2026/kolmopdf-skill) | 独立仓库 | `SKILL.md`、`references/`、`scripts/jobs.mjs` 和 `scripts/jobs-upload.mjs` |
| [官网安装指引](https://www.kolmopdf.com/agent-setup/SKILL.md) | KolmoPDF Web | 入口、安装命令和认证说明 |

## 选择发布范围

- 仅修改网站说明或仓库开发文档，更新对应仓库即可。
- 修改 Skill 路由、参数表或 helper 时同步插件、Codex/Cursor 镜像与独立仓库。`jobs-upload.mjs` 也随 MCP 打包，协议变更须检查三份实现。
- 修改 MCP 工具或运行逻辑时发布新 npm 版本，并更新插件的固定引用。仅发布 npm 不会改变已固定版本的插件。

## 发布顺序

1. 对齐根 `package.json`、MCP 包、插件清单、marketplace 条目和 `.mcp.json`。维护 [CHANGELOG](../../CHANGELOG.md)，核对[开发检查](DEVELOPMENT.md)及 CI 的平台、插件与镜像结果。
2. 经发布授权后，使用与清单一致的 `vX.Y.Z` 标签或手动触发 `.github/workflows/release.yml`。工作流创建 GitHub Release，核对版本、构建，并通过 npm Trusted Publishing 发布 MCP 包。
3. 分别核对 [GitHub Release](https://github.com/komoai2026/claude-plugin/releases) 和 [npm 版本](https://www.npmjs.com/package/@kolmopdf/mcp-server)。独立 Skill 有自己的主干、CI 和发布标签。
4. 安装验证按[客户端使用说明](TESTING_AND_USAGE.md)操作。只确认配置时查询余额即可。
