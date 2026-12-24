# 四框架技术分享 PPT 与对比门户视觉审美深度精修 Design

> change: visual-aesthetic-polish
> version: v0.1
> status: frozen
> manifest: ./manifest.yaml

## 1. 当前契约摘要

- **核心变更**：在不改变 13 页统一大纲（`S01..S13`）、真实 Codex 实验数据与 6 条静态挂载路由的前提下，重构 `portal/` 与 `decks/{slidev,animotion,react-mdx,marp}` 的视觉设计系统、非对称幻灯片版式、5 组核心定制矢量 SVG 图解、等比缩放 16:9 舞台与无障碍微排版细节。
- **受影响模块**：`AGENTS.md`、`portal/src/`、`decks/slidev/`、`decks/animotion/src/`、`decks/react-mdx/src/`、`decks/marp/`。
- **关键接口**：`API-001`（`results.json` 只读基准契约）、`API-002`（统一子路径与返回门户链接契约 `/`, `/slidev/`, `/animotion/`, `/react-mdx/`, `/marp/`, `/marp/intelligent-ui.pptx`）、`API-003`（`SlideDeck` 等比缩放舞台与定制 SVG 图解组件契约）。
- **核心不变量**：`CON-001`（实验数据零改动）、`CON-002`（13 页内容与中文备注同源对齐）、`CON-003`（全站零 Emoji UI 图标与 WCAG AA 对比度）、`CON-004`（色彩角色锁定：单主色 + 灰阶 + 真实语义红绿）、`CON-005`（桌面端 16:9 画布零内部溢出/重叠 + `tabular-nums`）、`CON-006`（单文件 `<= 500` 行且 Marp 同步导出合法 `.pptx`）。
- **失败路径**：`FP-001`（字体 CDN 不可达导致中文或标题排版崩坏）、`FP-002`（16:9 固定舞台在矮视口或窄屏下裁切/溢出）、`FP-003`（Marp 内联 SVG 在 `--pptx` 导出时尺寸坍塌或越界）、`FP-004`（子路径返回门户链接或静态资源 404）。
- **非目标**：不新增后端接口，不重跑 Codex 实验，不引入庞大的第三方图标/图表包。
- **未决问题**：无（`DEC-004`, `DEC-005` 为合理假设决策，在最终交付供用户异步确认）。
- **关联 ID**：`GOAL-001..003`, `REQ-001..006`, `NFR-001..004`, `DEC-001..005`, `AC-001..005`。

## 2. 技术选型与视觉设计系统（Design Read & Tokens）

> **Design Read**：`Reading this as: Experience — Consumption & Persuade (4 distinct 16:9 presentation stages) + Operate/Persuade hybrid (comparison portal) for engineering audiences on Web/Marp stacks, with 4 bespoke editorial/architectural design languages, leaning toward Tailwind CSS / UnoCSS / Marp CSS custom properties.`

| 表面模块 | 审美预设（Preset） | 字体配对（Display / Body / Mono + CJK） | 色彩角色锁定（Ground / Ink / Primary Accent） | 核心视觉与交互升级点 |
| --- | --- | --- | --- | --- |
| `portal/` | Quiet Utilitarian Minimalist | `Plus Jakarta Sans` + `Instrument Serif` (italic) / `JetBrains Mono` / `PingFang SC` | `#09090B` / `#111114` · `#F4F4F5` · Ice `#38BDF8` | 4 套 16:9 微缩舞台头图、SVG 状态徽章、原始代码抽屉切换、`tabular-nums` 指标表 |
| `decks/slidev` | Obsidian Technical Blueprint | `Syne` + `Plus Jakarta Sans` / `JetBrains Mono` / `PingFang SC` | `#060911` / `#0D1322` · `#F1F5F9` · Cyan `#38BDF8` | 7:5 蓝图封面、气泡解剖组件、流式时间轴/沙箱/CPU SVG 组件、ChatGPT 气泡态 Playground |
| `decks/animotion` | Kinetic Editorial Stage | `Bricolage Grotesque` / `JetBrains Mono` / `PingFang SC` | `#070812` / `#101326` · `#F8FAFC` · Iris `#818CF8` | 模块化舞台图解组件、`data-auto-animate` 空间形变锚点、纵向时间轴目录、轨道式流水线 |
| `decks/react-mdx` | Swiss International Grid | `Archivo` + `Newsreader` (serif) / `JetBrains Mono` / `PingFang SC` | `#F5F3EC` / `#FFFDF9` · `#121211` · Cobalt `#1E40AF` (Datum `#DC2626`) | `ResizeObserver` `1280×720` 等比缩放 16:9 舞台、瑞士细线网格构图、工程图纸风 SVG |
| `decks/marp` | Warm Print Monograph | `Fraunces` + `Newsreader` / `Plus Jakarta Sans` / `Noto Sans SC` | `#FAF6EE` / `#FFFDF8` · `#1C1714` · Terracotta `#B84A27` (Teal `#1F5A60`) | 书籍封面双栏、杂志目录页、显式 `viewBox` 内联 SVG 图解（直通 HTML 与 `.pptx`） |

## 3. 架构与数据流

渲染、缩放与视觉 QA 校验的跨模块交互时序图：

```mermaid
sequenceDiagram
    participant User as 浏览器 / 演讲者
    participant Server as serve-dist.mjs (API-002)
    participant Portal as portal/ 对比门户
    participant Deck as 4 套 PPT 舞台 (API-003)
    participant Exp as results.json (API-001)

    User->>Server: GET /
    Server-->>Portal: 返回极简工作室门户 + 4 套微缩 16:9 预览
    Exp-->>Portal: 注入真实四态指标与代码样本 (CON-001)
    User->>Portal: 点击方案卡片或切换代码样本 Tab
    Portal->>Server: 跳转 /slidev/ | /animotion/ | /react-mdx/ | /marp/
    alt 请求未知静态资源或越界路径
        Server-->>User: FP-004 拦截路径穿越 (403/404) 或 /slidev/* SPA 回退
    else 正常进入 16:9 演示舞台
        Server-->>Deck: 加载主题字体回退栈 + 定制矢量 SVG + 16:9 画布
        Deck->>Deck: ResizeObserver 计算缩放系数 / 响应 prefers-reduced-motion
        User->>Deck: 操作 S05 流水线 / S12 Playground / 点击「← 门户」
        Deck-->>User: 零 LLM 往返即时刷新本地状态 (tabular-nums)
    end
```

关联契约：`REQ-001`, `REQ-004`, `REQ-005`, `API-001..003`, `CON-001`, `CON-005`, `FP-004`。

## 4. 数据模型与生命周期

```mermaid
erDiagram
    EXPERIMENT_BENCHMARK ||--|{ FORMAT_RECORD : provides
    OUTLINE_SPEC ||--|{ SLIDE_BLUEPRINT : structures
    THEME_TOKEN_SET ||--|| DECK_SURFACE : styles
    DECK_SURFACE ||--|{ SLIDE_BLUEPRINT : implements
    SLIDE_BLUEPRINT ||--o{ SVG_SCHEMATIC : embeds
    PORTAL_CARD ||--|| DECK_SURFACE : previews

    EXPERIMENT_BENCHMARK {
        string jobId PK "DATA-001 codex-261221172020-b2ab1e"
        int durationSec
        string scenario
    }
    FORMAT_RECORD {
        string key PK "DATA-002 markdown|prebuilt_card_json|raw_html|intelligent_ui"
        int chars
        int lines
        int approxTokens
        string snippet
    }
    SLIDE_BLUEPRINT {
        string slideId PK "DATA-003 S01..S13"
        string layoutPattern "hero_split|editorial_index|anatomy_split|timeline_race|bento_metrics|playground"
        string speakerNotes
    }
    SVG_SCHEMATIC {
        string diagramId PK "DATA-004 cover_blueprint|bubble_anatomy|stream_race|sandbox_rings|cpu_drop"
        string viewBox "固定显式宽高比防止 PPTX 坍塌"
    }
    THEME_TOKEN_SET {
        string surfaceId PK "portal|slidev|animotion|react-mdx|marp"
        string primaryAccent
        string displayFont
        boolean tabularNums
    }
    PORTAL_CARD {
        string slug PK
        string launchHref
        string previewTheme
    }
```

> 注：`EXPERIMENT_BENCHMARK`、`FORMAT_RECORD`、`SLIDE_BLUEPRINT` 对应仓库持久化文件；`THEME_TOKEN_SET`、`SVG_SCHEMATIC`、`PORTAL_CARD` 为各前端包的静态组件/样式模型，运行时无服务端数据库。

## 5. 模块职责、接口与不变量

### 5.1 模块职责与关键接口
- **`API-001`（实验数据只读接口）**：`portal/src/App.tsx` 直接导入 `experiments/codex-intelligent-ui/results.json`（含 `metrics`、`qualitative` 与 `snippet`），在门户新增「四态真实代码片段速览」交互面板，所有数字与 4 套 PPT 第 10–11 页保持 100% 同源。
- **`API-002`（跨应用导航与路由接口）**：
  - 根门户 `/` 提供一键进入 `/slidev/`、`/animotion/`、`/react-mdx/`、`/marp/` 及下载 `/marp/intelligent-ui.pptx`。
  - 3 套 Web SPA 演示（Slidev / Animotion / React-MDX）在舞台角落或顶栏提供非侵入式 `<a href="/">← 门户</a>` 导航链接，不遮挡幻灯片正文。
- **`API-003`（定制 SVG 图解与 16:9 舞台接口）**：
  - `decks/slidev/components/VisualSchematics.vue`（封装封面蓝图、气泡解剖、流式竞速、沙箱环、CPU 降本 5 组 SVG，通过 `variant` 属性按页渲染，保持 `slides.md` 简洁 `<= 500` 行）。
  - `decks/animotion/src/lib/components/StageVisuals.svelte`（封装 Kinetic Iris 风格 5 组 SVG 图解与状态徽章，保持 `App.svelte <= 500` 行）。
  - `decks/react-mdx/src/components/SwissDiagrams.tsx`（封装瑞士工程图纸风 5 组 SVG 图解与状态图标）+ `SlideDeck.tsx`（桌面端 `>= 768px` 基于容器尺寸动态计算 `scale = Math.min(availW / 1280, availH / 720)` 实现零滚动条 16:9 等比舞台；`< 768px` 自动回退流式卡片布局）。
  - `decks/marp/slides.md` + `themes/editorial.css`（使用显式 `viewBox` 与固定像素高度的内联 `<svg>` 绘制核心图解，保证无外部脚本依赖即可在 Chrome `--pptx` 渲染下生成高清矢量页面）。

### 5.2 核心不变量（CON-*）
- **`CON-001`**：`experiments/codex-intelligent-ui/` 下所有文件字节级保持不变，`pnpm run verify:experiment` 必过。
- **`CON-002`**：4 套演示严格维持 13 页（`S01..S13`）及每页中文演讲备注，页序与核心论点同源。
- **`CON-003`**：UI 源码与渲染画面零 Emoji 功能图标，正文对比度 `>= 4.5:1`（大标题 `>= 3:1`），交互边框对比度 `>= 3:1`，好坏状态均带图标 + 文本双线索。
- **`CON-004`**：消除同屏多色彩虹卡片；每套主题严格锁定 1 个主强调色 + 中性层级，仅在表达真实正负语义（如 Raw HTML 膨胀 vs Intelligent UI 精简、CPU `>+100%` vs `低个位数%`）时使用红绿对比。
- **`CON-005`**：在 `1280×720` / `1440×900` 桌面视口下，4 套 16:9 幻灯片无文字重叠、无越界裁切、无卡片内滚动条；所有数字指标与表格列应用 `tabular-nums`。
- **`CON-006`**：所有修改/新增源码文件行数 `<= 500` 行，符合 `AGENTS.md` Quality Profile。

## 6. 关键流程与失败路径

```mermaid
flowchart TD
    A[加载字体、主题 Token 与定制 SVG 图解] --> B{Google Fonts CDN 可达?}
    B -->|否| FP1[FP-001: 自动回退本地 PingFang SC / Noto Sans SC / ui-monospace，保持字号行高稳定不撑破容器]
    B -->|是| C[渲染门户与 4 套 16:9 演示舞台]
    C --> D{视口宽度 >= 768px?}
    D -->|是| E[1280x720 固定 16:9 画布等比缩放居中，锁定 overflow:hidden 防内部滚动]
    D -->|否| FP2[FP-002: React-MDX 与 Portal 切换窄屏自适应单列/流式容错，防止横向溢出]
    E --> F[执行 Marp HTML + PPTX 构建]
    F --> G{内联 SVG 显式声明 viewBox 与 height?}
    G -->|否| FP3[FP-003: PPTX 图形坍塌或撑爆单页 -> 强制固定 SVG max-height 与 viewBox 并复验]
    G -->|是| H[assemble-dist + verify:all + 浏览器截图五轴视觉 QA]
    H --> I{五轴得分均 >= 4/5 且 0 P0?}
    I -->|否| FP4[FP-004/QA: 定位重叠、对比度或折行缺陷，在 2 轮预算内修复重验]
    I -->|是| J[双轴代码评审、SDD 清理校验与本地 Commit]
```

## 7. 配置、安全与错误处理

- **静态资源与离线韧性**：Google Fonts `@import` 之后均配置完整的 macOS / Windows / Linux 中英文系统字体栈（`'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', system-ui, sans-serif` 与 `ui-monospace, 'SFMono-Regular', monospace`），即使离线演示也不会退化为宋体或破坏等宽对齐。
- **无障碍与动效安全**：在全局 CSS 中提供 `@media (prefers-reduced-motion: reduce)` 规则，自动折叠脉冲与位移过渡；所有交互按钮具备 `:focus-visible` 高对比焦点环与 `cursor: pointer`。
- **路径与安全边界**：沿用 `scripts/serve-dist.mjs` 的 `127.0.0.1` 绑定与 `path.resolve` 目录穿越拦截，不引入任何远程外链图片或第三方追踪脚本。

## 8. 决策落点与影响范围

- `DEC-001` → `portal/src/*`, `decks/{slidev,animotion,react-mdx,marp}/*`
- `DEC-002` → 5 组定制矢量 SVG 图解组件 + 非对称版式重构（保持 13 页）
- `DEC-003` / `DEC-004` → `.spec/visual-aesthetic-polish/*`, `AGENTS.md`
- `DEC-005` → 5 套 CSS 字体配对、`tabular-nums` 与中文排版规则

## 9. 后续阶段

1. **Phase 1**：对比门户 `portal/` 极简工作室重构 + `decks/slidev` 暗黑工程蓝图精修（含定制 SVG 组件与 Playground 升级）。
2. **Phase 2**：`decks/animotion` 动效舞台精修 + `decks/react-mdx` 等比 16:9 瑞士网格舞台重构 + `decks/marp` 暖调印刷专著与 PPTX 内联 SVG 精修。
3. **Phase 3**：全量聚合构建、浏览器子代理多视口截图五轴视觉 QA 闭环、独立双轴评审、过程清理与本地提交。
