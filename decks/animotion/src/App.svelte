<script lang="ts">
  import Presentation from './lib/components/Presentation.svelte'
  import Slide from './lib/components/Slide.svelte'
  import Transition from './lib/components/Transition.svelte'
  import PipelineMorph from './lib/components/PipelineMorph.svelte'
  import IntelligentUiDemo from './lib/components/IntelligentUiDemo.svelte'
  import StageVisuals from './lib/components/StageVisuals.svelte'
</script>

<a href="/" class="kinetic-portal-pill">← 对比门户</a>

<Presentation>
  <!-- S01 Cover -->
  <Slide animate animateId="hero">
    <div class="grid grid-cols-12 gap-8 items-center">
      <div class="col-span-7">
        <div class="flex items-center gap-2.5 mb-5">
          <span class="mono text-[11px] px-3 py-1 rounded-full bg-indigo-500/18 border border-indigo-400/45 text-indigo-200">
            OPENAI ENGINEERING · DEC 2026
          </span>
          <span class="mono text-[11px] px-3 py-1 rounded-full bg-white/5 border border-white/15 text-slate-300">
            SVELTE 5 + REVEAL.JS 6
          </span>
        </div>
        <h1 data-id="title" class="text-[3.35rem] font-extrabold leading-[1.06] text-white mb-5">
          How OpenAI Built<br />
          <span class="text-indigo-300">Intelligent UI</span> in ChatGPT
        </h1>
        <p class="text-lg text-slate-300 leading-relaxed max-w-xl mb-7">
          当回答从静态 Markdown 进化为原生可交互微界面：端到端流式编译栈拆解与本机 <span class="mono text-indigo-300">Codex CLI</span> 四态实测基准。
        </p>
        <div class="grid grid-cols-3 gap-4 pt-4 border-t border-indigo-200/15 mono text-xs text-slate-400 tabular">
          <div><strong class="text-indigo-300 block mb-0.5">01 · PARADIGM</strong>Content + Interface</div>
          <div><strong class="text-indigo-300 block mb-0.5">02 · RUNTIME</strong>AST → Sandbox → Native</div>
          <div><strong class="text-indigo-300 block mb-0.5">03 · BENCHMARK</strong>-30.2% vs Raw HTML</div>
        </div>
      </div>
      <div class="col-span-5">
        <StageVisuals variant="cover" />
      </div>
    </div>
    <aside class="notes">今天我们拆解 OpenAI 刚刚发布的工程文章《How we built Intelligent UI in ChatGPT》，用约 20 分钟讲清三件事：它是什么、一条回答怎样变成可交互界面，以及它为什么比 Markdown、Raw HTML 和预置卡片更适合 AI 对话产品。</aside>
  </Slide>

  <!-- S02 Agenda -->
  <Slide animate animateId="hero">
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-2">00 · ARCHITECTURAL AGENDA</div>
    <h2 data-id="title" class="text-4xl font-extrabold text-white mb-6">今天要讲清的三件事</h2>
    <div class="grid grid-cols-12 gap-6 items-stretch">
      <div class="col-span-4 kinetic-card-accent p-6 flex flex-col justify-between">
        <div>
          <div class="mono text-xs text-indigo-200 uppercase mb-2">Engineering Thesis</div>
          <p class="text-base font-semibold text-white leading-relaxed m-0">
            真正难的不是生成花哨卡片，而是在表达力、Token 紧凑度、流式首屏速度与移动端原生体验四者间同时拿高分。
          </p>
        </div>
        <div class="mono text-[11px] text-slate-300 pt-4 border-t border-indigo-200/20 space-y-1 tabular">
          <div>Author: Andrew Chen &amp; Ethan Kay</div>
          <div class="text-indigo-300">Job: codex-261221172020-b2ab1e</div>
        </div>
      </div>
      <div class="col-span-8 kinetic-card divide-y divide-indigo-200/12 flex flex-col justify-between">
        <div class="p-5 flex items-start gap-5">
          <span class="mono text-2xl font-bold text-indigo-300 tabular">01</span>
          <div>
            <div class="text-lg font-bold text-white mb-1">Intelligent UI 是什么：按需触发的微界面</div>
            <p class="text-sm text-slate-300 m-0">Content + Interface 一体化，让模型自主判断何时保持纯文本、何时合成内联交互组件。</p>
          </div>
        </div>
        <div class="p-5 flex items-start gap-5">
          <span class="mono text-2xl font-bold text-indigo-300 tabular">02</span>
          <div>
            <div class="text-lg font-bold text-white mb-1">从模型输出到原生可交互界面：四阶段流水线</div>
            <p class="text-sm text-slate-300 m-0">受限 MDX/JSX 原语、服务端增量 AST 编译、客户端隔离沙箱、原生渲染器与 Codex 降本实战。</p>
          </div>
        </div>
        <div class="p-5 flex items-start gap-5">
          <span class="mono text-2xl font-bold text-indigo-300 tabular">03</span>
          <div>
            <div class="text-lg font-bold text-white mb-1">相对传统方案好在哪里：四维横评与真实实测</div>
            <p class="text-sm text-slate-300 m-0">对比 Markdown / 预置卡片 / Raw HTML，结合本机 Codex CLI 四态产出数据与 Svelte 5 实时沙箱验证。</p>
          </div>
        </div>
      </div>
    </div>
    <aside class="notes">文章最精彩的地方不是炫酷 UI，而是一个克制的工程取舍：如何在表达力、Token 效率、流式速度和移动端原生质感四个维度同时拿到高分。</aside>
  </Slide>

  <!-- S03 Definition -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-2">PART 1 · DEFINITION</div>
    <h2 class="text-4xl font-extrabold text-white mb-5">Intelligent UI 是什么？</h2>
    <div class="grid grid-cols-12 gap-7 items-center">
      <div class="col-span-6">
        <StageVisuals variant="anatomy" />
      </div>
      <div class="col-span-6 space-y-3.5">
        <p class="text-base text-slate-200 leading-relaxed m-0 pb-2 border-b border-indigo-200/15">
          模型在单条回答中<span class="text-indigo-300 font-semibold">按需判断</span>：简单解释继续写 Markdown；遇到对比、测算、筛选、配置任务时，直接合成<span class="text-white font-semibold">原生可交互微界面</span>。
        </p>
        <Transition order={1} class="kinetic-card p-3.5">
          <div class="mono text-[11px] text-indigo-300 mb-0.5">01 · CONTENT + INTERFACE</div>
          <div class="font-bold text-sm text-white">表达与界面一体合成</div>
          <p class="text-xs text-slate-300 m-0 mt-0.5">不仅决定回答内容，还实时组合滑块、表格、并排对比与动态清单。</p>
        </Transition>
        <Transition order={2} class="kinetic-card p-3.5">
          <div class="mono text-[11px] text-indigo-300 mb-0.5">02 · MODEL JUDGMENT</div>
          <div class="font-bold text-sm text-white">按需触发守护信噪比</div>
          <p class="text-xs text-slate-300 m-0 mt-0.5">不是每条回答都硬塞卡片，保持对话界面的阅读节奏是后训练核心指标。</p>
        </Transition>
        <Transition order={3} class="kinetic-card p-3.5">
          <div class="mono text-[11px] text-indigo-300 mb-0.5">03 · INLINE &amp; NATIVE</div>
          <div class="font-bold text-sm text-white">内联气泡且跨端原生</div>
          <p class="text-xs text-slate-300 m-0 mt-0.5">直接嵌在聊天气泡内，共享设计系统默认值并原生响应各平台手势。</p>
        </Transition>
      </div>
    </div>
    <aside class="notes">过去的 ChatGPT 只能输出文字表格，或硬编码几张天气/股票卡片。Intelligent UI 把选组件、搭布局、连状态交给了模型，把视觉默认值与安全边界留在系统里。</aside>
  </Slide>

  <!-- S04 Syntax -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-2">PART 1 · RESPONSE FORMAT</div>
    <h2 class="text-4xl font-extrabold text-white mb-5">核心格式：为什么是 Markdown + JSX + 轻量 JS？</h2>
    <div class="grid grid-cols-12 gap-6 items-stretch">
      <div class="col-span-6 kinetic-card p-5 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mono text-[11px] text-slate-400 mb-2.5">
            <span>OpenAI 代表示例 · Cookie Stand Calculator</span>
            <span class="text-indigo-300">MDX DSL</span>
          </div>
          <pre class="mono text-sm leading-relaxed text-indigo-100 bg-[#05060f] p-4 rounded-xl border border-indigo-200/15 overflow-x-auto m-0">## Cookie Stand Calculator
const [n, setN] = useState(10);

Total Revenue: $&#123;n * 2&#125;

&lt;button onClick=&#123;() =&gt; setN(n + 1)&#125;&gt;
  Sell a cookie
&lt;/button&gt;</pre>
        </div>
        <p class="text-xs text-slate-300 mt-3 mb-0">直接复用模型预训练最熟悉的 MDX / React 语义，免去私有协议对齐成本。</p>
      </div>
      <div class="col-span-6 kinetic-card p-5 flex flex-col justify-between">
        <div class="mono text-xs text-indigo-300 uppercase tracking-wider">Constraint Philosophy · 受限原语的三重收益</div>
        <div class="space-y-4 my-auto">
          <div class="pl-4 border-l-2 border-indigo-400">
            <div class="font-bold text-white text-sm mb-1">受限语义原语代替任意 div / CSS</div>
            <p class="text-xs text-slate-300 m-0">拼装 <code>&lt;Card&gt;</code>、<code>&lt;Grid&gt;</code>、<code>&lt;Slider&gt;</code>、<code>&lt;Table&gt;</code>，消除内联样式膨胀。</p>
          </div>
          <div class="pl-4 border-l-2 border-slate-500">
            <div class="font-bold text-white text-sm mb-1">宿主设计系统托管美观默认值</div>
            <p class="text-xs text-slate-300 m-0">字号、间距、暗亮主题与无障碍对比度统一兜底，视觉天然一致。</p>
          </div>
          <div class="pl-4 border-l-2 border-slate-500">
            <div class="font-bold text-white text-sm mb-1">后训练预算聚焦 Judgment</div>
            <p class="text-xs text-slate-300 m-0">无需消耗参数微调像素，专注于“何时出 UI”以及“怎样组织信息最好懂”。</p>
          </div>
        </div>
      </div>
    </div>
    <aside class="notes">限制模型的自由度反而提升了输出质量和稳定性。就像给前端工程师成熟的设计系统，大家才能专注业务交互而不是调 margin。</aside>
  </Slide>

  <!-- S05 Pipeline Overview -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-2">PART 2 · END-TO-END PIPELINE</div>
    <h2 class="text-4xl font-extrabold text-white mb-1">从模型输出到可交互界面：四阶段流水线</h2>
    <PipelineMorph />
    <aside class="notes">整条链路兼顾“聊天流式速度”和“迷你应用交互性”：不需要等所有 token 输出完才渲染，也不需要每点一次按钮就再请求一次大模型。</aside>
  </Slide>

  <!-- S06 Server Compiler -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-2">PART 2 · DEEP DIVE ①</div>
    <h2 class="text-4xl font-extrabold text-white mb-4">服务端流式编译器与渐进渲染</h2>
    <StageVisuals variant="stream" />
    <div class="grid grid-cols-2 gap-5 mt-4">
      <div class="kinetic-card p-5 border-rose-400/30">
        <div class="flex items-center justify-between mb-2">
          <span class="mono text-xs text-rose-300 font-bold">TRADITIONAL · RAW HTML</span>
          <StageVisuals variant="no" label="闭合阻塞" />
        </div>
        <p class="text-xs text-slate-300 leading-relaxed m-0">
          必须等待标签、CSS 与脚本完整闭合才能安全挂载执行；半截代码易报错或引发样式闪烁，真正可交互时刻严重滞后。
        </p>
      </div>
      <div class="kinetic-card-accent p-5">
        <div class="flex items-center justify-between mb-2">
          <span class="mono text-xs text-indigo-200 font-bold">INTELLIGENT UI · INCREMENTAL AST</span>
          <StageVisuals variant="ok" label="渐进就绪" />
        </div>
        <p class="text-xs text-slate-200 leading-relaxed m-0">
          按 token 流解析增量 AST/IR 并校验原语白名单，先行将合法子树编译为 <strong>JS 程序 + JSON</strong>；回答未结束，前半段控件已可操作。
        </p>
      </div>
    </div>
    <aside class="notes">服务端编译器同时扮演安全网关与格式翻译官的双重角色，把不稳定的模型文本流变成确定性的 UI 树。</aside>
  </Slide>

  <!-- S07 Sandbox & Native -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-2">PART 2 · DEEP DIVE ②</div>
    <h2 class="text-4xl font-extrabold text-white mb-5">客户端沙箱、安全红队与平台原生渲染</h2>
    <div class="grid grid-cols-12 gap-6 items-center">
      <div class="col-span-6">
        <StageVisuals variant="sandbox" />
      </div>
      <div class="col-span-6 space-y-3.5">
        <div class="kinetic-card p-4">
          <div class="mono text-xs text-indigo-300 mb-1">ZERO ROUND-TRIP</div>
          <div class="text-base font-bold text-white mb-1">本地状态毫秒级响应</div>
          <p class="text-xs text-slate-300 m-0">单位换算、滑块筛选与勾选框在客户端沙箱内直接重算，零二次 LLM 推理延迟。</p>
        </div>
        <div class="kinetic-card p-4 border-rose-400/30">
          <div class="mono text-xs text-rose-300 mb-1">AUTOMATED RED TEAMING</div>
          <div class="text-base font-bold text-white mb-1">最小 API 暴露 + 自动化红队</div>
          <p class="text-xs text-slate-300 m-0">隔离宿主敏感上下文，持续运行自动化红队抵御 Prompt Injection 与数据外泄。</p>
        </div>
        <div class="kinetic-card p-4 border-emerald-400/30">
          <div class="mono text-xs text-emerald-300 mb-1">NATIVE OVER WEBVIEW</div>
          <div class="text-base font-bold text-white mb-1">彻底放弃移动端 WebView</div>
          <p class="text-xs text-slate-300 m-0">规避 WebView 启动慢、滚动割裂与高内存崩溃，直接桥接各端原生 UI 组件。</p>
        </div>
      </div>
    </div>
    <aside class="notes">只要模型生成带逻辑的代码，安全就是一票否决项。把代码关进受限沙箱并用自动化红队验证边界，才是可规模化的工程解法。</aside>
  </Slide>

  <!-- S08 CPU Optimization -->
  <Slide animate animateId="metrics">
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-2">PART 2 · DEEP DIVE ③</div>
    <h2 class="text-4xl font-extrabold text-white mb-5">工程实战：Codex 把服务端 CPU 压回个位数</h2>
    <div class="grid grid-cols-12 gap-6 items-center tabular">
      <div class="col-span-6">
        <StageVisuals variant="cpu" />
      </div>
      <div class="col-span-6 space-y-4">
        <div class="kinetic-card p-5 border-rose-400/30">
          <div class="mono text-xs text-rose-300 mb-1">EARLY LOAD TEST CLIFF</div>
          <div class="text-base font-bold text-white mb-1">压测初期服务端 CPU 翻倍（&gt;+100%）</div>
          <p class="text-xs text-slate-300 leading-relaxed m-0">高并发流式 AST 解析与动态编译一度成为阻碍全量上线的最大算力瓶颈。</p>
        </div>
        <div class="kinetic-card-accent p-5">
          <div class="mono text-xs text-indigo-200 mb-1">AI ACCELERATING AI INFRA</div>
          <div class="text-base font-bold text-white mb-1">数天内压降至低个位数百分比</div>
          <p class="text-xs text-slate-200 leading-relaxed m-0">团队借助 Codex 剖析热路径，密集落地数十项编译与缓存微优化，顺利推向全量。</p>
        </div>
      </div>
    </div>
    <aside class="notes">这是一个非常值得工程团队借鉴的真实数据：新范式上线前必遇算力悬崖，用 Codex 剖析热点并快速迭代数十项优化，最终把成本压到低个位数百分比。</aside>
  </Slide>

  <!-- S09 Four-way Matrix -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-2">PART 3 · TRADE-OFFS</div>
    <h2 class="text-4xl font-extrabold text-white mb-2">四维横评：为什么不是旧方案？</h2>
    <p class="text-xs text-slate-400 mb-4">统一锚点：对比东京 vs 旧金山 5 天天气、计算温差、°C/°F 切换与 1–5 天动态行李清单</p>
    <div class="kinetic-card overflow-hidden">
      <table class="w-full text-sm border-collapse tabular">
        <thead>
          <tr class="mono text-xs text-slate-400 border-b border-indigo-200/20 bg-white/[0.03]">
            <th class="text-left p-3">方案</th>
            <th class="text-left p-3">定制对比</th>
            <th class="text-left p-3">Token 效率</th>
            <th class="text-left p-3">本地交互</th>
            <th class="text-left p-3">流式就绪</th>
            <th class="text-left p-3">移动端原生</th>
          </tr>
        </thead>
        <tbody class="text-xs">
          <tr class="border-b border-white/8"><td class="p-3 font-semibold">Markdown</td><td class="p-3 text-slate-300">静态文本表格</td><td class="p-3 mono text-slate-200">极高</td><td class="p-3"><StageVisuals variant="no" label="静态" /></td><td class="p-3"><StageVisuals variant="ok" label="原生流式" /></td><td class="p-3 text-slate-200">高</td></tr>
          <tr class="border-b border-white/8"><td class="p-3 font-semibold">Prebuilt Card JSON</td><td class="p-3 text-rose-300">只能堆两张单城卡</td><td class="p-3 mono text-slate-200">高</td><td class="p-3 text-slate-300">锁死在固定 Schema</td><td class="p-3"><StageVisuals variant="ok" label="结构友好" /></td><td class="p-3 text-slate-200">极高</td></tr>
          <tr class="border-b border-white/8"><td class="p-3 font-semibold">Raw HTML + CSS + JS</td><td class="p-3 text-slate-200">极高</td><td class="p-3 text-rose-300 mono">低（样板膨胀）</td><td class="p-3"><StageVisuals variant="ok" label="脚本交互" /></td><td class="p-3"><StageVisuals variant="no" label="需等闭合" /></td><td class="p-3 text-rose-300">低（WebView）</td></tr>
          <tr class="bg-indigo-500/18 font-semibold"><td class="p-3 text-indigo-200">Intelligent UI</td><td class="p-3 text-white">高（语义原语组合）</td><td class="p-3 text-indigo-200 mono">较高（-30.2%）</td><td class="p-3"><StageVisuals variant="ok" label="沙箱零往返" /></td><td class="p-3"><StageVisuals variant="ok" label="增量编译" /></td><td class="p-3 text-emerald-300">高（原生组件）</td></tr>
        </tbody>
      </table>
    </div>
    <aside class="notes">没有哪一种旧方案能同时满足表达力、效率、原生质感与安全边界，这才是 OpenAI 自建编译与运行时栈的根本原因。</aside>
  </Slide>

  <!-- S10 Codex Metrics -->
  <Slide animate animateId="metrics">
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-2">PART 3 · CODEX BENCHMARK</div>
    <h2 class="text-4xl font-extrabold text-white mb-1">本地 Codex CLI 四态真实产出指标</h2>
    <p class="mono text-xs text-slate-400 mb-5 tabular">cospan → codex · gpt-6.2-sol · effort=high · readonly · 177.5s · codex-261221172020-b2ab1e</p>
    <div class="grid grid-cols-4 gap-4 mb-5 tabular">
      <div class="kinetic-card p-4.5"><div class="mono text-xs text-slate-400">Markdown</div><div class="mono text-3xl font-bold text-slate-100 my-1">1,940</div><div class="mono text-[11px] text-slate-400">52 lines · ~485 tok</div></div>
      <div class="kinetic-card p-4.5"><div class="mono text-xs text-slate-400">Card JSON</div><div class="mono text-3xl font-bold text-slate-100 my-1">2,407</div><div class="mono text-[11px] text-slate-400">106 lines · ~602 tok</div></div>
      <div class="kinetic-card-accent p-4.5"><div class="mono text-xs text-indigo-200">Intelligent UI</div><div class="mono text-3xl font-bold text-white my-1">6,827</div><div class="mono text-[11px] text-indigo-200">191 lines · ~1,707 tok (-30.2%)</div></div>
      <div class="kinetic-card p-4.5 border-rose-400/35"><div class="mono text-xs text-rose-300">Raw HTML</div><div class="mono text-3xl font-bold text-rose-300 my-1">9,786</div><div class="mono text-[11px] text-slate-400">185 lines · ~2,447 tok</div></div>
    </div>
    <div class="kinetic-card p-4 space-y-2.5 tabular">
      <div class="flex items-center gap-3 mono text-xs"><span class="w-28 text-slate-400">Markdown</span><div class="flex-1 h-2 bg-white/10 rounded-full"><div class="h-full bg-slate-400 rounded-full" style="width:20%"></div></div><span class="w-12 text-right">20%</span></div>
      <div class="flex items-center gap-3 mono text-xs"><span class="w-28 text-slate-400">Card JSON</span><div class="flex-1 h-2 bg-white/10 rounded-full"><div class="h-full bg-slate-300 rounded-full" style="width:25%"></div></div><span class="w-12 text-right">25%</span></div>
      <div class="flex items-center gap-3 mono text-xs"><span class="w-28 text-indigo-300">Intelligent UI</span><div class="flex-1 h-2 bg-white/10 rounded-full"><div class="h-full bg-indigo-400 rounded-full" style="width:70%"></div></div><span class="w-12 text-right text-indigo-200">70%</span></div>
      <div class="flex items-center gap-3 mono text-xs"><span class="w-28 text-rose-300">Raw HTML</span><div class="flex-1 h-2 bg-white/10 rounded-full"><div class="h-full bg-rose-400 rounded-full" style="width:100%"></div></div><span class="w-12 text-right text-rose-300">100%</span></div>
    </div>
    <aside class="notes">真实数据来自 cospan 调用本地 Codex CLI 的原始产出：同样实现交互式对比与行李清单，Intelligent UI 比 Raw HTML 省掉了约 30.2% 的字符与估算 Token。</aside>
  </Slide>

  <!-- S11 Code Diff -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-2">PART 3 · REAL CODE EXCERPTS</div>
    <h2 class="text-4xl font-extrabold text-white mb-4">Token 都花在了哪里？三份原始片段对照</h2>
    <div class="grid grid-cols-3 gap-4 text-[10.5px]">
      <div class="kinetic-card p-4 border-rose-400/30">
        <div class="mono text-rose-300 font-bold mb-2">Raw HTML · 前 28 行全在写 CSS</div>
        <pre class="mono bg-[#05060f] p-3 rounded-lg text-slate-200 whitespace-pre-wrap m-0">&lt;style&gt;
#weather-compare &#123; max-width: 900px; &#125;
.summary &#123; display: grid; gap: 12px; &#125;
.metric strong &#123; font-size: 1.8rem; &#125;
input[type='range'] &#123; accent-color: #2563eb; &#125;
@media (max-width:540px) &#123; ... &#125;
&lt;/style&gt;</pre>
      </div>
      <div class="kinetic-card p-4">
        <div class="mono text-slate-300 font-bold mb-2">Card JSON · 锁死两张单城卡</div>
        <pre class="mono bg-[#05060f] p-3 rounded-lg text-slate-200 whitespace-pre-wrap m-0">&#123;
  "cards": [
    &#123; "type": "weather_forecast",
      "data": &#123; "city": "Tokyo" &#125; &#125;,
    &#123; "type": "weather_forecast",
      "data": &#123; "city": "San Francisco" &#125; &#125;
  ]
&#125;</pre>
      </div>
      <div class="kinetic-card-accent p-4">
        <div class="mono text-indigo-200 font-bold mb-2">Intelligent UI · 语义原语 + 状态</div>
        <pre class="mono bg-[#05060f] p-3 rounded-lg text-indigo-100 whitespace-pre-wrap m-0">const [unit, setUnit] = useState('C');
const [days, setDays] = useState(5);

&lt;Slider min=&#123;1&#125; max=&#123;5&#125; value=&#123;days&#125;
  onChange=&#123;setDays&#125; /&gt;
&lt;Checklist items=&#123;packingItems&#125; /&gt;</pre>
      </div>
    </div>
    <aside class="notes">Raw HTML 把注意力浪费在 CSS 像素和 DOM 胶水上；Prebuilt Card 锁死在固定 schema 里；Intelligent UI 把每一行都留给了数据关系和交互语义。</aside>
  </Slide>

  <!-- S12 Live Demo -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-1">LIVE PLAYGROUND · SVELTE 5 RUNES</div>
    <h2 class="text-3xl font-extrabold text-white mb-1">交互式复现：流式源码与本地状态即时重算</h2>
    <IntelligentUiDemo />
    <aside class="notes">现场体验 °C/°F 切换、1–5 天滑块联动温差与行李清单、Cookie Stand 计数器以及左侧流式输出回放。</aside>
  </Slide>

  <!-- S13 Takeaways -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-2">SUMMARY &amp; TAKEAWAYS</div>
    <h2 class="text-4xl font-extrabold text-white mb-6">三条可落地的工程启示</h2>
    <div class="grid grid-cols-12 gap-5 mb-7 tabular">
      <div class="col-span-5 kinetic-card-accent p-6 flex flex-col justify-between">
        <span class="mono text-3xl font-extrabold text-indigo-300">01</span>
        <div class="mt-3">
          <div class="text-lg font-bold text-white mb-2">约束即生产力</div>
          <p class="text-xs text-slate-200 leading-relaxed m-0">受限语义原语 + 高质量默认设计系统，远比自由写 CSS 更省 Token（-30.2%）、更稳定。</p>
        </div>
      </div>
      <div class="col-span-7 flex flex-col justify-between gap-4">
        <div class="kinetic-card p-4.5 flex items-start gap-4">
          <span class="mono text-xl font-bold text-indigo-300">02</span>
          <div>
            <div class="font-bold text-white mb-1">微交互留在端侧隔离沙箱</div>
            <p class="text-xs text-slate-300 leading-relaxed m-0">模型管结构与规则，点击与换算交给端侧本地状态，实现零 LLM 往返延迟。</p>
          </div>
        </div>
        <div class="kinetic-card p-4.5 flex items-start gap-4">
          <span class="mono text-xl font-bold text-indigo-300">03</span>
          <div>
            <div class="font-bold text-white mb-1">按业务复杂度渐进式演进</div>
            <p class="text-xs text-slate-300 leading-relaxed m-0">先从 Markdown / MDX 受限卡片起步，高频定制与原生诉求爆发后再引入流式编译与红队沙箱。</p>
          </div>
        </div>
      </div>
    </div>
    <div class="flex items-center justify-between border-t border-indigo-200/15 pt-4">
      <div class="text-2xl font-extrabold text-white">Q &amp; A · Thank You</div>
      <div class="mono text-xs text-slate-400">Animotion Architecture · Svelte 5 + Reveal.js 6</div>
    </div>
    <aside class="notes">总结三条可落地启示，并邀请大家通过对比门户横向体验 Slidev、React+MDX 与 Marp 版本。</aside>
  </Slide>
</Presentation>
