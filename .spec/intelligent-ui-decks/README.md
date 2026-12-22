# Intelligent UI 多框架技术分享 PPT 与 Codex 实测对比

> change: `intelligent-ui-decks` · 状态：`ready_to_archive` · 模式：`standard / autopilot` · 评审：`passed`

## 阅读顺序

1. [00_survey_report.md](./00_survey_report.md) — OpenAI 文章一手事实与 4 套框架 npm 调研
2. [01_spec.md](./01_spec.md) — 产品目标、用户故事、验收标准与已确认决策
3. [02_design.md](./02_design.md) — 架构、时序图、流程图、ER 图与不变量
4. [03_tests.md](./03_tests.md) — 测试矩阵与端到端验证策略
5. [04_roadmap.md](./04_roadmap.md) — Phase / WORK 实施路线图（全部完成）
6. `reviews/final-review.md` — 最终双轴评审与浏览器 QA 修复闭环
7. [manifest.yaml](./manifest.yaml) / [work-items.yaml](./work-items.yaml) — 机器状态事实源

## 关键决策

- `DEC-001`：4 套候选 PPT（Slidev 满血版、Animotion 架构 Svelte 5、React 19 + MDX、Marp 含 PPTX）。
- `DEC-002`：通过 `cospan -> codex` 执行真实四态对比实验（东京 vs 旧金山天气对比 + °C/°F + 1–5 天行李清单）。
- `DEC-003`：13 页工程技术分享 + 各框架招牌视觉风格 + 中文演讲备注。
- `DEC-004`：端到端自动推进并交付根路径统一对比门户 `portal/`。
