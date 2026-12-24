# 四框架技术分享 PPT 与对比门户视觉审美深度精修 Tests

> change: visual-aesthetic-polish
> version: v0.1
> status: frozen
> manifest: ./manifest.yaml

## 1. 测试与验证总览

本项目的交付形态为静态前端单页门户、4 套 Web/HTML 演示应用与 Marp `.pptx` 归档包。验证体系采用「**确定性构建与契约脚本检查 + TypeScript 类型检查 + 真实浏览器多页面渲染截图与交互 E2E 抽检**」三层组合：

| ID | 层级 (`layer`) | 类型 (`kind`) | 关联契约 | 验证目标与覆盖边界 |
| --- | --- | --- | --- | --- |
| `TEST-001` | `unit` | `contract` | `AC-001`, `CON-001`, `API-001` | `verify:experiment` 校验真实四态文件与 `results.json` 未被篡改；源码扫描确认 `portal/` 与 `decks/` 零 Emoji 功能图标（无 `✅`/`❌`）且单文件 `<= 500` 行 (`CON-003`, `CON-006`)。 |
| `TEST-002` | `integration` | `integration` | `AC-001..004`, `CON-002`, `CON-004` | `portal` 与 `decks/slidev` 构建成功（`tsc --noEmit` + `build:portal` + `build:slidev`），验证 `/slidev/` 子路径前缀、13 页结构与定制 SVG 图解挂载。 |
| `TEST-003` | `integration` | `integration` | `AC-002..005`, `CON-005`, `CON-006` | `decks/animotion`、`decks/react-mdx`（含 `tsc --noEmit`）与 `decks/marp` 构建成功，Marp 同步产出有效 `index.html` 与 `intelligent-ui.pptx`（PK 头且 `> 10 KB`，覆盖失败路径 `FP-003`）。 |
| `TEST-004` | `integration` | `smoke` | `AC-005`, `API-002`, `FP-004` | `pnpm run verify:all` 验证全量聚合 `dist/` 后 6 个核心路由 HTTP 200、静态资源 200、`/slidev/12` SPA 回退 200 及 `/../../etc/passwd` 路径穿越 403/404 拦截。 |
| `E2E-001` | `ui` | `e2e` | `AC-001..005`, `NFR-001`, `NFR-002`, `FP-002` | 启动本地 `serve-dist.mjs`，由浏览器代理在桌面 `1280×720`（及门户/React-MDX 窄屏视口）真实访问 `/`、`/slidev/`、`/animotion/`、`/react-mdx/`、`/marp/`：抽检封面、架构图解页、基准表页与第 12 页交互沙箱，核验零控制台错误、零文字重叠/溢出，并按五轴视觉 QA 量表逐项打分（每轴 `>= 4/5`，`0` P0）。 |
| `E2E-002` | `ui` | `e2e` | `AC-004`, `AC-005`, `API-002`, `API-003` | 浏览器实测第 12 页交互闭环（切换 `°C` → `°F`、点击 Cookie Stand 计数、流式回放按钮）与「← 门户」返回导航跳转 `/` 成功（覆盖跨应用跳转失败路径）。 |

## 2. 测试接缝、真实依赖与不测范围

- **真实依赖**：Node.js 24、pnpm 工作区包、Vite 6、Slidev 53.5、Reveal.js 6、React 19、Svelte 5、Marp CLI + 本机 Google Chrome（用于 `--pptx` 渲染）及内置浏览器子代理。
- **零 Mock 原则**：构建产物、HTTP 路由冒烟与浏览器视觉渲染均基于真实 `dist/` 聚合站点运行，不使用 Mock DOM 代替真实 16:9 视口布局测量。
- **不测范围**：不测试离线拔网线下的 Google Fonts CDN 超时延迟本身（通过 CSS 字体栈回退在样式层静态保障 `FP-001`）；不在 PowerPoint 桌面原生客户端内做自动化 UI 点击（通过 OOXML ZIP 结构校验与 Marp 同源 HTML/Chrome 渲染截图保障 `FP-003`）。

## 3. 执行命令汇总

```bash
# WORK 级快速门禁（实验数据契约 + TypeScript 类型检查）
python3 /Users/mrj/.agents/skills/sdd-validate/scripts/quality_gate.py run --stage work

# 源码卫生静态断言（零 Emoji 状态图标 + 单文件行数 <= 500）
node -e '
import("node:fs").then(fs => {
  const files = [
    "portal/src/App.tsx",
    "decks/slidev/slides.md",
    "decks/animotion/src/App.svelte",
    "decks/react-mdx/src/slides.mdx",
    "decks/marp/slides.md"
  ];
  for (const f of files) {
    const txt = fs.readFileSync(f, "utf8");
    const lines = txt.split("\n").length;
    if (lines > 500) throw new Error(`${f} exceeds 500 lines: ${lines}`);
    if (/[✅❌]/.test(txt)) throw new Error(`${f} still contains emoji status icons`);
  }
  console.log("STATIC_CRAFT_CHECKS_OK");
});
'

# Phase / Final 级全量构建与路由冒烟门禁
python3 /Users/mrj/.agents/skills/sdd-validate/scripts/quality_gate.py run --stage final

# SDD 契约完整性校验
python3 /Users/mrj/.agents/skills/sdd-validate/scripts/validate.py .spec/visual-aesthetic-polish
```
