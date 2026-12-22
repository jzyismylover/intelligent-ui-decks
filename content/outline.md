# Intelligent UI 技术分享统一内容大纲（S01–S13）

> 本文档为 4 套候选 PPT（Slidev / Animotion-Svelte 5 / React+MDX / Marp）的唯一内容事实源。
> 参考文章：OpenAI — [*How we built Intelligent UI in ChatGPT*](https://openai.com/index/how-we-built-intelligent-ui/)（Andrew Chen & Ethan Kay，2026-12-18）
> 实测数据来源：[`experiments/codex-intelligent-ui/results.json`](../experiments/codex-intelligent-ui/results.json)（Job `codex-261221172020-b2ab1e`）

---

## S01 · 封面：How OpenAI Built Intelligent UI
- **副标题**：当 LLM 的回答不再止于 Markdown：从流式文本到原生可交互界面
- **标签**：Tech Talk · Engineering Architecture · Codex 实测对比
- **演讲备注**：今天我们拆解 OpenAI 刚刚发布的工程文章《How we built Intelligent UI in ChatGPT》，用约 20 分钟讲清三件事：它是什么、一条回答怎样变成可交互界面，以及它为什么比 Markdown、Raw HTML 和预置卡片更适合 AI 对话产品。

## S02 · 议程：今天要讲清的三件事
1. **Intelligent UI 是什么**：为什么回答开始同时包含 Content + Interface？
2. **从模型输出到可交互界面**：Markdown+JSX 流式编译、客户端沙箱、平台原生渲染的全链路。
3. **相对传统方案好在哪里**：与 Markdown / Raw HTML / 预置卡片的四维横评 + 本机 Codex CLI 真实对比实验。
- **演讲备注**：文章最精彩的地方不是炫酷 UI，而是一个克制的工程取舍：如何在“表达力”“Token 效率”“流式速度”和“移动端原生质感”四个维度里同时拿到高分。

## S03 · Part 1：Intelligent UI 是什么
- **核心定义**：让模型在单条回答中**按需决策**——简单问答继续输出 Markdown 文本；面对比较、测算、筛选、配置等任务时，直接生成任务专属的轻量交互微应用。
- **三大原则**：
  - **Content + Interface 一体**：模型不仅决定“说什么”，也决定“怎么呈现”。
  - **按需触发（Judgment）**：不是每条回答都硬塞卡片，保持对话信噪比。
  - **内联且原生**：直接嵌入气泡中，拥有一致的设计系统与原生手势。
- **演讲备注**：过去的 ChatGPT 只能输出文字表格，或者靠工程师硬编码几张天气/股票卡片。Intelligent UI 把“选组件、搭布局、连状态”的能力交给了模型，但把视觉默认值和安全边界牢牢留在系统里。

## S04 · 核心格式：为什么是 Markdown + JSX + 轻量 JS
- **设计直觉**：不从零发明私有协议，而是复用模型预训练最熟悉的 **MDX 风格语法**（Markdown + 受限 JSX 原语 + `useState`/回调）。
- **OpenAI 文章经典示例（Cookie Stand Calculator）**：
  ```jsx
  ## Cookie Stand Calculator
  const [n, setN] = useState(10);
  Total Revenue: ${n * 2}
  <button onClick={() => setN(n + 1)}>Sell a cookie</button>
  ```
- **关键约束**：模型使用 `<Card>`、`<Grid>`、`<Slider>`、`<Table>` 等**受限原语**而非任意 `div`/`span` 与内联 CSS；设计系统提供美观默认值，后训练才能把预算花在 **Judgment** 而非像素微调上。
- **演讲备注**：这里有个很反直觉但非常正确的决定：限制模型的自由度反而提升了输出质量和稳定性。就像给前端同学一套成熟的设计系统，大家才能专注业务交互而不是调 margin。

## S05 · Part 2：端到端流水线全景（4 个阶段）
1. **Model Output（推理层）**：流式输出 Markdown + 受限 JSX + 轻量状态代码。
2. **Server-Side Compiler（服务端编译层）**：边收 token 边做增量 AST/IR 编译，产出可执行 JS 程序 + 结构化 JSON。
3. **Client Sandbox Runtime（客户端沙箱）**：隔离执行本地状态逻辑（零 LLM 往返）。
4. **Platform-Native Renderer（平台原生渲染）**：映射为 Web / iOS / Android 原生组件。
- **演讲备注**：整条链路的核心目标是兼顾“聊天流式速度”和“迷你应用交互性”。用户不需要等所有 token 输出完才看到界面，也不用每点一次按钮就再请求一次大模型。

## S06 · 深潜 ①：服务端流式编译器与渐进渲染
- **传统痛点**：Raw HTML / 完整前端代码往往必须等标签闭合、脚本完整后才能安全挂载执行。
- **流式增量策略**：
  - 按 token 流持续解析，容忍未闭合的中间语法状态；
  - 将合法子树先行编译为结构化 JSON + 可执行片段；
  - 校验原语白名单与参数边界，剔除不安全节点；
  - 回答尚未生成结束时，前半段 UI 已可点击、滑动与查看。
- **演讲备注**：这一层是“不像 WebView、也不卡首屏”的关键。服务端编译器扮演了安全网关与格式翻译官的双重角色，把不稳定的文本流变成确定性的 UI 树。

## S07 · 深潜 ②：客户端沙箱、安全红队与原生渲染
- **本地状态零 LLM 往返**：滑块、单位切换、勾选框在沙箱内即时计算并重绘。
- **安全纵深**：
  - 受限执行环境 + 最小化 API 暴露（隔离网络与宿主敏感数据）；
  - 自动化红队（Red-teaming）模拟 Prompt Injection 与数据外泄（Exfiltration）攻击。
- **为什么放弃移动端 WebView**：WebView 在 iOS/Android 上像“聊天框里塞了个网页”，启动慢、滚动割裂、内存高且偶发崩溃；平台原生渲染器直接复用原生组件。
- **演讲备注**：只要允许模型生成带逻辑的代码，安全就是一票否决项。OpenAI 的答案不是信任模型，而是把模型生成的程序关进受限沙箱，再用自动化红队反复验证边界。

## S08 · 深潜 ③：工程实战与 Codex 降本故事
- **上线前拦路虎**：早期压测中，动态编译与运行时管道让 **服务端 CPU 开销翻倍（>+100%）**。
- **AI 工程加速 AI 产品**：团队借助 **Codex** 对热路径进行剖析，在数天内落地数十项编译与缓存优化。
- **最终结果**：额外服务端 CPU 开销降至 **低个位数百分比（low single-digit %）**，得以全量上线。
- **演讲备注**：这是一个非常值得工程团队借鉴的真实数据：新范式上线前总会遇到意料之外的算力成本，先用真实压测暴露瓶颈，再借助编程 Agent 批量做定向剖析和微优化，可以把看似不可行的开销压回可控区间。

## S09 · Part 3：四维横评 — 为什么不是 Markdown / HTML / 预置卡片
- **场景锚点**：*"对比东京和旧金山未来 5 天天气，计算温差，提供可切换 °C/°F 与 1–5 天行程的交互行李清单。"*
- **对比维度**：
  - **Markdown**：快且省 Token，但永远是静态表格。
  - **Prebuilt Card JSON**：原生好看，但两城对比只能堆两张独立单城卡片，无法表达定制温差与动态清单。
  - **Raw HTML + CSS + JS**：理论什么都能画，但大量样板导致 Token 暴涨、移动端 WebView 体验差、难以流式交互。
  - **Intelligent UI**：兼得声明式紧凑度、流式编译、本地交互与移动端原生体验。
- **演讲备注**：没有哪一种旧方案能同时满足“表达力、效率、原生质感、安全边界”四个条件，这才是 OpenAI 愿意自建一整套编译与运行时栈的根本原因。

## S10 · Codex CLI 四态真实对比实验（数据表）
- **实验工具**：`cospan -> codex`（`gpt-6.2-sol`, `effort=high`, `readonly`, 耗时 `177.5s`）
- **实测结果（同一场景、原始未篡改输出）**：
  - **Markdown**：`1,940` 字符 / `52` 行 / `2,034` bytes / `~485` tokens（静态 ❌ 交互）
  - **Prebuilt Card JSON**：`2,407` 字符 / `106` 行 / `2,407` bytes / `~602` tokens（❌ 定制对比、❌ 交互）
  - **Raw HTML + CSS + JS**：`9,786` 字符 / `185` 行 / `9,822` bytes / `~2,447` tokens（❌ 流式、WebView 割裂）
  - **Intelligent UI (MDX+JSX)**：`6,827` 字符 / `191` 行 / `6,871` bytes / `~1,707` tokens（比 Raw HTML **减少 30.2% 体积/估算 Token**，且支持 ✅ 交互 / ✅ 定制 / ✅ 原生 / ✅ 流式）
- **演讲备注**：这不是拍脑袋编的表格，而是我们刚刚用 cospan 调本地 Codex CLI 跑出来的真实输出。最直观的对比是：同样实现 °C/°F 切换、滑块和勾选清单，Intelligent UI 比 Raw HTML 省掉了约 30% 的字符和估算 Token，同时彻底消除了 `<style>` 样板代码。

## S11 · Codex 实测代码片段对照
- **Raw HTML**：前 28 行全在手写 `#weather-compare` CSS 规则、`@media` 断点、`button` 样式与 `accent-color`。
- **Prebuilt Card JSON**：只能塞进 `"cards": [{ "type": "weather_forecast" }, { "type": "weather_forecast" }]` 两张独立单城卡片。
- **Intelligent UI (MDX+JSX)**：直接写 `useState` + `<Grid>` / `<Toggle>` / `<Slider>` / `<Badge>` / `<Checklist>` 语义原语，零样式噪音。
- **演讲备注**：这一页可以直观看到 Token 到底花在了哪里：Raw HTML 把大量注意力浪费在 CSS 像素和 DOM 胶水上；Prebuilt Card 把表达力锁死在了固定 schema 里；Intelligent UI 把每一行代码都留给了数据关系和交互语义。

## S12 · Live Playground：交互式复现
- **Web 版（Slidev / Animotion / React+MDX）**：
  - 左侧：流式 MDX/JSX 源码回放与增量编译进度条；
  - 右侧：真实可操作 Tokyo vs. SF 对比面板（`°C / °F` 切换、`1–5` 天行程滑块联动温差与雨伞/外套建议、可勾选清单）+ OpenAI 文章同款 `Sell a cookie` 计数器。
- **Marp 版（静态/PPTX）**：展示 `3 天 / °C` 与 `5 天 / °F` 双状态对比快照与 Web 交互版入口说明。
- **演讲备注**：大家现场可以点一下 `°C/°F` 和拖动滑块，感受一下“本地状态零 LLM 往返”的瞬时反馈。同时点左侧 Replay 按钮，模拟回答流式生成时 UI 逐步就绪的体感。

## S13 · 总结与工程落地启示（Q&A）
1. **约束即生产力**：受限原语 + 高质量设计系统默认值，远比让模型自由写 CSS 更稳定、更省 Token。
2. **把交互下沉到端侧**：AI 负责生成结构与逻辑，微交互交给沙箱本地状态，别让每次点击都再调一次模型。
3. **先验证再造轮子**：从 Markdown 卡片起步，当定制化查询爆发时再引入声明式 DSL + 流式编译器 + 沙箱边界。
- **Q&A**：欢迎交流！也欢迎体验本项目提供的 4 套演示技术栈对比门户。
- **演讲备注**：最后留给大家三条可落地的工程建议：先设计好自己的受限组件原语和默认值，再考虑沙箱执行与流式编译；对于大多数内部工具来说，甚至用今天这套 React+MDX 或 Slidev 就能快速做出极佳的体验。
