---
marp: true
theme: editorial
title: How OpenAI Built Intelligent UI in ChatGPT
paginate: true
size: 16:9
header: 'Intelligent UI · OpenAI Engineering Deep Dive (Dec 2026)'
footer: 'Marp Warm Editorial Edition · 附可编辑 PPTX 导出'
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _header: '' -->
<!-- _footer: '' -->

<div class="eyebrow">OPENAI ENGINEERING · DEC 2026 · MARP EDITION</div>

# How OpenAI Built<br/>Intelligent UI in ChatGPT

当 LLM 的回答不再止于 Markdown：从流式文本到原生可交互界面的架构拆解，附本地 `Codex CLI` 四态实测对比。

<span class="badge">① Intelligent UI 是什么</span> &nbsp; <span class="badge teal">② 回答如何变成可交互 UI</span> &nbsp; <span class="badge">③ 对比 Markdown / HTML / 预置卡片</span>

<!--
今天我们拆解 OpenAI 刚刚发布的工程文章《How we built Intelligent UI in ChatGPT》，用约 20 分钟讲清三件事：它是什么、一条回答怎样变成可交互界面，以及它为什么比 Markdown、Raw HTML 和预置卡片更适合 AI 对话产品。
-->

---

<div class="kicker">00 · Agenda</div>

# 今天要讲清的三件事

<div class="grid-3">
  <div class="card accent">
    <div class="num">01</div>
    <h3>Intelligent UI 是什么</h3>
    <p>为什么回答开始同时包含 Content + Interface？模型如何按需决定输出文本还是微应用？</p>
  </div>
  <div class="card teal">
    <div class="num">02</div>
    <h3>从输出到可交互界面</h3>
    <p>MDX/JSX 混合语法、服务端流式编译器、客户端沙箱、原生渲染器与 Codex 降本实践。</p>
  </div>
  <div class="card accent">
    <div class="num">03</div>
    <h3>相对旧方案好在哪里</h3>
    <p>四维横评 Markdown、Raw HTML 与预置卡片，并用本机 <code>cospan → codex</code> 真实产出说话。</p>
  </div>
</div>

<p style="margin-top: 24px; font-size: 14px; color: #665c52;">
一手来源：<code>openai.com/index/how-we-built-intelligent-ui</code>（Andrew Chen &amp; Ethan Kay） · 实测 Job：<code>codex-261221172020-b2ab1e</code>
</p>

<!--
文章最精彩的地方不是炫酷 UI，而是一个克制的工程取舍：如何在表达力、Token 效率、流式速度和移动端原生质感四个维度同时拿到高分。
-->

---

<div class="kicker">Part 1 · Definition</div>

# Intelligent UI 是什么？

<p class="lead">模型在单条回答中<strong>按需决策</strong>：简单解释继续写 Markdown；面对对比、测算、筛选、配置任务时，直接生成任务专属的<strong>原生可交互微界面</strong>。</p>

<div class="grid-3">
  <div class="card">
    <span class="badge">CONTENT + INTERFACE</span>
    <h3 style="margin-top:10px;">表达与界面一体化</h3>
    <p>不仅决定“回答什么”，也根据问题语境实时组合图表、滑块、并排对比与动态清单。</p>
  </div>
  <div class="card">
    <span class="badge teal">MODEL JUDGMENT</span>
    <h3 style="margin-top:10px;">按需触发不堆砌</h3>
    <p>并非每条回答都硬塞卡片，保持对话的高信噪比是后训练的核心判断力目标。</p>
  </div>
  <div class="card">
    <span class="badge">INLINE &amp; NATIVE</span>
    <h3 style="margin-top:10px;">内联且平台原生</h3>
    <p>直接嵌在聊天气泡内，共享设计系统默认值，在 Web / iOS / Android 均保持原生手感。</p>
  </div>
</div>

<!--
过去的 ChatGPT 只能输出文字表格，或硬编码几张天气/股票卡片。Intelligent UI 把选组件、搭布局、连状态交给了模型，把视觉默认值和安全边界留在系统里。
-->

---

<div class="kicker">Part 1 · Response Format</div>

# 核心格式：为什么是 Markdown + JSX + 轻量 JS？

<div class="grid-2">
  <div>
    <h3>OpenAI 文章代表示例 · Cookie Stand</h3>

```jsx
## Cookie Stand Calculator
const [n, setN] = useState(10);

Total Revenue: ${n * 2}

<button onClick={() => setN(n + 1)}>
  Sell a cookie
</button>
```

    <p style="font-size:14px;color:#665c52;">复用预训练最熟悉的 MDX / React 语义，无需从零教模型学习陌生私有协议。</p>
  </div>
  <div style="display:flex;flex-direction:column;gap:12px;">
    <div class="card accent">
      <h3>① 受限原语取代任意 HTML</h3>
      <p style="margin:0;font-size:16px;">输出 <code>&lt;Card&gt;</code>、<code>&lt;Grid&gt;</code>、<code>&lt;Slider&gt;</code>、<code>&lt;Table&gt;</code>，而非 <code>&lt;div style="..."&gt;</code>。</p>
    </div>
    <div class="card teal">
      <h3>② 设计系统提供美观默认值</h3>
      <p style="margin:0;font-size:16px;">排版、主题与可访问性由宿主统一兜底，界面天然和谐。</p>
    </div>
    <div class="card accent">
      <h3>③ 训练预算聚焦 Judgment</h3>
      <p style="margin:0;font-size:16px;">模型无需纠结像素微调，专注“何时出 UI、怎么组织最好懂”。</p>
    </div>
  </div>
</div>

<!--
限制模型的自由度反而提升了输出质量和稳定性。就像给前端工程师一套成熟的设计系统，大家才能专注业务交互而不是调 margin。
-->

---

<div class="kicker">Part 2 · Architecture</div>

# 一条回答怎样从模型输出变成可交互界面？

<p class="lead">四阶段端到端执行栈：兼顾“聊天流式速度”与“迷你应用交互性”</p>

<div class="grid-4">
  <div class="card accent">
    <span class="badge">STAGE 01</span>
    <h3 style="margin-top:8px;">Model Output</h3>
    <p style="font-size:15px;margin:0;">流式输出 Markdown + 受限 JSX 原语 + 轻量 <code>useState</code> 逻辑。</p>
  </div>
  <div class="card teal">
    <span class="badge teal">STAGE 02</span>
    <h3 style="margin-top:8px;">Server Compiler</h3>
    <p style="font-size:15px;margin:0;">边收 token 边做增量 AST/IR 编译，输出 JS 程序 + 结构化 JSON。</p>
  </div>
  <div class="card accent">
    <span class="badge">STAGE 03</span>
    <h3 style="margin-top:8px;">Client Sandbox</h3>
    <p style="font-size:15px;margin:0;">隔离执行本地状态与事件回调，交互更新零 LLM 往返延迟。</p>
  </div>
  <div class="card teal">
    <span class="badge teal">STAGE 04</span>
    <h3 style="margin-top:8px;">Native Renderer</h3>
    <p style="font-size:15px;margin:0;">映射至 Web / iOS / Android 原生组件，彻底告别移动端 WebView。</p>
  </div>
</div>

<p style="margin-top:22px;font-family:'JetBrains Mono',monospace;font-size:14px;color:#665c52;text-align:center;">
Token Stream ──▶ Incremental AST/IR ──▶ Sandboxed Local State ──▶ Platform-Native UI
</p>

<!--
用户不需要等所有 token 输出完才看到界面，也不用每点一次按钮就再请求一次大模型。
-->

---

<div class="kicker">Part 2 · Deep Dive ①</div>

# 服务端流式编译器与渐进渲染

<div class="grid-2">
  <div class="card accent">
    <span class="badge">传统痛点 · RAW HTML</span>
    <ul style="font-size:17px;margin-top:12px;">
      <li>必须等待 <code>&lt;style&gt;</code>、标签与 <code>&lt;script&gt;</code> 全部闭合</li>
      <li>未闭合片段容易触发解析异常或布局抖动</li>
      <li>首屏可见早，但<strong>真正可交互</strong>非常滞后</li>
    </ul>
  </div>
  <div class="card teal">
    <span class="badge teal">INTELLIGENT UI · 增量编译</span>
    <ul style="font-size:17px;margin-top:12px;">
      <li>边收 token 边做增量 AST/IR 解析，容忍中间态</li>
      <li>提前编译已闭合子树为 <strong>JS 程序 + JSON 数据</strong></li>
      <li>原语白名单校验与参数过滤，阻断非法结构</li>
      <li><strong>回答未结束时，控件已可点击与拖动</strong></li>
    </ul>
  </div>
</div>

<!--
服务端编译器扮演了安全网关与格式翻译官的双重角色，把不稳定的模型文本流变成确定性的 UI 树。
-->

---

<div class="kicker">Part 2 · Deep Dive ②</div>

# 客户端沙箱、安全红队与平台原生渲染

<div class="grid-3">
  <div class="card">
    <span class="badge teal">LOCAL STATE</span>
    <h3 style="margin-top:10px;">零 LLM 往返交互</h3>
    <p style="font-size:16px;">单位换算、滑块筛选与勾选清单在客户端沙箱即时完成，毫秒级响应。</p>
  </div>
  <div class="card accent">
    <span class="badge">RED TEAMING</span>
    <h3 style="margin-top:10px;">受限沙箱 + 自动红队</h3>
    <p style="font-size:16px;">隔离执行环境与收窄 API；自动化红队验证 Prompt Injection 与数据外泄防护。</p>
  </div>
  <div class="card teal">
    <span class="badge teal">NO WEBVIEW</span>
    <h3 style="margin-top:10px;">放弃移动端 WebView</h3>
    <p style="font-size:16px;">告别“聊天框嵌网页”的卡顿割裂与崩溃风险，直出原生组件。</p>
  </div>
</div>

<!--
只要允许模型生成带逻辑的代码，安全就是一票否决项。OpenAI 的解法是受限沙箱 + 自动化红队演练。
-->

---

<div class="kicker">Part 2 · Deep Dive ③</div>

# 工程实战：Codex 将服务端 CPU 开销压回个位数

<div class="grid-2" style="margin-top:20px;">
  <div class="card accent" style="text-align:center;padding:30px;">
    <span class="badge">早期内部压测</span>
    <div class="num" style="font-size:66px;margin:14px 0;">&gt;+100%</div>
    <p style="margin:0;font-size:18px;">服务端 CPU 使用率直接翻倍</p>
  </div>
  <div class="card teal" style="text-align:center;padding:30px;">
    <span class="badge teal">全量上线水平</span>
    <div class="num" style="font-size:66px;margin:14px 0;">低个位数%</div>
    <p style="margin:0;font-size:18px;">用 Codex 数天内落地数十项热点优化</p>
  </div>
</div>

<div class="card" style="margin-top:20px;font-size:17px;">
  <strong>工程启示：</strong>新交互范式上线前必遇算力悬崖；用真实负载剖析 + 编程 Agent 批量微优化，是 AI 团队落地高复杂度基建的典型闭环。
</div>

<!--
这是一个非常值得工程团队借鉴的真实数据：先用真实压测暴露瓶颈，再借助 Codex 做定向剖析与数十项优化。
-->

---

<div class="kicker">Part 3 · Comparison</div>

# 为什么不是 Markdown / HTML / 预置卡片？

<p class="lead">场景：对比东京 vs 旧金山 5 天天气、计算温差、°C/°F 切换与 1–5 天动态行李清单</p>

| 方案 | 定制对比能力 | Token 效率 | 本地交互 | 流式体验 | 移动端原生质感 |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Markdown** | 仅静态文本/表格 | 极高 | ✗ 无 | ✓ 友好 | 高 |
| **Prebuilt Card JSON** | 低（只能堆两张单城卡） | 高 | 受限 | ✓ 友好 | 极高 |
| **Raw HTML + CSS + JS** | 极高 | 低（样板膨胀） | ✓ 有 | ✗ 需闭合 | ✗ WebView 割裂 |
| **Intelligent UI** | **高（原语组合）** | **较高（省 30.2%）** | **✓ 零往返** | **✓ 增量编译** | **✓ 原生渲染** |

<!--
没有哪一种旧方案能同时满足表达力、效率、原生质感与安全边界，这才是 OpenAI 自建编译与运行时栈的根本原因。
-->

---

<div class="kicker">Part 3 · Codex Benchmark</div>

# 本地 Codex CLI 四态真实对比实验

<p style="font-family:'JetBrains Mono',monospace;font-size:13px;color:#665c52;margin-bottom:14px;">
cospan → codex · model=gpt-6.2-sol · effort=high · readonly · 177.5s · Job codex-261221172020-b2ab1e
</p>

| 格式 | 字符数 (chars) | 行数 (lines) | 字节 (bytes) | 估算 Token* | 可交互 | 定制对比 |
| :--- | ---: | ---: | ---: | ---: | :---: | :---: |
| **Markdown** | 1,940 | 52 | 2,034 | ~485 | ✗ | ✓ |
| **Prebuilt Card JSON** | 2,407 | 106 | 2,407 | ~602 | ✗ | ✗ |
| **Raw HTML + CSS + JS** | 9,786 | 185 | 9,822 | ~2,447 | ✓ | ✓ |
| **Intelligent UI (MDX/JSX)** | **6,827** | **191** | **6,871** | **~1,707 (-30.2%)** | **✓** | **✓** |

<p style="font-size:13.5px;color:#665c52;margin-top:14px;">
*<code>approxTokens = Math.ceil(chars / 4)</code>。原始未篡改产出均保存于 <code>experiments/codex-intelligent-ui/raw/</code>，可通过 <code>pnpm run verify:experiment</code> 复核。
</p>

<!--
这不是拍脑袋编的表格，而是我们刚刚用 cospan 调本地 Codex CLI 跑出来的真实输出。Intelligent UI 比 Raw HTML 省掉了约 30.2% 的字符与估算 Token。
-->

---

<div class="kicker">Part 3 · Real Code Excerpts</div>

# Token 都花在了哪里？三份原始片段对照

<div class="grid-3">
  <div>
    <h3>Raw HTML（前 28 行全是 CSS）</h3>

```html
<style>
#weather-compare { max-width:900px; }
.summary { display:grid; gap:12px; }
@media (max-width:540px) { ... }
</style>
```
  </div>
  <div>
    <h3>Card JSON（两张单城卡）</h3>

```json
{
  "cards": [
    { "type": "weather_forecast",
      "data": { "city": "Tokyo" } },
    { "type": "weather_forecast",
      "data": { "city": "SF" } }
  ]
}
```
  </div>
  <div>
    <h3>Intelligent UI（语义原语）</h3>

```jsx
const [unit, setUnit] = useState('C');
const [days, setDays] = useState(5);

<Slider value={days} min={1} max={5} />
<Checklist items={packingItems} />
```
  </div>
</div>

<!--
Raw HTML 把大量 Token 浪费在 CSS 像素和 DOM 胶水上；Prebuilt Card 锁死在固定 schema 里；Intelligent UI 把每一行都留给了语义与交互。
-->

---

<div class="kicker">Multi-State Snapshot · Marp Static Edition</div>

# 双状态可视化快照：Tokyo vs. San Francisco

<div class="grid-2">
  <div class="card">
    <span class="badge">状态 A · 3 天 / °C</span>
    <table style="margin-top:10px;font-size:14px;">
      <thead><tr><th>Day</th><th>Tokyo</th><th>SF</th><th>Diff</th></tr></thead>
      <tbody>
        <tr><td>Mon</td><td>18°C / 11°C</td><td>15°C / 9°C</td><td>+3°C</td></tr>
        <tr><td>Tue</td><td>20°C / 12°C</td><td>14°C / 9°C</td><td>+6°C</td></tr>
        <tr><td>Wed</td><td>17°C / 10°C (Rain)</td><td>16°C / 10°C</td><td>+1°C</td></tr>
      </tbody>
    </table>
    <p style="font-size:14px;margin:10px 0 0;">平均高出 <strong>+3.3°C</strong> · 建议携带：折叠伞、防风薄外套、上衣 × 3</p>
  </div>
  <div class="card teal">
    <span class="badge teal">状态 B · 5 天 / °F</span>
    <table style="margin-top:10px;font-size:14px;">
      <thead><tr><th>Day</th><th>Tokyo</th><th>SF</th><th>Diff</th></tr></thead>
      <tbody>
        <tr><td>Mon–Wed</td><td>64–68°F</td><td>57–61°F</td><td>+2–11°F</td></tr>
        <tr><td>Thu</td><td>66°F / 54°F</td><td>63°F / 52°F</td><td>+3°F</td></tr>
        <tr><td>Fri</td><td>70°F / 55°F</td><td>61°F / 50°F</td><td>+9°F</td></tr>
      </tbody>
    </table>
    <p style="font-size:14px;margin:10px 0 0;">平均高出 <strong>+6.1°F</strong> · 建议携带：折叠伞、防风薄外套、步行鞋 + 上衣 × 5</p>
  </div>
</div>

<p style="font-size:13.5px;color:#665c52;margin-top:14px;">
说明：Marp 主打极简 Markdown + 可编辑 PPTX 交付（无内置组件运行时）。实时可点击的交互版 Playground 请访问 <code>/slidev/</code>、<code>/animotion/</code> 或 <code>/react-mdx/</code>。
</p>

<!--
这一页也直观体现了 Marp 的定位边界：排版精致、可直接导出可编辑 PPTX，但如果需要在幻灯片里现场操作滑块和状态，建议选择 Slidev / Animotion / React+MDX。
-->

---

<div class="kicker">Summary &amp; Takeaways</div>

# 三条可落地的工程启示

<div class="grid-3">
  <div class="card accent">
    <div class="num">01</div>
    <h3>约束即生产力</h3>
    <p style="font-size:16px;">受限原语 + 高质量默认设计系统，远比自由 CSS 更省 Token、更稳定。</p>
  </div>
  <div class="card teal">
    <div class="num">02</div>
    <h3>微交互留在端侧</h3>
    <p style="font-size:16px;">模型管结构与规则，点击与换算交给沙箱本地状态，零 LLM 往返延迟。</p>
  </div>
  <div class="card accent">
    <div class="num">03</div>
    <h3>渐进式演进</h3>
    <p style="font-size:16px;">先从 Markdown / MDX 卡片起步，定制需求爆发后再引入流式编译与沙箱。</p>
  </div>
</div>

<div style="margin-top:34px;border-top:1px solid #ddd3c5;padding-top:18px;display:flex;justify-content:space-between;align-items:center;">
  <strong style="font-family:'Newsreader',Georgia,serif;font-size:30px;">Q &amp; A · Thank You!</strong>
  <span style="font-family:'JetBrains Mono',monospace;font-size:13px;color:#665c52;">Marp Editorial · 同步导出 intelligent-ui.pptx</span>
</div>

<!--
总结三条可落地启示，并邀请大家通过根对比门户体验其他三套框架与下载本份 Marp 导出的 PPTX。
-->
