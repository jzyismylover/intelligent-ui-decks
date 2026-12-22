# Survey Report: OpenAI Intelligent UI & Markdown 演示框架选型调研

> change: intelligent-ui-decks
> version: v0.1
> status: frozen
> manifest: ./manifest.yaml

## 1. 一手资料事实：OpenAI Intelligent UI

来源：OpenAI 工程博客 *"How we built Intelligent UI in ChatGPT"*（Andrew Chen & Ethan Kay，2026-12-18，https://openai.com/index/how-we-built-intelligent-ui/）。

| 维度 | 已核实事实 | 置信度 |
| --- | --- | --- |
| 演进背景 | ChatGPT 早期四年主要依赖 Markdown（Token 高效、流式友好），但难以承载滑块、图表、表单与定制化并排对比等交互界面 | 高 |
| 替代方案局限 | **Raw HTML**：表达力最强，但布局/样式 Token 膨胀、首屏可交互慢、移动端 WebView 体验生硬且偶发崩溃；**预置卡片（Prebuilt Cards）**：响应快且精致，但过于刚性，例如对比两城天气只能并排贴两张独立卡片，无法为亿级查询穷举组合界面 | 高 |
| 新响应格式 | 类似 **MDX 的混合格式**：Markdown 文本 + 受限 JSX 原语 + 轻量 React 风格 JavaScript（如 `useState`、事件回调）；代表示例为 Cookie Stand Calculator（`<button onClick={() => setN(n + 1)}>Sell a cookie</button>`） | 高 |
| 设计系统与训练 | 模型使用受限原语而非任意 `div`/`span` 与内联 CSS；设计系统提供开箱即用的美观默认值，让后训练重心聚焦于 **Judgment（何时用 UI、用什么结构）** 而非像素微调 | 高 |
| 三层执行栈 | ① **服务端流式编译器**：边生成边解析 AST/IR，输出可执行 JS 程序与结构化 JSON 数据，支持回答未结束时即可渲染和交互；② **客户端沙箱运行时**：隔离执行模型生成逻辑，本地状态更新零 LLM 往返；③ **平台原生渲染器**：映射到 Web / iOS / Android 原生组件，规避移动端 WebView | 高 |
| 性能与安全 | 早期压测中服务端 CPU 开销翻倍（>+100%），团队借助 **Codex** 进行剖析并实施数十项优化，上线时降至 **低个位数百分比**；执行环境经过自动化红队测试（防 Prompt Injection 与数据外泄 Exfiltration） | 高 |

> **说明**：文中未公开的内部编译器语言名、具体 AST 节点字段与沙箱引擎选型（如 QuickJS/Hermes）仅作为工程类比讨论，不作为 OpenAI 官方已确认实现细节陈述。

## 2. 四套候选演示技术栈调研（本机 npm / 环境实测）

环境基线：macOS，`node v24.0.0`，`pnpm v11.20.0`，已安装 `/Users/mrj/.local/bin/codex`、`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome` 与 `/Users/mrj/.cospan/repo/bin/cospan.mjs`。

| 候选目录 | 技术栈 | 最新核实版本 / 发现 | 选型与避坑决策 |
| --- | --- | --- | --- |
| `decks/slidev` | Vue 3 + Slidev + UnoCSS + Shiki Magic Move | `@slidev/cli@53.5.2` | 采用官方 `@slidev/cli` + 自定义 Obsidian Technical Editorial 暗色主题与 Vue 交互组件，使用 `--base /slidev/` 构建 |
| `decks/animotion` | Svelte 5 + Reveal.js 6 + Tailwind v4 + Vite | `@animotion/core@1.0.2` 锁定过期 `tailwindcss@4.0.0-alpha.15`；`2.0.0-next.8` 为预发布且强拉 `playwright` + `ffmpeg-static` + SvelteKit | **避坑**：不直接依赖 `@animotion/core`，而是在 Vite 上用稳定版 `svelte@^5` + `reveal.js@^6.0.2` + `tailwindcss@^4` 按 Animotion 架构复现 `<Presentation>`、`<Slide>`、`<Transition>` 与 `data-auto-animate` 空间形变动效 |
| `decks/react-mdx` | React 19 + MDX + Vite + Tailwind v4 | `@mdx-js/rollup@3.1.1` | Markdown-first `slides.mdx` 直接内嵌 React 交互组件（呼应 Intelligent UI 的 Markdown+JSX 范式），自研轻量键盘翻页、网格总览（`G`）与演讲备注抽屉（`S`） |
| `decks/marp` | Marp CLI + 纯 Markdown + 自定义 CSS 主题 | `@marp-team/marp-cli@4.5.1` | 自定义 `editorial.css` 杂志风主题，同步导出 `dist/index.html` 与 `dist/intelligent-ui.pptx`（复用本机 Chrome） |

## 3. 对 Design 的约束输入

1. 所有演示页面均围绕同一份 13 页工程大纲（`content/outline.md`）与同一份真实 Codex 实验数据（`experiments/codex-intelligent-ui/results.json`），避免不同框架展示不同数据导致横向比较失真。
2. 各框架允许并鼓励展示各自招牌视觉风格与动效上限（Obsidian 暗黑工程风 / Kinetic 动效舞台 / Swiss Light 编辑工作室 / Warm Editorial 杂志风）。
3. 统一通过根 `portal/` 与 `scripts/assemble-dist.mjs` 聚合至 `dist/`，所有子应用必须正确设置子路径 `base`（`/slidev/`、`/animotion/`、`/react-mdx/`、`/marp/`）。
