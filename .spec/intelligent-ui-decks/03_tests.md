# Intelligent UI 多框架技术分享 PPT Test Strategy

> change: intelligent-ui-decks
> version: v0.1
> status: frozen
> manifest: ./manifest.yaml

## 1. 测试清单与追踪矩阵

| ID | 关联契约 | 层级 | 覆盖场景与失败路径 | 验证命令 / 方式 |
| --- | --- | --- | --- | --- |
| `TEST-001` | `AC-002`, `REQ-002`, `CON-001` | unit / contract | 校验 `results.json` schema、4 份 raw 文件非空、指标数值与真实文件字节/行数一致；失败路径：缺文件/指标失真即退出非 0 | `pnpm run verify:experiment` |
| `TEST-002` | `AC-001`, `REQ-001`, `CON-002` | contract | 校验 `content/outline.md` 覆盖 `S01..S13` 且 4 套 PPT 均具备 13 页内容与备注 | 静态检查脚本 / 评审核对 |
| `TEST-003` | `AC-004`, `REQ-004`, `CON-004` | integration | 分别构建 `slidev`、`animotion`、`react-mdx` 均 exits 0，产物 HTML 内资源路径包含对应子路径前缀 | `pnpm run build:slidev && pnpm run build:animotion && pnpm run build:react-mdx` |
| `TEST-004` | `AC-004`, `CON-005` | integration | 构建 `marp` 生成 HTML 与合法 `.pptx`（PK ZIP 头且 >10 KB）；失败路径：缺 Chrome 或输出损坏即报错 | `pnpm run build:marp && pnpm run verify:dist` |
| `TEST-005` | `AC-005`, `REQ-005`, `CON-003` | smoke | 启动本地临时 HTTP 服务，校验 `/`、`/slidev/`、`/animotion/`、`/react-mdx/`、`/marp/`、`/marp/intelligent-ui.pptx` 均 200 且核心引用资源可达；校验路径穿越返回 403/404 | `pnpm run verify:dist` |
| `TEST-006` | `AC-006`, `NFR-004` | contract | 校验 `.spec/intelligent-ui-decks` 结构、依赖、版本基线及 `.gitignore` 未忽略 `.spec/` | `python3 /Users/mrj/.agents/skills/sdd-validate/scripts/validate.py .spec/intelligent-ui-decks` |
| `E2E-001` | `AC-003`, `AC-005`, `FP-004` | ui | 使用浏览器子代理打开统一预览站点各页面，验证门户跳转、3 套交互 Playground（Toggle °C/°F、Slider 1–5 天、Cookie 计数）无白屏与报错 | `browser` subagent 抽检或人工验证 |
| `E2E-002` | `AC-005`, `NFR-002`, `FP-002` | integration | 一键全流程 `pnpm run verify:all`（含实验校验 → 全量构建 → 聚合 → HTTP 冒烟校验）全绿 | `pnpm run verify:all` |

## 2. 边界与不测范围

- **真实依赖**：真实 `codex` CLI 生成、`marp-cli` + 本机 Chrome 导出 `.pptx`、真实 Vite/Slidev 构建产物与真实 HTTP 响应。
- **不测范围**：不测试 ChatGPT 线上真实服务、不测试 Windows/Linux 跨平台构建、不对 `.pptx` 进行 Microsoft PowerPoint 桌面软件像素级比对。
