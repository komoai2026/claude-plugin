# KolmoPDF 客户端开发

[仓库入口](../../README.md) · [客户端配置](TESTING_AND_USAGE.md) · [发布](DISTRIBUTION.md)

## 请求链路

插件通过 `.mcp.json` 启动本地 stdio 服务。`packages/mcp-server/src/index.ts` 注册六个工具，`tools/` 定义各自的输入与返回值。`config.ts` 从进程环境读取配置，首次调用需要认证的工具时检查 Key。配置项见 [MCP README](../../packages/mcp-server/README.md)。

没有 MCP 时，Skill 用 `scripts/jobs.mjs` 调用同一套 [Jobs API](https://www.kolmopdf.com/api-docs)。命令与 MCP 字段见[参数表](../../plugins/kolmopdf/skills/kolmopdf/references/parameter-glossary.md)。

| 环节 | MCP 实现 | 约定 |
| --- | --- | --- |
| 预估 | `pages.ts`、`tools/estimate-cost.ts` | 本地读页数，查询可用余额。读取失败时费用未知，不按零页估算 |
| 提交 | `client.ts`、`jobs-upload.mjs` | 小文件发送 multipart；超过 2 MiB 时初始化上传会话，按服务端块大小上传并提交 |
| 进度 | `polling.ts`、`progress.ts` | 区分等待、处理中和终态。客户端等待超时后按原任务 ID 查询 |
| 下载 | `output.ts`、`sniff.ts`、`extract.ts` | 文件位于输出根目录内。依据成品类型处理 ZIP、PDF 和 DOCX，正文与阅读辅助文件分开 |
| 错误 | `errors.ts` | 区分 API 和客户端错误，保留可用于继续查询的任务标识，隐藏密钥 |

## 本地检查

仓库使用 Node.js 20+ 和 `package.json` 指定的 pnpm 版本。

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test:unit
pnpm build
node --test tests/skill-helper.test.mjs
node packages/mcp-server/dist/index.js --version
```

修改路由或费用说明时对照[路由场景](../ROUTING.md)。修改上传时检查三种操作的提交、同 ID 续传和受理后的查询。真实文档集成测试会使用账户积分，和本地单测分开运行。
