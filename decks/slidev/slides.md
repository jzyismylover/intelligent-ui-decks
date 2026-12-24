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

<div class="h-full flex flex-col justify-between py-2">
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-2.5">
      <span class="bp-kicker">OPENAI ENGINEERING · DEC 2026</span>
      <span class="bp-chip">SLIDEV · OBSIDIAN BLUEPRINT</span>
    </div>
    <a href="/" class="portal-nav-link">← 对比门户</a>
  </div>

  <div class="grid grid-cols-12 gap-7 items-center my-auto">
    <div class="col-span-7">
      <h1 class="!text-[2.85rem] mb-4">
        How OpenAI Built<br />
        <span class="text-sky-300">Intelligent UI</span> in ChatGPT
      </h1>
      <p class="text-base text-slate-300 leading-relaxed max-w-xl m-0">
        当 LLM 的回答不再止于静态 Markdown：从流式文本到平台原生可交互微界面的全栈工程拆解，附本地 <code class="text-sky-300">Codex CLI</code> 四态真实基准实验。
      </p>
      <div class="mt-7 pt-4 border-t border-slate-400/18 grid grid-cols-3 gap-4 text-xs font-mono text-slate-400 tabular">
        <div><strong class="text-sky-300 block mb-0.5">01 · PARADIGM</strong>Content + Interface</div>
        <div><strong class="text-sky-300 block mb-0.5">02 · PIPELINE</strong>AST → Sandbox → Native</div>
        <div><strong class="text-sky-300 block mb-0.5">03 · BENCHMARK</strong>-30.2% vs Raw HTML</div>
      </div>
    </div>
    <div class="col-span-5">
      <VisualSchematics variant="cover" />
    </div>
  </div>
</div>

<!--
今天我们拆解 OpenAI 刚刚发布的工程文章《How we built Intelligent UI in ChatGPT》，用约 20 分钟讲清三件事：它是什么、一条回答怎样变成可交互界面，以及它为什么比 Markdown、Raw HTML 和预置卡片更适合 AI 对话产品。
-->

---

<div class="flex items-center justify-between mb-5">
  <div>
    <span class="bp-kicker mb-2">00 · ARCHITECTURAL AGENDA</span>
    <h2 class="!text-3xl m-0">今天要讲清的三件事</h2>
  </div>
  <a href="/" class="portal-nav-link">← 对比门户</a>
</div>

<div class="grid grid-cols-12 gap-7 items-stretch mt-2">
  <div class="col-span-4 bp-panel-accent p-5 flex flex-col justify-between">
    <div>
      <div class="text-xs font-mono text-sky-300 uppercase tracking-wider mb-2">Core Thesis</div>
      <p class="text-base font-semibold text-white leading-snug m-0 mb-3">
        不是在对话框里“塞一个网页”，而是在表达力、Token 效率、流式速度与移动端原生手感之间拿到工程最优解。
      </p>
    </div>
    <div class="text-[11px] font-mono text-slate-400 pt-3 border-t border-slate-400/20 space-y-1 tabular">
      <div>信源：Andrew Chen &amp; Ethan Kay</div>
      <div class="text-sky-300">实测：codex-261221172020-b2ab1e</div>
    </div>
  </div>

  <div class="col-span-8 flex flex-col justify-between bp-panel divide-y divide-slate-400/14">
    <div class="p-4.5 flex items-start gap-5">
      <span class="font-mono text-2xl font-bold text-sky-300 tabular shrink-0">01</span>
      <div>
        <div class="text-base font-bold text-white mb-1">Intelligent UI 是什么：Content + Interface 一体化</div>
        <p class="text-xs text-slate-300 leading-relaxed m-0">模型为何以及如何按需判断（Judgment）：简单问答继续写 Markdown，对比、测算、配置任务自动合成内联微应用。</p>
      </div>
    </div>
    <div class="p-4.5 flex items-start gap-5">
      <span class="font-mono text-2xl font-bold text-sky-300 tabular shrink-0">02</span>
      <div>
        <div class="text-base font-bold text-white mb-1">从模型输出到原生可交互界面：四阶段端到端流水线</div>
        <p class="text-xs text-slate-300 leading-relaxed m-0">受限 MDX/JSX 格式、服务端增量 AST 编译器、端侧隔离沙箱、平台原生渲染器，以及用 Codex 将 CPU 压回个位数的实战。</p>
      </div>
    </div>
    <div class="p-4.5 flex items-start gap-5">
      <span class="font-mono text-2xl font-bold text-sky-300 tabular shrink-0">03</span>
      <div>
        <div class="text-base font-bold text-white mb-1">相对传统方案好在哪里：四维横评与本地 Codex CLI 实测</div>
        <p class="text-xs text-slate-300 leading-relaxed m-0">正面对比 Markdown、预置卡片 JSON 与 Raw HTML，用真实生成的字符/Token 数据、源码形变与实时 Playground 验证。</p>
      </div>
    </div>
  </div>
</div>

<!--
文章最精彩的地方不是炫酷 UI，而是一个克制的工程取舍：如何在“表达力”“Token 效率”“流式速度”和“移动端原生质感”四个维度里同时拿到高分。
-->

---

<div class="mb-4">
  <span class="bp-kicker mb-1.5">PART 1 · DEFINITION</span>
  <h2 class="!text-3xl m-0">Intelligent UI 是什么？</h2>
</div>

<div class="grid grid-cols-12 gap-6 items-center mt-3">
  <div class="col-span-6">
    <VisualSchematics variant="anatomy" />
  </div>
  <div class="col-span-6 space-y-3.5">
    <p class="text-sm text-slate-200 leading-relaxed m-0 pb-2 border-b border-slate-400/15">
      让模型在单条回答中<strong class="text-sky-300">按需决策</strong>：简单解释保持纯文本阅读节奏；面对比较、测算、筛选、配置任务时，直接合成任务专属的原生交互微界面。
    </p>
    <div class="flex items-start gap-3">
      <span class="w-6 h-6 rounded-md bg-sky-400/15 border border-sky-400/35 text-sky-300 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
      <div>
        <div class="text-sm font-bold text-white">Content + Interface 一体</div>
        <p class="text-xs text-slate-300 m-0 mt-0.5">不仅决定“说什么”，还根据问题语境组合滑块、表格、并排对比与动态清单。</p>
      </div>
    </div>
    <div class="flex items-start gap-3">
      <span class="w-6 h-6 rounded-md bg-sky-400/15 border border-sky-400/35 text-sky-300 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
      <div>
        <div class="text-sm font-bold text-white">按需触发的判断力（Model Judgment）</div>
        <p class="text-xs text-slate-300 m-0 mt-0.5">拒绝每条回答都硬塞卡片，保持聊天界面高信噪比是后训练的核心目标。</p>
      </div>
    </div>
    <div class="flex items-start gap-3">
      <span class="w-6 h-6 rounded-md bg-sky-400/15 border border-sky-400/35 text-sky-300 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
      <div>
        <div class="text-sm font-bold text-white">内联气泡且跨端原生</div>
        <p class="text-xs text-slate-300 m-0 mt-0.5">直接嵌入对话流，托管视觉默认值，在 Web / iOS / Android 共享原生交互手感。</p>
      </div>
    </div>
  </div>
</div>

<!--
过去的 ChatGPT 只能输出文字表格，或者靠工程师硬编码几张天气/股票卡片。Intelligent UI 把“选组件、搭布局、连状态”的能力交给了模型，但把视觉默认值和安全边界牢牢留在系统里。
-->

---

<div class="mb-4">
  <span class="bp-kicker mb-1.5">PART 1 · RESPONSE FORMAT</span>
  <h2 class="!text-3xl m-0">为什么选择 Markdown + JSX + 轻量 JS？</h2>
</div>

<div class="grid grid-cols-12 gap-6 items-stretch mt-3">
  <div class="col-span-6 flex flex-col justify-between">
    <div class="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2">
      <span>OpenAI 代表示例 · Cookie Stand Calculator</span>
      <span class="text-sky-300">MDX-style DSL</span>
    </div>

```jsx
## Cookie Stand Calculator
const [n, setN] = useState(10);

Total Revenue: ${n * 2}

<button onClick={() => setN(n + 1)}>
  Sell a cookie
</button>
```

  <div class="bp-panel px-3.5 py-2.5 text-xs text-slate-300 mt-3">
    直接复用模型预训练语料中最熟悉的 <strong>Markdown + React JSX</strong> 心智，无需从零发明陌生的私有字节码协议。
  </div>
  </div>
  <div class="col-span-6 bp-panel p-5 flex flex-col justify-between">
    <div class="text-xs font-mono text-sky-300 uppercase tracking-wider">Constraint Architecture · 为什么限制自由度反而更强？</div>
    <div class="space-y-3.5 my-auto">
      <div class="pl-3.5 border-l-2 border-sky-400">
        <div class="font-bold text-sm text-white mb-0.5">受限语义原语取代任意 HTML/CSS</div>
        <p class="text-xs text-slate-300 m-0">模型拼装 <code>&lt;Card&gt;</code>、<code>&lt;Grid&gt;</code>、<code>&lt;Slider&gt;</code>、<code>&lt;Table&gt;</code>，彻底剥离 <code>&lt;div style="..."&gt;</code> 像素噪音。</p>
      </div>
      <div class="pl-3.5 border-l-2 border-slate-500">
        <div class="font-bold text-sm text-white mb-0.5">宿主设计系统托管“好默认值”</div>
        <p class="text-xs text-slate-300 m-0">间距、圆角、暗/亮色对比度与无障碍属性由平台渲染层统一兜底，杜绝界面风格漂移。</p>
      </div>
      <div class="pl-3.5 border-l-2 border-slate-500">
        <div class="font-bold text-sm text-white mb-0.5">后训练预算聚焦 Judgment 与信息结构</div>
        <p class="text-xs text-slate-300 m-0">不浪费注意力调 margin，专注“何时该出 UI”与“如何组织数据关系最易理解”。</p>
      </div>
    </div>
  </div>
</div>

<!--
这里有个很反直觉但非常正确的决定：限制模型的自由度反而提升了输出质量和稳定性。就像给前端同学一套成熟的设计系统，大家才能专注业务交互而不是调 margin。
-->

---

<div class="mb-2">
  <span class="bp-kicker mb-1.5">PART 2 · END-TO-END PIPELINE</span>
  <h2 class="!text-3xl m-0">一条回答怎样从模型输出变成可交互界面？</h2>
</div>

<PipelineDiagram />

<!--
整条链路的核心目标是兼顾“聊天流式速度”和“迷你应用交互性”。用户不需要等所有 token 输出完才看到界面，也不用每点一次按钮就再请求一次大模型。
-->

---

<div class="mb-3">
  <span class="bp-kicker mb-1.5">PART 2 · DEEP DIVE ①</span>
  <h2 class="!text-3xl m-0">服务端流式编译器与渐进渲染</h2>
</div>

<VisualSchematics variant="stream" />

<div class="grid grid-cols-2 gap-5 mt-3.5">
  <div class="bp-panel p-4 border-rose-400/25">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono font-bold text-rose-300">传统阻塞路径 · RAW HTML</span>
      <span class="bp-badge-no">需等闭合</span>
    </div>
    <p class="text-xs text-slate-300 leading-relaxed m-0">
      完整前端代码往往必须等 <code>&lt;style&gt;</code>、DOM 标签与 <code>&lt;script&gt;</code> 全部闭合后才能安全挂载；生成中途的未闭合片段极易造成布局闪烁或脚本报错。
    </p>
  </div>
  <div class="bp-panel-accent p-4">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs font-mono font-bold text-sky-300">增量编译网关 · INTELLIGENT UI</span>
      <span class="bp-badge-ok">流式就绪</span>
    </div>
    <p class="text-xs text-slate-200 leading-relaxed m-0">
      按 token 流容忍中间语法态，将已闭合子树先行编译为 <strong>JS 程序 + 结构化 JSON</strong> 并校验原语白名单；回答尚未生成结束，前半段控件已可点击拖动。
    </p>
  </div>
</div>

<!--
这一层是“不像 WebView、也不卡首屏”的关键。服务端编译器扮演了安全网关与格式翻译官的双重角色，把不稳定的文本流变成确定性的 UI 树。
-->

---

<div class="mb-2.5">
  <span class="bp-kicker mb-1">PART 2 · DEEP DIVE ②</span>
  <h2 class="!text-[1.75rem] m-0">客户端沙箱、安全红队与平台原生渲染</h2>
</div>

<div class="grid grid-cols-12 gap-5 items-center mt-1.5">
  <div class="col-span-6">
    <VisualSchematics variant="sandbox" />
  </div>
  <div class="col-span-6 space-y-2">
    <div class="bp-panel px-3.5 py-2.5">
      <div class="text-[11px] font-mono text-sky-300 mb-0.5">01 · LOCAL STATE (0ms LLM)</div>
      <div class="text-sm font-bold text-white mb-0.5">微交互留在端侧即时计算</div>
      <p class="text-xs text-slate-300 leading-snug m-0">切换 °C/°F、拖动行程滑块或勾选清单全部在沙箱内重算状态，无需二次请求大模型。</p>
    </div>
    <div class="bp-panel px-3.5 py-2.5 border-rose-400/25">
      <div class="text-[11px] font-mono text-rose-300 mb-0.5">02 · DEFENSE IN DEPTH &amp; RED TEAM</div>
      <div class="text-sm font-bold text-white mb-0.5">最小 API 暴露 + 自动化红队攻防</div>
      <p class="text-xs text-slate-300 leading-snug m-0">阻断网络与宿主上下文访问，持续用自动化红队模拟 Prompt Injection 与数据外泄攻击。</p>
    </div>
    <div class="bp-panel px-3.5 py-2.5 border-emerald-400/25">
      <div class="text-[11px] font-mono text-emerald-300 mb-0.5">03 · NATIVE RENDERERS OVER WEBVIEW</div>
      <div class="text-sm font-bold text-white mb-0.5">彻底放弃移动端 WebView</div>
      <p class="text-xs text-slate-300 leading-snug m-0">消除聊天列表嵌 WebView 的启动卡顿、滚动割裂与崩溃，直接桥接 iOS / Android 原生组件。</p>
    </div>
  </div>
</div>

<!--
只要允许模型生成带逻辑的代码，安全就是一票否决项。OpenAI 的答案不是信任模型，而是把模型生成的程序关进受限沙箱，再用自动化红队反复验证边界。
-->

---

<div class="mb-4">
  <span class="bp-kicker mb-1.5">PART 2 · DEEP DIVE ③</span>
  <h2 class="!text-3xl m-0">工程实战：借助 Codex 把服务端 CPU 压回个位数</h2>
</div>

<div class="grid grid-cols-12 gap-6 items-center mt-3 tabular">
  <div class="col-span-6">
    <VisualSchematics variant="cpu" />
  </div>
  <div class="col-span-6 space-y-4">
    <div class="bp-panel p-4">
      <div class="text-xs font-mono text-rose-300 uppercase mb-1">上线前算力拦路虎</div>
      <p class="text-sm text-slate-200 leading-relaxed m-0">
        早期内部高并发压测中，流式解析与动态程序编译管道一度让<strong>服务端 CPU 开销翻倍（&gt;+100%）</strong>，直接威胁全量上线可行性。
      </p>
    </div>
    <div class="bp-panel-accent p-4">
      <div class="text-xs font-mono text-sky-300 uppercase mb-1">AI 工程加速 AI 产品落地</div>
      <p class="text-sm text-slate-200 leading-relaxed m-0">
        工程团队借助 <strong>Codex</strong> 定向剖析编译与运行时热路径，在<strong>数天内</strong>快速落地数十项解析、分配与缓存微优化，将额外 CPU 开销压降至<strong>低个位数百分比</strong>。
      </p>
    </div>
  </div>
</div>

<!--
这是一个非常值得工程团队借鉴的真实数据：新范式上线前总会遇到意料之外的算力成本，先用真实压测暴露瓶颈，再借助编程 Agent 批量做定向剖析和微优化，可以把看似不可行的开销压回可控区间。
-->

---

<div class="mb-3">
  <span class="bp-kicker mb-1.5">PART 3 · FOUR-WAY TRADE-OFFS</span>
  <h2 class="!text-3xl m-0">四维横评：为什么不是 Markdown / HTML / 预置卡片？</h2>
  <p class="text-xs text-slate-400 mt-1 m-0">统一锚点场景：对比东京 vs 旧金山 5 天天气、计算温差、支持 °C/°F 切换与 1–5 天动态行李清单</p>
</div>

<div class="mt-3 bp-panel overflow-hidden">
  <table class="obs-table">
    <thead>
      <tr><th>技术方案</th><th>定制对比表达力</th><th>Token 紧凑度</th><th>端侧本地交互</th><th>流式渐进体验</th><th>移动端原生质感</th></tr>
    </thead>
    <tbody>
      <tr><td class="font-semibold text-white">Markdown</td><td class="text-slate-300">中（仅静态文本/表格）</td><td class="font-mono text-slate-200">极高（基准最省）</td><td><span class="bp-badge-no">静态无交互</span></td><td><span class="bp-badge-ok">流式友好</span></td><td class="text-slate-200">高（原生文本渲染）</td></tr>
      <tr><td class="font-semibold text-white">Prebuilt Card JSON</td><td class="text-rose-300">低（只能堆两张单城卡）</td><td class="font-mono text-slate-200">高</td><td class="text-slate-300">锁死在固定 Schema</td><td><span class="bp-badge-ok">结构友好</span></td><td class="text-slate-200">极高（固定原生卡）</td></tr>
      <tr><td class="font-semibold text-white">Raw HTML + CSS + JS</td><td class="text-slate-200">极高（任意 DOM 布局）</td><td class="font-mono text-rose-300">低（CSS 样板膨胀）</td><td><span class="bp-badge-ok">脚本交互</span></td><td><span class="bp-badge-no">需等闭合</span></td><td class="text-rose-300">低（WebView 割裂）</td></tr>
      <tr class="highlight"><td class="text-sky-300">Intelligent UI (MDX/JSX)</td><td class="text-white">高（语义原语自由组合）</td><td class="font-mono text-sky-300">较高（比 HTML 省 30.2%）</td><td><span class="bp-badge-ok">沙箱零往返</span></td><td><span class="bp-badge-ok">增量编译</span></td><td class="text-emerald-300">高（映射原生组件）</td></tr>
    </tbody>
  </table>
</div>

<!--
没有哪一种旧方案能同时满足“表达力、效率、原生质感、安全边界”四个条件，这才是 OpenAI 愿意自建一整套编译与运行时栈的根本原因。
-->

---

<div class="mb-3">
  <span class="bp-kicker mb-1.5">PART 3 · CODEX CLI BENCHMARK</span>
  <h2 class="!text-3xl m-0">本地 Codex CLI 四态真实对比实验</h2>
  <p class="text-xs font-mono text-slate-400 mt-1 m-0 tabular">cospan → codex · model=gpt-6.2-sol · effort=high · readonly · 177.5s · Job codex-261221172020-b2ab1e</p>
</div>

<div class="grid grid-cols-12 gap-5 items-stretch mt-3 tabular">
  <div class="col-span-7 bp-panel overflow-hidden flex flex-col justify-between">
    <table class="obs-table">
      <thead>
        <tr><th>实测产出格式</th><th class="!text-right">Chars</th><th class="!text-right">Lines</th><th class="!text-right">~Tokens*</th><th>交互与对比</th></tr>
      </thead>
      <tbody>
        <tr><td>Markdown</td><td class="font-mono text-right">1,940</td><td class="font-mono text-right">52</td><td class="font-mono text-right">~485</td><td><span class="bp-badge-no">静态表格</span></td></tr>
        <tr><td>Prebuilt Card JSON</td><td class="font-mono text-right">2,407</td><td class="font-mono text-right">106</td><td class="font-mono text-right">~602</td><td><span class="bp-badge-no">无温差/清单</span></td></tr>
        <tr><td>Raw HTML + CSS + JS</td><td class="font-mono text-right text-rose-300">9,786</td><td class="font-mono text-right">185</td><td class="font-mono text-right text-rose-300">~2,447</td><td class="text-xs text-rose-300">WebView / 样式膨胀</td></tr>
        <tr class="highlight"><td class="text-sky-300">Intelligent UI</td><td class="font-mono text-right text-sky-300">6,827</td><td class="font-mono text-right">191</td><td class="font-mono text-right text-sky-300">~1,707</td><td><span class="bp-badge-ok">完整交互 + 原生</span></td></tr>
      </tbody>
    </table>
    <div class="px-3.5 py-2 text-[10.5px] font-mono text-slate-400 border-t border-slate-400/12">
      *approxTokens = Math.ceil(chars / 4) · 原始产物存于 experiments/codex-intelligent-ui/raw/
    </div>
  </div>

  <div class="col-span-5 flex flex-col justify-between gap-3">
    <div class="bp-panel-accent p-4">
      <div class="text-[11px] font-mono text-sky-300 uppercase">Key Empirical Finding</div>
      <div class="text-3xl font-extrabold font-mono text-white my-1">-30.2%</div>
      <p class="text-xs text-slate-300 m-0">同等实现 °C/°F 切换、行程滑块与动态勾选清单，比 Raw HTML 节省近三成字符与估算 Token。</p>
    </div>
    <div class="bp-panel p-4 space-y-2.5 text-xs">
      <div class="flex items-center gap-2.5 font-mono"><span class="w-24 text-slate-400">Markdown</span><div class="flex-1 h-2 bg-white/10 rounded-full"><div class="h-full bg-slate-400 rounded-full" style="width:20%"></div></div><span class="w-10 text-right">20%</span></div>
      <div class="flex items-center gap-2.5 font-mono"><span class="w-24 text-slate-400">Card JSON</span><div class="flex-1 h-2 bg-white/10 rounded-full"><div class="h-full bg-slate-300 rounded-full" style="width:25%"></div></div><span class="w-10 text-right">25%</span></div>
      <div class="flex items-center gap-2.5 font-mono"><span class="w-24 text-sky-300">Intelligent UI</span><div class="flex-1 h-2 bg-white/10 rounded-full"><div class="h-full bg-sky-400 rounded-full" style="width:70%"></div></div><span class="w-10 text-right text-sky-300">70%</span></div>
      <div class="flex items-center gap-2.5 font-mono"><span class="w-24 text-rose-300">Raw HTML</span><div class="flex-1 h-2 bg-white/10 rounded-full"><div class="h-full bg-rose-400 rounded-full" style="width:100%"></div></div><span class="w-10 text-right text-rose-300">100%</span></div>
    </div>
  </div>
</div>

<!--
这不是拍脑袋编的表格，而是我们刚刚用 cospan 调本地 Codex CLI 跑出来的真实输出。同样实现 °C/°F 切换、滑块和勾选清单，Intelligent UI 比 Raw HTML 省掉了约 30.2% 的字符和估算 Token。
-->

---

<div class="flex items-end justify-between mb-3">
  <div>
    <span class="bp-kicker mb-1.5">PART 3 · SHIKI MAGIC MOVE</span>
    <h2 class="!text-3xl m-0">实测代码片段对照（按 → 键步进平滑形变）</h2>
  </div>
  <div class="flex items-center gap-2 text-[11px] font-mono text-slate-400 tabular">
    <span class="bp-chip">Step 1: Raw CSS 样板</span>
    <span>→</span>
    <span class="bp-chip">Step 2: 僵化 JSON</span>
    <span>→</span>
    <span class="bp-kicker">Step 3: 语义原语</span>
  </div>
</div>

````md magic-move {lines: true}
```html
<!-- Raw HTML：前 28 行全在手写 CSS 规则与响应式样板（总计 9,786 chars） -->
<style>
  #weather-compare { font-family: system-ui, sans-serif; max-width: 900px; }
  #weather-compare .summary { display: grid; grid-template-columns: repeat(2, 1fr); }
  #weather-compare .metric strong { font-size: 1.8rem; color: #1d4ed8; }
  #weather-compare input[type='range'] { flex: 1; accent-color: #2563eb; }
  @media (max-width: 540px) { #weather-compare .summary { gap: 8px; } }
</style>
```
```json
// Prebuilt Card JSON：只能塞进两张独立单城卡（总计 2,407 chars，无温差计算与清单）
{
  "cards": [
    { "type": "weather_forecast", "data": { "location": { "city": "Tokyo" }, "forecast": [...] } },
    { "type": "weather_forecast", "data": { "location": { "city": "San Francisco" }, "forecast": [...] } }
  ]
}
```
```jsx
// Intelligent UI：零样式噪音，每一行都留给状态逻辑与受限原语（6,827 chars，省 30.2%）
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

<div class="flex items-center justify-between mb-2">
  <div>
    <span class="bp-kicker mb-1">LIVE PLAYGROUND · VUE 3 SANDBOX</span>
    <h2 class="!text-2xl m-0">交互式复现：流式输出回放 + 本地状态零 LLM 往返</h2>
  </div>
  <a href="/" class="portal-nav-link">← 对比门户</a>
</div>

<IntelligentUiPlayground />

<!--
大家可以现场点一下 °C/°F、拖动 1–5 天滑块、勾选清单，以及点击右下角 Sell 按钮体验 OpenAI 经典的 Cookie Stand 计数器；点左侧 Replay 则可模拟流式生成过程中界面逐步就绪。
-->

---

<div class="h-full flex flex-col justify-between py-2">
  <div>
    <span class="bp-kicker mb-2">SUMMARY &amp; ENGINEERING TAKEAWAYS</span>
    <h2 class="!text-4xl m-0">三条可直接落地的工程启示</h2>
  </div>

  <div class="grid grid-cols-12 gap-5 my-auto">
    <div class="col-span-5 bp-panel-accent p-6 flex flex-col justify-between">
      <span class="font-mono text-3xl font-extrabold text-sky-300 tabular">01</span>
      <div class="mt-4">
        <div class="text-lg font-bold text-white mb-2">约束即生产力</div>
        <p class="text-xs text-slate-200 leading-relaxed m-0">
          给模型一套<strong>受限语义原语 + 高质量默认设计系统</strong>，远比让它自由手写 HTML/CSS 更省 Token（实测省 30.2%）、更稳定，也让后训练专注在何时出 UI 的判断力上。
        </p>
      </div>
    </div>
    <div class="col-span-7 flex flex-col justify-between gap-4">
      <div class="bp-panel p-4.5 flex items-start gap-4">
        <span class="font-mono text-xl font-bold text-sky-300 tabular">02</span>
        <div>
          <div class="text-base font-bold text-white mb-1">把微交互下沉到端侧隔离沙箱</div>
          <p class="text-xs text-slate-300 leading-relaxed m-0">AI 负责生成结构与状态规则，单位换算、滑块筛选与勾选交给端侧即时重算，拒绝每次点击再等一轮模型推理。</p>
        </div>
      </div>
      <div class="bp-panel p-4.5 flex items-start gap-4">
        <span class="font-mono text-xl font-bold text-sky-300 tabular">03</span>
        <div>
          <div class="text-base font-bold text-white mb-1">按复杂度渐进演进技术栈</div>
          <p class="text-xs text-slate-300 leading-relaxed m-0">内部工具可先从 Markdown + MDX 受限组件卡片起步；当高频定制查询与移动端原生体验成为刚需时，再引入增量编译器与自动化红队沙箱。</p>
        </div>
      </div>
    </div>
  </div>
  <div class="flex items-center justify-between border-t border-slate-400/18 pt-4">
    <div class="text-xl font-extrabold text-white">Q &amp; A · Thank You</div>
    <a href="/" class="portal-nav-link">← 返回对比门户体验 Animotion / React+MDX / Marp</a>
  </div>
</div>

<!--
最后留给大家三条可落地的工程建议：先设计好自己的受限组件原语和默认值，再考虑沙箱执行与流式编译。欢迎提问，也欢迎回到对比门户切换其他三套演示技术栈感受不同风格。
-->
