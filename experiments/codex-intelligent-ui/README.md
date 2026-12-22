# Codex CLI 四态对比实验报告

- **执行链路**：`cospan -> codex`（`model=gpt-6.2-sol`, `effort=high`, `readonly`, 耗时 `177.5s`）
- **Job ID**：`codex-261221172020-b2ab1e`
- **Session ID**：`01a2999e-5644-7fb1-8002-be3f88f4e241`
- **测试场景**：5-day weather comparison: Tokyo vs. San Francisco + °C/°F toggle + 1-5 day interactive packing checklist

## 实测指标汇总

| 格式 | 字符数 (chars) | 行数 (lines) | 字节 (bytes) | 估算 Token (~chars/4) | 本地交互 | 定制对比 | 移动端原生适配 | 流式就绪 |
| --- | ---: | ---: | ---: | ---: | :---: | :---: | --- | :---: |
| Markdown | 1940 | 52 | 2034 | ~485 | ❌ | ✅ | 高（纯文本/基础表格） | ✅ |
| Raw HTML + CSS + JS | 9786 | 185 | 9822 | ~2447 | ✅ | ✅ | 低（需 WebView，体验割裂易卡顿） | ❌ |
| 预置卡片 JSON（Prebuilt Cards） | 2407 | 106 | 2407 | ~602 | ❌ | ❌ | 高（原生卡片组件） | ✅ |
| Intelligent UI（MDX + JSX + useState） | 6827 | 191 | 6871 | ~1707 | ✅ | ✅ | 高（映射平台原生组件） | ✅ |

## 原始产出文件

- **Markdown**：[`experiments/codex-intelligent-ui/raw/markdown.md`](../../experiments/codex-intelligent-ui/raw/markdown.md)
- **Raw HTML + CSS + JS**：[`experiments/codex-intelligent-ui/raw/raw.html`](../../experiments/codex-intelligent-ui/raw/raw.html)
- **预置卡片 JSON（Prebuilt Cards）**：[`experiments/codex-intelligent-ui/raw/prebuilt-card.json`](../../experiments/codex-intelligent-ui/raw/prebuilt-card.json)
- **Intelligent UI（MDX + JSX + useState）**：[`experiments/codex-intelligent-ui/raw/intelligent-ui.mdx`](../../experiments/codex-intelligent-ui/raw/intelligent-ui.mdx)

> 说明：`approxTokens` 为按 `Math.ceil(chars / 4)` 的工程估算值，用于横向比较体积数量级，不代表特定 Tokenizer 的精确计费值。
