# 四框架技术分享 PPT 与对比门户视觉审美深度精修 Roadmap

> change: `visual-aesthetic-polish`
> version: `v0.1`
> status: `frozen`
> lifecycle: `verifying`
> execution: `autopilot` (`in_place`)

## 当前状态与阻断项

- **当前阶段**：Phase 1–3 全部实现与浏览器五轴视觉 QA 已完成，进入双轴代码评审与收尾校验
- **阻断项**：无
- **下一步**：完成独立 Standards / Spec 双轴评审、过程清理与本地提交

---

## Phase 1 · 对比门户极简工作室重构与 Slidev 暗黑工程蓝图精修

- **目标**：消除 `portal/` 与 `decks/slidev` 的彩虹卡片、Emoji 图标与通用模板感，植入微缩 16:9 舞台预览、定制 SVG 架构图解、展示字体与原生气泡态 Playground。
- **覆盖 AC**：`AC-001`, `AC-002`, `AC-003`, `AC-004`
- **适用层**：`frontend`
- **依赖**：无
- **WORK 清单**：
  - [x] `WORK-P1-001`：重构 `portal/` 极简工作室界面（4 套 16:9 微缩预览 + SVG 状态徽章 + 代码样本切换 + `tabular-nums`）
  - [x] `WORK-P1-002`：重构 `decks/slidev` 暗黑工程蓝图（`Syne` 字体 + 5 组定制 SVG 组件 + 非对称版式 + 原生气泡态 Playground）
- **退出条件**：`CHECK-P1-BUILD` 已通过（`exit 0`）。

---

## Phase 2 · Animotion 动效舞台、React-MDX 等比 16:9 瑞士网格与 Marp 印刷专著精修

- **目标**：完成其余 3 套候选演示的非对称版式重构、定制矢量 SVG 图解、React-MDX `1280×720` 等比缩放舞台及 Marp HTML+PPTX 双端高清矢量输出。
- **覆盖 AC**：`AC-002`, `AC-003`, `AC-004`, `AC-005`
- **适用层**：`frontend`, `docs`
- **依赖**：Phase 1
- **WORK 清单**：
  - [x] `WORK-P2-001`：重构 `decks/animotion` 动效舞台（`Bricolage Grotesque` 字体 + `StageVisuals` SVG 组件 + 纵向时间轴与空间形变精修）
  - [x] `WORK-P2-002`：重构 `decks/react-mdx` 瑞士国际主义网格（`1280×720` 等比缩放舞台 + `SwissDiagrams` SVG + `env.d.ts` 类型修复）
  - [x] `WORK-P2-003`：重构 `decks/marp` 暖调印刷专著（`Fraunces`/`Newsreader` 杂志排版 + 显式 `viewBox` 内联 SVG 直通 HTML 与 PPTX）
- **退出条件**：`CHECK-P2-BUILD` 已通过（`exit 0`）。

---

## Phase 3 · 全量聚合冒烟、浏览器多视口五轴视觉 QA 与双轴评审收尾

- **目标**：聚合 `dist/` 站点并通过 6 路由冒烟检查，基于真实浏览器截图完成五轴视觉审美与交互验收，执行独立双轴评审与 SDD 清理校验。
- **覆盖 AC**：`AC-001`, `AC-003`, `AC-004`, `AC-005`
- **适用层**：`frontend`, `cli`, `docs`
- **依赖**：Phase 2
- **WORK 清单**：
  - [x] `WORK-P3-001`：全量聚合构建、浏览器截图五轴视觉 QA 闭环与独立双轴代码评审
- **退出条件**：`CHECK-P3-VERIFY` 与浏览器多视口五轴视觉 QA（5 套表面全部 `25/25`）已通过。

---

## 最终人工体验与归档入口

- **技术放行状态**：已通过（`verify:all` + 五轴视觉 QA 全部 `5/5`）
- **人工验收状态**：`pending`（待用户运行 `pnpm preview` 体验并确认是否归档）
