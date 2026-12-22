---
theme: default
title: How OpenAI Built Intelligent UI in ChatGPT
highlighter: shiki
drawings:
  persist: false
transition: slide-left
aspectRatio: 16/9
colorSchema: dark
---

<div class="h-full flex flex-col justify-center">
  <div class="flex items-center gap-3 mb-5">
    <span class="pill-cyan">OPENAI ENGINEERING · DEC 2026</span>
    <span class="pill-amber">SLIDEV · VUE 3 + UNOCSS</span>
  </div>
  <h1 class="!text-5xl mb-4">How OpenAI Built<br/>Intelligent UI in ChatGPT</h1>
  <p class="text-xl text-slate-300 max-w-3xl leading-relaxed">
    当 LLM 的回答不再止于 Markdown：从流式文本到原生可交互界面的架构拆解，附本地 <code class="text-cyan-300">Codex CLI</code> 四态实测对比。
  </p>
  <div class="mt-10 flex items-center gap-8 text-xs font-mono text-slate-400">
    <div>① Intelligent UI 是什么</div>
    <div>② 回答如何变成可交互 UI</div>
    <div>③ 对比 Markdown / HTML / 预置卡片</div>
  </div>
</div>

<!--
今天我们拆解 OpenAI 刚刚发布的工程文章《How we built Intelligent UI in ChatGPT》，用约 20 分钟讲清三件事：它是什么、一条回答怎样变成可交互界面，以及它为什么比 Markdown、Raw HTML 和预置卡片更适合 AI 对话产品。
-->

---

<div class="mb-6">
  <span class="pill-cyan mb-2">00 · AGENDA</span>
  <h2 class="!text-3xl">今天要讲清的三件事</h2>
</div>

<div class="grid grid-cols-3 gap-5 mt-4">
  <div class="glass-card p-6 border-cyan-400/25">
    <div class="text-3xl font-mono font-bold text-cyan-300 mb-3">01</div>
    <div class="text-lg font-bold text-white mb-2">Intelligent UI 是什么</div>
    <p class="text-sm text-slate-300 leading-relaxed">
      为什么 AI 的回答开始同时包含 Content + Interface？模型如何按需决定输出文本还是微应用？
    </p>
  </div>
  <div class="glass-card p-6 border-amber-400/25">
    <div class="text-3xl font-mono font-bold text-amber-300 mb-3">02</div>
    <div class="text-lg font-bold text-white mb-2">从输出到可交互界面</div>
    <p class="text-sm text-slate-300 leading-relaxed">
      Markdown+JSX 混合格式、服务端流式编译器、客户端沙箱、平台原生渲染器与 Codex 降本实战。
    </p>
  </div>
  <div class="glass-card p-6 border-emerald-400/25">
    <div class="text-3xl font-mono font-bold text-emerald-300 mb-3">03</div>
    <div class="text-lg font-bold text-white mb-2">相对旧方案好在哪里</div>
    <p class="text-sm text-slate-300 leading-relaxed">
      横评 Markdown、Raw HTML 与预置卡片，并用本机 <code>cospan → codex</code> 真实产出与交互复现说话。
    </p>
  </div>
</div>

<div class="mt-7 glass-card px-5 py-3 flex items-center justify-between text-xs font-mono text-slate-300">
  <span>一手信源：openai.com/index/how-we-built-intelligent-ui (Andrew Chen & Ethan Kay)</span>
  <span class="text-cyan-300">实测 Job：codex-261221172020-b2ab1e</span>
</div>

<!--
文章最精彩的地方不是炫酷 UI，而是一个克制的工程取舍：如何在“表达力”“Token 效率”“流式速度”和“移动端原生质感”四个维度里同时拿到高分。
-->

---

<div class="mb-4">
  <span class="pill-cyan mb-2">PART 1 · DEFINITION</span>
  <h2 class="!text-3xl">Intelligent UI 是什么？</h2>
</div>

<p class="text-lg text-slate-200 max-w-4xl leading-relaxed mb-5">
  它让模型在单条回答中<strong class="text-cyan-300">按需决定</strong>：简单解释继续输出 Markdown；面对对比、测算、筛选与配置任务时，直接生成任务专属的<strong class="text-amber-300">原生交互微界面</strong>。
</p>

<div class="grid grid-cols-3 gap-4">
  <div class="glass-card p-5">
    <div class="text-cyan-300 font-mono text-xs mb-2">CONTENT + INTERFACE</div>
    <div class="font-bold text-white mb-1.5">表达与界面一体化</div>
    <p class="text-xs text-slate-300 leading-relaxed">不仅决定“回答什么”，还根据问题语境组合图表、滑块、并排对比和动态清单。</p>
  </div>
  <div class="glass-card p-5">
    <div class="text-amber-300 font-mono text-xs mb-2">MODEL JUDGMENT</div>
    <div class="font-bold text-white mb-1.5">按需触发而非堆砌</div>
    <p class="text-xs text-slate-300 leading-relaxed">并非每条回答都强塞卡片；保持聊天的高信噪比是后训练的核心判断力目标。</p>
  </div>
  <div class="glass-card p-5">
    <div class="text-emerald-300 font-mono text-xs mb-2">INLINE & NATIVE</div>
    <div class="font-bold text-white mb-1.5">内联且平台原生</div>
    <p class="text-xs text-slate-300 leading-relaxed">直接嵌在对话气泡中，共享设计系统默认值，在 Web / iOS / Android 均保持原生手感。</p>
  </div>
</div>

<!--
过去的 ChatGPT 只能输出文字表格，或者靠工程师硬编码几张天气/股票卡片。Intelligent UI 把“选组件、搭布局、连状态”的能力交给了模型，但把视觉默认值和安全边界牢牢留在系统里。
-->

---

<div class="mb-4">
  <span class="pill-cyan mb-2">PART 1 · RESPONSE FORMAT</span>
  <h2 class="!text-3xl">为什么选择 Markdown + JSX + 轻量 JS？</h2>
</div>

<div class="grid grid-cols-12 gap-5 items-stretch mt-2">
  <div class="col-span-6">
    <div class="text-xs font-mono text-slate-400 mb-2">OpenAI 文章代表示例 · Cookie Stand Calculator</div>

```jsx
## Cookie Stand Calculator
const [n, setN] = useState(10);

Total Revenue: ${n * 2}

<button onClick={() => setN(n + 1)}>
  Sell a cookie
</button>
```

    <div class="mt-3 text-xs text-slate-400">
      复用预训练最熟悉的 MDX / React 语义，无需从零教模型学习陌生私有协议。
    </div>
  </div>
  <div class="col-span-6 flex flex-col gap-3">
    <div class="glass-card p-4 border-l-4 border-cyan-400">
      <div class="font-bold text-sm text-white mb-1">① 受限原语取代任意 HTML</div>
      <p class="text-xs text-slate-300 m-0">模型输出 <code>&lt;Card&gt;</code>、<code>&lt;Grid&gt;</code>、<code>&lt;Slider&gt;</code>、<code>&lt;Table&gt;</code> 等语义原语，而非 <code>&lt;div style="..."&gt;</code>。</p>
    </div>
    <div class="glass-card p-4 border-l-4 border-amber-400">
      <div class="font-bold text-sm text-white mb-1">② 设计系统提供“好默认值”</div>
      <p class="text-xs text-slate-300 m-0">间距、圆角、暗/亮色与可访问性由宿主系统托管，界面天然保持一致。</p>
    </div>
    <div class="glass-card p-4 border-l-4 border-emerald-400">
      <div class="font-bold text-sm text-white mb-1">③ 把训练预算花在 Judgment 上</div>
      <p class="text-xs text-slate-300 m-0">模型不必纠结像素与 CSS，专注于“何时出 UI”以及“怎样组织信息最好懂”。</p>
    </div>
  </div>
</div>

<!--
这里有个很反直觉但非常正确的决定：限制模型的自由度反而提升了输出质量和稳定性。就像给前端同学一套成熟的设计系统，大家才能专注业务交互而不是调 margin。
-->

---

<div class="mb-3">
  <span class="pill-amber mb-2">PART 2 · ARCHITECTURE</span>
  <h2 class="!text-3xl">一条回答怎样从模型输出变成可交互界面？</h2>
  <p class="text-sm text-slate-400 mt-1">四阶段端到端执行栈（点击下方卡片交互查看每层职责）</p>
</div>

<PipelineDiagram />

<div class="mt-4 grid grid-cols-4 gap-3 text-center text-[11px] font-mono text-slate-400">
  <div>流式 token ↓</div>
  <div>AST/IR → JS + JSON ↓</div>
  <div>useState 零 LLM 往返 ↓</div>
  <div>原生组件无 WebView ✓</div>
</div>

<!--
整条链路的核心目标是兼顾“聊天流式速度”和“迷你应用交互性”。用户不需要等所有 token 输出完才看到界面，也不用每点一次按钮就再请求一次大模型。
-->

---

<div class="mb-4">
  <span class="pill-amber mb-2">PART 2 · DEEP DIVE ①</span>
  <h2 class="!text-3xl">服务端流式编译器与渐进渲染</h2>
</div>

<div class="grid grid-cols-2 gap-5 mt-3">
  <div class="glass-card p-5 border-rose-400/25">
    <div class="pill-rose mb-3">传统痛点 · RAW HTML</div>
    <ul class="text-sm text-slate-300 space-y-2.5 pl-4">
      <li>必须等待 <code>&lt;style&gt;</code>、标签与 <code>&lt;script&gt;</code> 全部闭合</li>
      <li>未闭合片段易触发解析错误或样式闪烁</li>
      <li>首屏可见早，但<strong>真正可交互</strong>非常晚</li>
    </ul>
  </div>
  <div class="glass-card p-5 border-cyan-400/30">
    <div class="pill-cyan mb-3">Intelligent UI · 增量编译</div>
    <ul class="text-sm text-slate-200 space-y-2.5 pl-4">
      <li>边收 token 边做增量 AST/IR 解析，容忍中间态</li>
      <li>先行编译已闭合子树为 <strong>JS 程序 + JSON 数据</strong></li>
      <li>白名单校验节点与参数，阻断非法结构下发</li>
      <li><strong>回答未结束时，控件已可点击与拖动</strong></li>
    </ul>
  </div>
</div>

<div class="mt-5 glass-card px-5 py-3.5 text-xs font-mono text-slate-300 flex items-center justify-between">
  <span>Model Token Stream</span>
  <span class="text-cyan-300">──▶ Partial AST/IR</span>
  <span class="text-amber-300">──▶ Validate & Compile</span>
  <span class="text-emerald-300">──▶ Progressive UI Patch</span>
</div>

<!--
这一层是“不像 WebView、也不卡首屏”的关键。服务端编译器扮演了安全网关与格式翻译官的双重角色，把不稳定的文本流变成确定性的 UI 树。
-->

---

<div class="mb-4">
  <span class="pill-amber mb-2">PART 2 · DEEP DIVE ②</span>
  <h2 class="!text-3xl">客户端沙箱、安全红队与原生渲染</h2>
</div>

<div class="grid grid-cols-3 gap-4 mt-4">
  <div class="glass-card p-5">
    <div class="text-xs font-mono text-cyan-300 mb-2">LOCAL STATE</div>
    <div class="text-base font-bold text-white mb-2">零 LLM 往返交互</div>
    <p class="text-xs text-slate-300 leading-relaxed">
      点击切换 °C/°F、拖动滑块重算行李清单或点击“Sell a cookie”全部在客户端沙箱即时完成，延迟降至毫秒级。
    </p>
  </div>
  <div class="glass-card p-5 border-rose-400/25">
    <div class="text-xs font-mono text-rose-300 mb-2">SECURITY & RED TEAM</div>
    <div class="text-base font-bold text-white mb-2">受限沙箱 + 自动化红队</div>
    <p class="text-xs text-slate-300 leading-relaxed">
      隔离运行环境并严格限制可用 API；针对 Prompt Injection 与合成数据外泄（Exfiltration）开展持续自动化红队攻防测试。
    </p>
  </div>
  <div class="glass-card p-5 border-emerald-400/25">
    <div class="text-xs font-mono text-emerald-300 mb-2">NATIVE RENDERERS</div>
    <div class="text-base font-bold text-white mb-2">放弃移动端 WebView</div>
    <p class="text-xs text-slate-300 leading-relaxed">
      WebView 在聊天列表中启动慢、滚动割裂、偶发崩溃；原生渲染器将抽象原语映射到 Web / iOS / Android 原生组件。
    </p>
  </div>
</div>

<!--
只要允许模型生成带逻辑的代码，安全就是一票否决项。OpenAI 的答案不是信任模型，而是把模型生成的程序关进受限沙箱，再用自动化红队反复验证边界。
-->

---

<div class="mb-4">
  <span class="pill-amber mb-2">PART 2 · DEEP DIVE ③</span>
  <h2 class="!text-3xl">工程实战：用 Codex 把 CPU 开销压回个位数</h2>
</div>

<div class="grid grid-cols-2 gap-6 items-center mt-5">
  <div class="glass-card p-6 text-center border-rose-400/35">
    <div class="text-xs font-mono text-rose-300 uppercase mb-2">早期内部压测</div>
    <div class="text-6xl font-extrabold font-mono text-rose-400 my-2">&gt;+100%</div>
    <div class="text-sm text-slate-300">服务端 CPU 使用率直接翻倍</div>
    <div class="text-[11px] font-mono text-slate-500 mt-3">高并发流式编译与动态程序处理成本</div>
  </div>
  <div class="glass-card p-6 text-center border-emerald-400/35">
    <div class="text-xs font-mono text-emerald-300 uppercase mb-2">上线最终水平</div>
    <div class="text-6xl font-extrabold font-mono text-emerald-400 my-2">~低个位数%</div>
    <div class="text-sm text-slate-200">额外服务端 CPU 增量降至可全量推广</div>
    <div class="text-[11px] font-mono text-slate-500 mt-3">借助 Codex 剖析并落地数十项优化（数天内）</div>
  </div>
</div>

<div class="mt-6 glass-card p-4 border-l-4 border-amber-400 text-sm text-slate-200">
  <strong>工程启示：</strong>新交互范式上线前必遇算力悬崖；用真实负载剖析 + 编程 Agent 批量执行热点微优化，是 AI 团队落地高复杂度基建的典型闭环。
</div>

<!--
这是一个非常值得工程团队借鉴的真实数据：新范式上线前总会遇到意料之外的算力成本，先用真实压测暴露瓶颈，再借助编程 Agent 批量做定向剖析和微优化，可以把看似不可行的开销压回可控区间。
-->

---

<div class="mb-4">
  <span class="pill-emerald mb-2">PART 3 · COMPARISON</span>
  <h2 class="!text-3xl">为什么不是 Markdown / Raw HTML / 预置卡片？</h2>
  <p class="text-xs text-slate-400 mt-1">锚定场景：对比东京 vs 旧金山 5 天天气、计算温差、支持 °C/°F 切换与 1–5 天动态行李清单</p>
</div>

<div class="mt-3 glass-card overflow-hidden">
  <table class="obs-table">
    <thead>
      <tr>
        <th>方案</th>
        <th>表达力 / 定制对比</th>
        <th>Token 效率</th>
        <th>本地交互</th>
        <th>流式体验</th>
        <th>移动端原生质感</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="font-semibold">Markdown</td>
        <td class="text-slate-300">中（仅静态文本/表格）</td>
        <td class="text-emerald-300 font-mono">极高</td>
        <td class="text-rose-400">✗ 无</td>
        <td class="text-emerald-300">✓ 原生友好</td>
        <td class="text-emerald-300">✓ 高</td>
      </tr>
      <tr>
        <td class="font-semibold">预置卡片 JSON</td>
        <td class="text-rose-300">低（只能堆两张单城卡）</td>
        <td class="text-emerald-300 font-mono">高</td>
        <td class="text-amber-300">受限于固定 Schema</td>
        <td class="text-emerald-300">✓ 友好</td>
        <td class="text-emerald-300">✓ 极高</td>
      </tr>
      <tr>
        <td class="font-semibold">Raw HTML + CSS + JS</td>
        <td class="text-emerald-300">极高（几乎任意界面）</td>
        <td class="text-rose-400 font-mono">低（样板膨胀）</td>
        <td class="text-emerald-300">✓ 有</td>
        <td class="text-rose-400">✗ 需等闭合</td>
        <td class="text-rose-400">✗ WebView 割裂</td>
      </tr>
      <tr class="highlight">
        <td class="text-cyan-300">Intelligent UI (MDX/JSX)</td>
        <td class="text-emerald-300">高（组合原语定制）</td>
        <td class="text-cyan-300 font-mono">较高（省 30% vs HTML）</td>
        <td class="text-emerald-300">✓ 沙箱零往返</td>
        <td class="text-emerald-300">✓ 增量编译</td>
        <td class="text-emerald-300">✓ 原生渲染</td>
      </tr>
    </tbody>
  </table>
</div>

<!--
没有哪一种旧方案能同时满足“表达力、效率、原生质感、安全边界”四个条件，这才是 OpenAI 愿意自建一整套编译与运行时栈的根本原因。
-->

---

<div class="mb-3">
  <span class="pill-emerald mb-2">PART 3 · CODEX BENCHMARK</span>
  <h2 class="!text-3xl">本地 Codex CLI 四态真实对比实验</h2>
  <p class="text-xs font-mono text-slate-400 mt-1">cospan → codex · model=gpt-6.2-sol · effort=high · readonly · 177.5s · Job codex-261221172020-b2ab1e</p>
</div>

<div class="grid grid-cols-12 gap-5 items-center mt-3">
  <div class="col-span-7 glass-card overflow-hidden">
    <table class="obs-table">
      <thead>
        <tr>
          <th>格式</th>
          <th>Chars</th>
          <th>Lines</th>
          <th>~Tokens*</th>
          <th>可交互</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Markdown</td><td class="font-mono">1,940</td><td class="font-mono">52</td><td class="font-mono">~485</td><td class="text-rose-400">✗</td></tr>
        <tr><td>Prebuilt Card JSON</td><td class="font-mono">2,407</td><td class="font-mono">106</td><td class="font-mono">~602</td><td class="text-rose-400">✗</td></tr>
        <tr><td>Raw HTML + CSS + JS</td><td class="font-mono text-rose-300">9,786</td><td class="font-mono">185</td><td class="font-mono text-rose-300">~2,447</td><td class="text-emerald-300">✓</td></tr>
        <tr class="highlight"><td class="text-cyan-300">Intelligent UI</td><td class="font-mono text-cyan-300">6,827</td><td class="font-mono">191</td><td class="font-mono text-cyan-300">~1,707</td><td class="text-emerald-300">✓</td></tr>
      </tbody>
    </table>
  </div>
  <div class="col-span-5 glass-card p-4 space-y-3">
    <div class="text-xs font-mono text-slate-400 uppercase">体积对比（Chars 相对 Raw HTML）</div>
    <div>
      <div class="flex justify-between text-xs mb-1"><span>Markdown</span><span class="font-mono">1,940 (20%)</span></div>
      <div class="h-2.5 rounded bg-white/10"><div class="h-full bg-slate-400 rounded" style="width:20%"></div></div>
    </div>
    <div>
      <div class="flex justify-between text-xs mb-1"><span>Card JSON</span><span class="font-mono">2,407 (25%)</span></div>
      <div class="h-2.5 rounded bg-white/10"><div class="h-full bg-amber-400 rounded" style="width:25%"></div></div>
    </div>
    <div>
      <div class="flex justify-between text-xs mb-1"><span>Intelligent UI</span><span class="font-mono text-cyan-300">6,827 (70%) · -30.2%</span></div>
      <div class="h-2.5 rounded bg-white/10"><div class="h-full bg-cyan-400 rounded" style="width:70%"></div></div>
    </div>
    <div>
      <div class="flex justify-between text-xs mb-1"><span>Raw HTML</span><span class="font-mono text-rose-300">9,786 (100%)</span></div>
      <div class="h-2.5 rounded bg-white/10"><div class="h-full bg-rose-400 rounded" style="width:100%"></div></div>
    </div>
    <div class="text-[10px] text-slate-500 font-mono">*估算 Token = Math.ceil(chars / 4)，原始文件见 experiments/codex-intelligent-ui/raw/</div>
  </div>
</div>

<!--
这不是拍脑袋编的表格，而是我们刚刚用 cospan 调本地 Codex CLI 跑出来的真实输出。同样实现 °C/°F 切换、滑块和勾选清单，Intelligent UI 比 Raw HTML 省掉了约 30.2% 的字符和估算 Token。
-->

---

<div class="mb-3">
  <span class="pill-emerald mb-2">PART 3 · SHIKI MAGIC MOVE</span>
  <h2 class="!text-3xl">实测代码片段对照（按 → 步进平滑形变）</h2>
</div>

````md magic-move {lines: true}
```html
<!-- Raw HTML：前 28 行全在手写 CSS 与布局样板（总计 9,786 chars） -->
<style>
  #weather-compare { font-family: system-ui, sans-serif; max-width: 900px; }
  #weather-compare .summary { display: grid; grid-template-columns: repeat(2, 1fr); }
  #weather-compare .metric strong { font-size: 1.8rem; color: #1d4ed8; }
  #weather-compare input[type='range'] { flex: 1; accent-color: #2563eb; }
  @media (max-width: 540px) { #weather-compare .summary { gap: 8px; } }
</style>
```
```json
// Prebuilt Card JSON：只能堆两张独立单城卡（总计 2,407 chars，无温差/清单）
{
  "cards": [
    { "type": "weather_forecast", "data": { "location": { "city": "Tokyo" }, "forecast": [...] } },
    { "type": "weather_forecast", "data": { "location": { "city": "San Francisco" }, "forecast": [...] } }
  ]
}
```
```jsx
// Intelligent UI：零 CSS 样板，专注状态与语义原语（总计 6,827 chars，省 30.2%）
const [unit, setUnit] = useState('C');
const [days, setDays] = useState(5);
<Slider label="Trip duration" value={days} min={1} max={5} onChange={setDays} />
<Checklist items={checklistItems} onChange={(id, v) => setChecked(p => ({ ...p, [id]: v }))} />
```
````

<!--
Slidev 的 Shiki Magic Move 非常适合展示代码范式迁移。这里真实节选自 Codex CLI 产出的三份原始文件：Raw HTML 浪费在 CSS 样板，Card JSON 锁死在单城 Schema，Intelligent UI 把每一行都留给了语义和交互。
-->

---

<div class="mb-2">
  <span class="pill-emerald mb-1">LIVE PLAYGROUND · VUE 3</span>
  <h2 class="!text-2xl">交互式复现：流式输出 + 本地状态零 LLM 往返</h2>
</div>

<IntelligentUiPlayground />

<!--
大家可以现场点一下 °C/°F、拖动 1–5 天滑块、勾选清单，以及点击右下角 Sell 按钮体验 OpenAI 经典的 Cookie Stand 计数器；点左侧 Replay 则可模拟流式生成过程中界面逐步就绪。
-->

---

<div class="h-full flex flex-col justify-center">
  <span class="pill-cyan mb-3 self-start">SUMMARY & TAKEAWAYS</span>
  <h2 class="!text-4xl mb-6">三条可直接落地的工程启示</h2>

  <div class="grid grid-cols-3 gap-5 mb-8">
    <div class="glass-card p-5 border-t-4 border-t-cyan-400">
      <div class="text-sm font-bold text-white mb-2">01 · 约束即生产力</div>
      <p class="text-xs text-slate-300 leading-relaxed m-0">
        受限原语 + 高质量默认设计系统，远比让模型自由发挥 CSS 更省 Token、更稳定、也更容易对齐品牌质感。
      </p>
    </div>
    <div class="glass-card p-5 border-t-4 border-t-amber-400">
      <div class="text-sm font-bold text-white mb-2">02 · 把微交互留在端侧</div>
      <p class="text-xs text-slate-300 leading-relaxed m-0">
        模型负责生成结构与规则，筛选/换算/勾选交给沙箱本地状态；别让每一次点击都再等一轮 LLM 推理。
      </p>
    </div>
    <div class="glass-card p-5 border-t-4 border-t-emerald-400">
      <div class="text-sm font-bold text-white mb-2">03 · 渐进演进架构</div>
      <p class="text-xs text-slate-300 leading-relaxed m-0">
        内部工具可先从 Markdown + MDX 卡片起步；当定制查询爆发且需要移动端原生体验时，再引入流式编译器与沙箱。
      </p>
    </div>
  </div>

  <div class="flex items-center justify-between text-sm text-slate-400 border-t border-white/10 pt-5">
    <div class="font-bold text-white text-xl">Q &amp; A · Thank You!</div>
    <div class="font-mono text-xs">返回对比门户查看其他 3 套框架（Animotion / React+MDX / Marp）</div>
  </div>
</div>

<!--
最后留给大家三条可落地的工程建议：先设计好自己的受限组件原语和默认值，再考虑沙箱执行与流式编译。欢迎提问，也欢迎回到对比门户切换其他三套演示技术栈感受不同风格。
-->
