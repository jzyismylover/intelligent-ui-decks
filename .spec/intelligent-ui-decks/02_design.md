# Intelligent UI 多框架技术分享 PPT Design

> change: intelligent-ui-decks
> version: v0.1
> status: frozen
> manifest: ./manifest.yaml

## 1. 当前契约摘要

- **核心变更**：在空仓库中搭建 pnpm monorepo，包含 1 份真实 Codex 四态实验数据、1 份统一 13 页内容大纲、4 套独立构建且各具视觉风格的候选 PPT（Slidev / Animotion-Svelte 5 / React-MDX / Marp）、1 个统一对比门户 `portal/`，以及装配、预览与校验脚本。
- **受影响模块**：`experiments/codex-intelligent-ui/`、`content/`、`decks/{slidev,animotion,react-mdx,marp}/`、`portal/`、`scripts/`。
- **关键接口**：`API-001`（`results.json` 指标契约）、`API-002`（子应用统一挂载路由 `/`, `/slidev/`, `/animotion/`, `/react-mdx/`, `/marp/`）、`API-003`（`pnpm run verify:all` 验证入口）。
- **核心不变量**：`CON-001`（四态实验零伪造）、`CON-002`（四套 PPT 内容与数据同源）、`CON-003`（子路径资源无 404）、`CON-004`（不引入过期 `@animotion/core` 预发布包）、`CON-005`（Marp 同步输出 HTML 与有效 PPTX）。
- **失败路径**：`FP-001`（`cospan -> codex` 失败或返回非 JSON）、`FP-002`（子应用 `base` 配置错导致资源 404）、`FP-003`（Marp `--pptx` 缺浏览器二进制）、`FP-004`（16:9 画布内容溢出或运行时 JS 报错）。
- **非目标**：不实现真实 LLM 在线调用或服务端生产编译器。
- **关联 ID**：`GOAL-001..003`, `REQ-001..007`, `NFR-001..004`, `DEC-001..004`, `AC-001..006`。

## 2. 技术选型与约束

| 模块 | 核心依赖 | 视觉风格与招牌特性 | 构建输出 |
| --- | --- | --- | --- |
| `decks/slidev` | `@slidev/cli@^53.5.2`, Vue 3, UnoCSS | Obsidian Technical Editorial（暗黑工程风）、Shiki Magic Move、Vue 交互组件 | `decks/slidev/dist/` (`base: /slidev/`) |
| `decks/animotion` | `svelte@^5`, `@sveltejs/vite-plugin-svelte`, `reveal.js@^6`, `tailwindcss@^4`, Vite | Kinetic Dark Stage（动效舞台风）、Animotion 风格组件封装、`data-auto-animate` 空间形变、Svelte 5 Runes 交互 | `decks/animotion/dist/` (`base: /animotion/`) |
| `decks/react-mdx` | `react@^19`, `@mdx-js/rollup@^3.1.1`, `tailwindcss@^4`, Vite | Modern Swiss Light（暖白工程工作室）、MDX 内嵌 JSX 组件、`G` 总览网格、`S` 备注抽屉 | `decks/react-mdx/dist/` (`base: /react-mdx/`) |
| `decks/marp` | `@marp-team/marp-cli@^4.5.1` + 自定义 CSS | Warm Editorial Magazine（暖色杂志排版）、纯 Markdown、HTML + PPTX 双输出 | `decks/marp/dist/{index.html,intelligent-ui.pptx}` |
| `portal/` | `react@^19`, `tailwindcss@^4`, Vite | 统一对比导航门户，直接引用 `experiments/codex-intelligent-ui/results.json` | `portal/dist/` (`base: /`) |

> **避坑说明（`CON-004`）**：`@animotion/core@1.0.2` 锁定 `tailwindcss@4.0.0-alpha.15`，`2.0.0-next.8` 强依赖 `playwright` + `ffmpeg-static` + SvelteKit。因此 `decks/animotion` 直接基于稳定 Svelte 5 + Reveal.js 6 + Tailwind v4 实现等价 `<Presentation>`、`<Slide>`、`<Transition>` 演示原语，兼顾零冗余依赖与完整动效体验。

## 3. 架构与数据流

```mermaid
sequenceDiagram
    participant Host as 主控 Agent
    participant Cospan as cospan CLI
    participant Codex as 本地 codex CLI
    participant Exp as experiments/results.json
    participant Decks as 4 套 PPT 工程
    participant Portal as portal/ 对比门户
    participant Dist as dist/ 统一站点

    Host->>Cospan: send --to codex --readonly (四态 Prompt)
    Cospan->>Codex: 执行代码/格式生成
    Codex-->>Cospan: 返回 JSON（markdown / raw_html / prebuilt_card_json / intelligent_ui）
    Cospan-->>Host: wait 完成并返回原始文本
    Host->>Exp: 落盘 raw/* 并计算客观指标 results.json
    Exp->>Decks: 统一数据/片段引用 (API-001)
    Exp->>Portal: 渲染实测基准表 (API-001)
    Decks->>Dist: assemble-dist.mjs 聚合 /slidev/ /animotion/ /react-mdx/ /marp/ (API-002)
    Portal->>Dist: 复制到根路径 /
```

对应契约：`REQ-002`, `REQ-004`, `REQ-005`, `API-001`, `API-002`, `CON-001`, `CON-002`。

演讲主题（Intelligent UI 内部链路）时序图（同步沉淀至 4 套 PPT 第 5 页）：

```mermaid
sequenceDiagram
    participant Model as ChatGPT Model
    participant Compiler as Server-Side Compiler
    participant Sandbox as Client Sandbox Runtime
    participant Native as Native UI Renderer
    participant User as User

    Model->>Compiler: 流式输出 Markdown + JSX + useState
    Compiler->>Sandbox: 增量编译 AST/IR → JS 程序 + JSON
    Sandbox->>Native: 映射受限原语到平台原生组件
    Native-->>User: 回答尚未结束即可交互
    User->>Native: 点击 Toggle / 拖动 Slider / Sell a cookie
    Native->>Sandbox: 触发本地事件回调
    Sandbox-->>Native: 即时重算状态并刷新 UI（零 LLM 往返）
```

对应契约：`REQ-001`, `REQ-003`, `GOAL-001`。

## 4. 数据模型与生命周期

```mermaid
erDiagram
    EXPERIMENT_META ||--|{ FORMAT_RESULT : contains
    FORMAT_RESULT ||--|| RAW_ARTIFACT : backed_by
    CONTENT_OUTLINE ||--|{ SLIDE_SPEC : defines
    CONTENT_OUTLINE }o--|| EXPERIMENT_META : references
    DECK_PACKAGE ||--|{ SLIDE_SPEC : renders
    DECK_PACKAGE }o--|| PORTAL_ENTRY : listed_in

    EXPERIMENT_META {
        string jobId PK "DATA-001 cospan任务ID"
        string executedAt
        string tool
        string scenario
    }
    FORMAT_RESULT {
        string formatKey PK "DATA-002 markdown|raw_html|prebuilt_card_json|intelligent_ui"
        int chars
        int lines
        int bytes
        int approxTokens
        boolean supportsLocalInteractivity
        boolean supportsBespokeComparison
        string mobileNativeFit
        boolean streamingReady
    }
    RAW_ARTIFACT {
        string path PK "DATA-003 experiments/codex-intelligent-ui/raw/*"
        string formatKey FK
    }
    SLIDE_SPEC {
        string slideId PK "DATA-004 S01..S13"
        string title
        string section
        string speakerNotes
    }
    DECK_PACKAGE {
        string slug PK "slidev|animotion|react-mdx|marp"
        string basePath
        string themeStyle
        string[] exports
    }
    PORTAL_ENTRY {
        string slug PK
        string launchUrl
        string downloadUrl
    }
```

> 注：`EXPERIMENT_META`、`FORMAT_RESULT`、`RAW_ARTIFACT`、`SLIDE_SPEC` 以仓库静态文件持久化；`PORTAL_ENTRY` 为前端展示配置视图。

## 5. 模块职责、接口与不变量

- `API-001`（`experiments/codex-intelligent-ui/results.json`）：导出 `{ meta, formats: { markdown, raw_html, prebuilt_card_json, intelligent_ui } }`，每项含 `rawPath`, `label`, `metrics`, `qualitative`, `snippet`。
- `API-002`（统一路由契约）：
  - `/` → `portal/dist/`
  - `/slidev/` → `decks/slidev/dist/`
  - `/animotion/` → `decks/animotion/dist/`
  - `/react-mdx/` → `decks/react-mdx/dist/`
  - `/marp/` → `decks/marp/dist/index.html`
  - `/marp/intelligent-ui.pptx` → `decks/marp/dist/intelligent-ui.pptx`
- `API-003`（脚本契约）：`scripts/verify-experiment.mjs`、`scripts/assemble-dist.mjs`、`scripts/serve-dist.mjs`、`scripts/verify-dist.mjs`。
- `CON-001`：所有 `raw/*` 文件必须来自真实 `cospan -> codex` 响应，禁止手工伪造指标。
- `CON-002`：4 套 PPT 共享 13 页大纲（`S01..S13`）与 `results.json` 数据口径。
- `CON-003`：各子应用 `base` 必须与挂载子路径严格一致。
- `CON-004`：`decks/animotion` 不依赖预发布/过期 alpha `@animotion/core`。
- `CON-005`：Marp 构建必须同时产出 HTML 与有效 OOXML `.pptx`。

## 6. 关键流程与失败路径

```mermaid
flowchart TD
    A[准备 Prompt 并调用 cospan->codex] --> B{返回有效 JSON 且含 4 个 key?}
    B -->|否| FP1[FP-001: 阻断实验并如实报告解析/工具错误]
    B -->|是| C[落盘 raw/* 并计算客观指标 results.json]
    C --> D[编写 content/outline.md]
    D --> E[构建 4 套 PPT + portal]
    E --> F{Marp --pptx Chrome 可用?}
    F -->|否| FP3[FP-003: 指定 CHROME_PATH 或报告环境阻断]
    F -->|是| G[assemble-dist.mjs 聚合 dist/]
    G --> H{verify-dist 检查 6 路由与资源 200?}
    H -->|否| FP2[FP-002: 修复 base 路径或资源打包]
    H -->|是| I{浏览器抽检无控制台错误/溢出?}
    I -->|否| FP4[FP-004: 修正样式/脚本并重新构建]
    I -->|是| J[SDD 收尾校验与 Commit]
```

## 7. 配置、安全与错误处理

- `scripts/serve-dist.mjs` 仅绑定本地 `127.0.0.1`（或默认 `PORT=4173`），规范化请求路径防止目录穿越（`path.resolve` 必须位于 `dist/` 内）。
- 不在仓库或产物中写入任何密钥或个人 Token。
- `cospan` 调用全程使用 `--readonly`，不让外部子进程修改工作区。

## 8. 决策落点与影响范围

- `DEC-001` → `decks/slidev`, `decks/animotion`, `decks/react-mdx`, `decks/marp`
- `DEC-002` → `experiments/codex-intelligent-ui/`, 第 10–12 页
- `DEC-003` → `content/outline.md`, 4 套差异化视觉主题
- `DEC-004` → `portal/`, `scripts/`, 根 `package.json`
