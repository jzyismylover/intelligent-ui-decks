# Intelligent UI 多框架技术分享 PPT Roadmap

> change: intelligent-ui-decks
> version: v0.1
> status: frozen
> manifest: ./manifest.yaml
> work_items: ./work-items.yaml

## 阶段概览

- **当前生命周期**：`ready_to_archive`（待用户最终验收与归档授权）
- **执行模式**：`autopilot`（`workspace_isolation: in_place`）
- **事实源**：`work-items.yaml`
- **最终评审报告**：`reviews/final-review.md`

| Phase | 标题 | 依赖 | 状态 | 覆盖 AC |
| --- | --- | --- | --- | --- |
| 1 | Codex 四态真实对比实验与统一内容基线 | - | 已完成 | `AC-001`, `AC-002` |
| 2 | 构建 Slidev 满血版与 Animotion 架构版（Svelte 5） | 1 | 已完成 | `AC-001`, `AC-003`, `AC-004` |
| 3 | 构建 React + MDX 版与 Marp（HTML + PPTX）版 | 1 | 已完成 | `AC-001`, `AC-003`, `AC-004` |
| 4 | 统一对比导航门户与聚合预览体系 | 2, 3 | 已完成 | `AC-005`, `AC-006` |
| 5 | 浏览器端到端抽检与 SDD 评审收尾 | 4 | 已完成 | `AC-003`, `AC-005`, `AC-006` |

## 任务清单

- [x] `WORK-P1-001` 通过 cospan 调用本地 codex 生成四态真实产出与 metrics
- [x] `WORK-P1-002` 编写统一 13 页技术分享大纲与演讲者备注 `content/outline.md`
- [x] `WORK-P2-001` 实现 Slidev 满血版（Obsidian 暗黑风 + Shiki Magic Move + Vue Playground）
- [x] `WORK-P2-002` 实现 Animotion 架构版（Svelte 5 + Reveal.js 6 + auto-animate + Runes Demo）
- [x] `WORK-P3-001` 实现 React 19 + MDX 版（Swiss Light 风 + 内嵌交互组件 + G/S 快捷面板）
- [x] `WORK-P3-002` 实现 Marp 版（Warm Editorial 杂志风 + HTML 与 PPTX 双导出）
- [x] `WORK-P4-001` 实现统一对比导航门户 `portal/`
- [x] `WORK-P4-002` 实现 dist 聚合、本地预览服务器与全链路校验脚本
- [x] `WORK-P5-001` 浏览器端到端抽检、双轴评审与 SDD 校验收尾
