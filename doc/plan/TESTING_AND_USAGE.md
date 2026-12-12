# KolmoPDF 客户端安装与使用

准备 Node.js 20+ 和 [KolmoPDF API Key](https://www.kolmopdf.com/api-keys)。在启动客户端的私有环境中设置 `KOLMOPDF_API_KEY`。下列方式任选一种。

## 独立 Skill

Claude Code、Codex CLI 和 Cursor Agent 均可使用：

```sh
npx skills add komoai2026/kolmopdf-skill
```

选择目标客户端和安装范围。保留 `SKILL.md`、`references/` 和完整的 `scripts/`。Skill 可以直接调用 Jobs API，无需另装 MCP。手动安装时复制完整的 `codex-skill/kolmopdf/` 到客户端技能目录。

## Claude Code 插件

```text
/plugin marketplace add komoai2026/claude-plugin
/plugin install kolmopdf@kolmopdf
```

插件包含 Skill、MCP 配置和 `/kolmopdf:balance`、`/kolmopdf:parse`、`/kolmopdf:translate`、`/kolmopdf:convert` 四个命令。

## 独立 MCP

在支持 stdio 的客户端配置 `npx -y @kolmopdf/mcp-server`，见 [JSON 配置与环境变量](../../packages/mcp-server/README.md)。文件路径必须能从运行 MCP 的机器访问。Codex 的可选 MCP 配置示例：

```toml
[mcp_servers.kolmopdf]
command = "npx"
args = ["-y", "@kolmopdf/mcp-server"]
env_vars = ["KOLMOPDF_API_KEY"]
```

## 确认安装

重启或刷新目标客户端。调用 `kolmopdf_check_balance` 或运行 `node "<HELPER_PATH>" balance`，其中 `<HELPER_PATH>` 为已安装的 `scripts/jobs.mjs` 绝对路径。查询余额不消耗处理积分。认证成功后按[路由与费用规则](../../plugins/kolmopdf/skills/kolmopdf/SKILL.md)处理文档。

- 找不到 `npx`：检查客户端进程的 PATH。macOS 可用 `command -v npx` 找出绝对路径。Finder/Dock 启动的应用不继承另一个终端设置的变量。
- 401：检查客户端是否读到 Key。402：检查账户余额和单 Key 限额。一次性充值入口为 [Credits](https://www.kolmopdf.com/credits)。
- 上传中断：保留上传 ID 和相同的输入参数。已有 `job_…` 时，使用 `kolmopdf_get_task_status` 或 `node "<HELPER_PATH>" status "job_…"` 查询，下载使用原任务的 `/download` 接口。
- 默认输出目录为 `~/kolmopdf-output/<task_id>/`。Word 文件使用 ZIP 容器，保留 `.docx` 后缀。遇到问题时记录平台、客户端版本、`node --version`、MCP `--version` 和脱敏后的错误，不附凭证或用户文档。
