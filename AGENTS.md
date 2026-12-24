# AGENTS.md — Engineering & Visual Craft Guidelines

## Coding Standards

1. **同源内容与真实实验数据**：所有演示文稿（`decks/*`）与对比门户（`portal/`）必须严格对齐 `content/outline.md` 的 13 页叙事结构与 `experiments/codex-intelligent-ui/results.json` 的真实指标，严禁伪造或篡改实验数字。
2. **视觉审美与反模板化（Anti-AI-Slop）**：
   - 严禁在 Web UI、对比表格或门户中使用 Emoji（如 `✅`、`❌`）充当功能状态图标；统一使用语义化矢量 SVG 图标并搭配文字或无障碍标签（不单靠颜色传递状态，符合 WCAG 1.4.1）。
   - 每套演示坚持克制的色彩角色锁定（1 个主导品牌强调色 + 中性灰阶层级 + 仅用于真实好坏对比的语义色），避免同屏无意义的彩虹色块堆砌。
   - 所有数字指标、Token 计数、百分比与对比表格列必须启用 `font-variant-numeric: tabular-nums` 等宽数字对齐。
   - 保持 16:9 演示舞台比例与防溢出边界，支持 `prefers-reduced-motion` 无障碍动效降级。
3. **模块化与代码卫生**：
   - 复杂 SVG 架构图解、交互沙箱与播放器壳层应拆分为职责单一的组件文件，单个源码或幻灯片文件控制在 500 行以内。
   - TypeScript / React / Vue / Svelte 组件禁止无理由 `any`、未处理的 Promise、残留调试 `console.log`（`scripts/*.mjs` CLI 构建与校验脚本除外）及无关联 issue 的 `TODO`。
4. **子路径部署安全**：4 套子演示的静态资源路径必须严格匹配 `/slidev/`、`/animotion/`、`/react-mdx/`、`/marp/` 子路径前缀，本地静态服务必须保留路径穿越防护。

## SDD Quality Profile

```yaml
schema_version: 1
gates:
  - id: experiment_integrity
    cmd: pnpm run verify:experiment
    stages: [work, phase, final]
  - id: typecheck
    cmd: pnpm --filter @zy-slidev/portal exec tsc --noEmit && pnpm --filter @zy-slidev/deck-react-mdx exec tsc --noEmit
    stages: [work, phase, final]
  - id: full_build_and_smoke
    cmd: pnpm run verify:all
    stages: [phase, final]
    timeout_sec: 600
e2e:
  ui: pnpm run preview
  non_ui: pnpm run verify:all
style:
  rules_doc: AGENTS.md#coding-standards
  limits: { max_file_lines: 500, max_function_lines: 80, max_params: 4 }
  forbid:
    - "无理由 any"
    - "未处理的 Promise"
    - "前端组件残留 console.log"
    - "UI 界面使用 Emoji 充当功能图标"
    - "没有关联 issue 的 TODO"
commit:
  convention: conventional
```
