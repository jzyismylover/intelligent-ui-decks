# Intelligent UI 多框架技术分享 PPT Spec

> change: intelligent-ui-decks
> version: v0.1
> status: frozen
> manifest: ./manifest.yaml

## 1. 背景与目标

### 1.1 背景
OpenAI 于 2026 年 12 月发布工程文章 *"How we built Intelligent UI in ChatGPT"*，阐述了模型回答从静态 Markdown 演进为可交互动态界面的完整架构。用户希望围绕该文章制作一份面向工程团队的技术分享 PPT，并参考此前对话提到的类 Slidev 路线，同时交付 4 套不同技术栈的成品供现场挑选，辅以通过 `cospan` 调用本地 `codex` CLI 生成的真实四态对比实验作为案例素材。

### 1.2 目标（GOAL-*）
- **GOAL-001**：在 13 页篇幅内清晰讲透三件事：① Intelligent UI 是什么；② 一条回答如何从模型输出变成可交互界面；③ 相对 Markdown、Raw HTML 与预置卡片好在哪里。
- **GOAL-002**：基于真实 `cospan -> codex` 四态生成实验产出可复核的对比数据与源码样本，并在 Web 演示中提供真实可交互复现。
- **GOAL-003**：以同一份内容基线交付 4 套风格鲜明、可独立运行也可统一浏览的候选 PPT（Slidev、Animotion 架构 Svelte 5、React + MDX、Marp含 PPTX 导出）及统一对比导航门户。

### 1.3 非目标
- 不复刻 ChatGPT 生产级服务端 AST 编译器或真实移动端原生 App。
- 不依赖付费云端 API 或编造伪造的 Codex 实测数据。
- 不制作传统手工 PowerPoint（仅由 Marp 自动导出 `.pptx` 作为副产物）。
- 不在本阶段引入 Typst/Quarto/Presenterm 等未在本机安装二进制的工具。

## 2. 用户故事与验收标准

### US-001 听众理解 Intelligent UI 三大核心命题
作为参与技术分享的工程师，我希望看到逻辑清晰、有真实代码示例和架构图支撑的 13 页演示，快速理解 Intelligent UI 的定义、流水线与取舍优势。

#### AC-001 统一 13 页内容覆盖与演讲备注
每套 PPT 均包含完整的 13 页结构（封面、议程、三大核心章节、四态对比、Codex 实测指标与代码对照、交互/多态演示、工程总结与 Q&A），并为每页提供中文演讲者备注。关联：`REQ-001`, `DEC-003`。

### US-002 演讲者展示真实 Codex 四态实测对比
作为演讲者，我希望展示由本地 `codex` CLI 针对同一场景真实生成的 Markdown / Raw HTML / 预置卡片 JSON / Intelligent UI 四份产出及量化指标，以增强技术说服力。

#### AC-002 Codex 实测产物真实且指标一致
`experiments/codex-intelligent-ui/` 保存 `cospan` 调用任务元数据、4 份原始未篡改产出文件及脚本计算出的 `results.json`（字符数、行数、字节数、估算 Token、交互性、定制对比能力、移动端原生适配、流式就绪度），且 `pnpm run verify:experiment` 校验通过。关联：`REQ-002`, `DEC-002`。

#### AC-003 交互式 Playground 实时响应用户操作
Slidev、Animotion 与 React + MDX 三套 Web 演示在第 12 页均提供真实可交互的 Tokyo vs. San Francisco 天气对比演示：支持 °C/°F 单位切换、1–5 天行程滑块联动重算温差与行李清单、以及 Cookie Stand 计数按钮（零网络请求、纯本地状态更新）；同时支持流式输出回放模拟。Marp 版在第 12 页展示清晰的多状态静态对照与 Web 交互版入口说明。关联：`REQ-003`, `DEC-002`。

### US-003 用户横向挑选 4 套类 Slidev 方案
作为 PPT 选型决策者，我希望在同一个本地服务下通过统一入口对比 4 套方案的技术栈、视觉风格、交互能力和导出格式，并一键打开每套演示。

#### AC-004 4 套候选演示各自展现招牌视觉与核心特性
Slidev 使用暗黑工程风 + Shiki Magic Move；Animotion 架构使用动效舞台风 + Reveal.js `data-auto-animate` 空间形变；React + MDX 使用 Swiss Light 工作室风 + MDX 内嵌组件与 `G`/`S` 快捷面板；Marp 使用暖色杂志风 + 同时导出可下载的 `intelligent-ui.pptx`。关联：`REQ-004`, `DEC-001`, `DEC-003`。

#### AC-005 统一对比门户与子路径构建可用
`pnpm run build` 成功构建全部 4 套 PPT 与根 `portal/` 并聚合至 `dist/`；`pnpm run verify:dist` 验证 `/`、`/slidev/`、`/animotion/`、`/react-mdx/`、`/marp/`、`/marp/intelligent-ui.pptx` 均返回 HTTP 200，HTML 与静态资源引用有效，且 `.pptx` 为合法 ZIP/OOXML 包（PK 头且体积 > 10 KB）。关联：`REQ-005`, `DEC-004`。

### US-004 契约化可复现交付
作为仓库维护者，我希望本项目具备清晰的 SDD 契约、工作区配置与一键验证脚本。

#### AC-006 一键验证与可维护性
`pnpm run verify:all`（含实验校验、全量构建、产物冒烟检查）退出码为 0，且 `.spec/intelligent-ui-decks/` 通过 `sdd-validate` 校验。关联：`REQ-006`, `NFR-001`。

## 3. 功能需求（REQ-*）
- **REQ-001**：维护唯一内容事实源 `content/outline.md`（13 页结构 + 演讲备注 + 引用真实 Codex 指标）。
- **REQ-002**：通过 `cospan` 调用本地 `codex` CLI（`--readonly`）对“东京 vs 旧金山 5 天天气对比 + °C/°F 切换 + 1–5 天行李清单”生成 4 种真实格式并计算对比指标。
- **REQ-003**：在 3 套支持运行时的 Web 演示中内嵌本地状态驱动的交互式 Playground（天气对比 + 流式模拟 + 饼干摊计数器），在 Marp 中呈现多状态视觉对照。
- **REQ-004**：实现 `decks/slidev`、`decks/animotion`、`decks/react-mdx`、`decks/marp` 4 套独立构建且各具视觉特色的演示工程。
- **REQ-005**：实现 `portal/` 统一对比导航页（展示 4 套方案卡片、Codex 实测指标表、快速选型指南与一键跳转/下载入口）及 `scripts/assemble-dist.mjs`、`scripts/serve-dist.mjs`。
- **REQ-006**：提供 `verify:experiment`、`verify:dist`、`verify:all` 自动化验证脚本。
- **REQ-007**：严格区分 OpenAI 文章已证实事实与工程示意图/本地模拟，不在文档或幻灯片中伪造未公开指标。

## 4. 非功能需求（NFR-*）
- **NFR-001（可复现性）**：仅依赖本机已安装的 Node 24 / pnpm / Chrome / codex，无需额外外部数据库或 API Key。
- **NFR-002（隔离与子路径）**：4 套子应用部署在 `/slidev/`、`/animotion/`、`/react-mdx/`、`/marp/` 下时无绝对路径资源 404，可独立开发调试。
- **NFR-003（可读性与视觉质感）**：16:9 演示画布内排版不重叠、文字对比度清晰、代码块语法高亮易读。
- **NFR-004（证据卫生）**：原始执行日志、构建产物 `dist/` 与 `node_modules/` 不提交至 Git；`.spec/` 核心契约保持受 Git 跟踪。

## 5. 关键决策（DEC-*）
- **DEC-001** (`accepted`)：制作 4 套 Web/Node 候选方案：Slidev 满血版、Animotion 架构（Svelte 5 + Reveal.js 6 + Tailwind v4）、React 19 + MDX、Marp（含 HTML + PPTX）。
- **DEC-002** (`accepted`)：通过 `cospan -> codex` 执行四态真实对比实验（东京 vs 旧金山天气对比 + °C/°F + 1–5 天行李清单），同时在 PPT 内嵌真实可交互复现。
- **DEC-003** (`accepted`)：受众定位为工程技术分享（13 页 + 中文演讲备注），每套框架展现自身招牌视觉与动效风格。
- **DEC-004** (`accepted`)：采用 SDD 端到端自动推进，构建根目录统一对比导航页 `portal/` 并聚合为 `pnpm preview` 一键预览。

## 6. 未决问题（Q-*）
当前无阻断性未决问题。

## 7. 变更记录
- `v0.1`（2026-12-22）：根据用户澄清答案冻结需求基线。
