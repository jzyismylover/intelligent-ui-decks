# 四框架技术分享 PPT 与对比门户视觉审美深度精修

> change: `visual-aesthetic-polish` · 关联：`follows intelligent-ui-decks` · 状态：`verifying` · 模式：`standard / autopilot (in_place)` · 评审：`passed (awaiting_confirmation)`

## 目标摘要

在保持真实 `Codex CLI` 四态实验指标零篡改的前提下，完成对比门户 `portal/` 与 4 套候选演示（Slidev / Animotion / React-MDX / Marp）的视觉审美深度重构与 `REV-001`（commit `ff80b2c`）口语化 14 页（`S01..S14`）追修：新增真实四态渲染对比 PNG、修复 Slidev 封面与 S02/S06/S08/S09 布局缺陷、并将流式边界拆分为两页直观互动演示（S11 状态保持 + S12 骨架占位）。

## 当前状态

| 维度 | 状态 |
| --- | --- |
| 生命周期 / 当前 Phase | `verifying` / Phase 3（全部 6 个 `WORK-*` 已完成） |
| 文档档位 / 执行模式 | `standard` / `autopilot` (`workspace_isolation: in_place`) |
| 技术放行 | `PASSED`（`quality_gate.py --stage final` + 浏览器五轴视觉 QA 全部 `25/25`） |
| 双轴评审 / 最终人工验收 | Standards `PASSED` & Spec `PASSED` / `awaiting_confirmation`（待用户预览确认归档） |

## 阅读顺序

1. [01_spec.md](./01_spec.md) — 视觉审美痛点、目标、验收标准（`AC-001..005`）与关键决策（`DEC-001..005`）
2. [02_design.md](./02_design.md) — 四套美学 Token 矩阵、时序图、ER 图、失败路径（`FP-001..004`）与不变量（`CON-001..006`）
3. [03_tests.md](./03_tests.md) — 构建门禁、静态审美断言与浏览器五轴视觉 QA 矩阵（`TEST-001..004`, `E2E-001..002`）
4. [04_roadmap.md](./04_roadmap.md) — Phase 1–3 完成路线图
5. [revisions.yaml](./revisions.yaml) — `REV-001` 修订账本（commit `ff80b2c`，14 页口语化重构与修复验证记录）
6. [reviews/final-review.md](./reviews/final-review.md) — 独立 Standards/Spec 双轴评审、`REV-001` 追修评审与 56 页包围盒视觉 QA 报告
7. [reviews/screenshots/](./reviews/screenshots/) — 15 张已验收关键页面截图证据（覆盖 Portal 与 4 套演示核心改动页）
8. [manifest.yaml](./manifest.yaml) / [work-items.yaml](./work-items.yaml) — 机器状态事实源
