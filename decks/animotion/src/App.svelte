<script lang="ts">
  import Presentation from './lib/components/Presentation.svelte'
  import Slide from './lib/components/Slide.svelte'
  import Transition from './lib/components/Transition.svelte'
  import PipelineMorph from './lib/components/PipelineMorph.svelte'
  import IntelligentUiDemo from './lib/components/IntelligentUiDemo.svelte'
</script>

<Presentation>
  <!-- S01 Cover -->
  <Slide animate animateId="hero">
    <div class="flex items-center gap-3 mb-5">
      <span class="mono text-xs px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/40 text-violet-200">
        OPENAI ENGINEERING · DEC 2026
      </span>
      <span class="mono text-xs px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-200">
        ANIMOTION · SVELTE 5 + REVEAL.JS 6
      </span>
    </div>
    <h1 data-id="title" class="text-6xl font-bold tracking-tight leading-[1.08] bg-gradient-to-r from-white via-violet-200 to-cyan-300 bg-clip-text text-transparent mb-5">
      How OpenAI Built<br />Intelligent UI in ChatGPT
    </h1>
    <p class="text-xl text-slate-300 max-w-3xl leading-relaxed mb-8">
      当回答从静态 Markdown 进化为原生可交互界面：端到端流水线拆解与本地 <span class="mono text-cyan-300">Codex CLI</span> 四态实测对比。
    </p>
    <div class="flex gap-6 mono text-xs text-slate-400">
      <span>01 · 它是什么</span>
      <span>02 · 如何从输出变成交互 UI</span>
      <span>03 · 对比 Markdown / HTML / 预置卡片</span>
    </div>
    <aside class="notes">今天我们拆解 OpenAI 刚刚发布的工程文章《How we built Intelligent UI in ChatGPT》，用约 20 分钟讲清三件事：它是什么、一条回答怎样变成可交互界面，以及它为什么比 Markdown、Raw HTML 和预置卡片更适合 AI 对话产品。</aside>
  </Slide>

  <!-- S02 Agenda -->
  <Slide animate animateId="hero">
    <div class="mono text-xs text-violet-300 uppercase tracking-widest mb-2">00 · AGENDA</div>
    <h2 data-id="title" class="text-4xl font-bold text-white mb-7">今天要讲清的三件事</h2>
    <div class="grid grid-cols-3 gap-5">
      <div class="kinetic-card p-6 border-violet-400/35">
        <div class="mono text-3xl font-bold text-violet-300 mb-3">01</div>
        <div class="text-xl font-bold text-white mb-2">Intelligent UI 是什么</div>
        <p class="text-sm text-slate-300 leading-relaxed">Content + Interface 一体化，让模型按需决定何时输出文本、何时生成任务专属微应用。</p>
      </div>
      <div class="kinetic-card p-6 border-cyan-400/35">
        <div class="mono text-3xl font-bold text-cyan-300 mb-3">02</div>
        <div class="text-xl font-bold text-white mb-2">从输出到可交互界面</div>
        <p class="text-sm text-slate-300 leading-relaxed">MDX/JSX 混合语法、流式编译器、客户端沙箱、原生渲染器与 Codex 降本故事。</p>
      </div>
      <div class="kinetic-card p-6 border-emerald-400/35">
        <div class="mono text-3xl font-bold text-emerald-300 mb-3">03</div>
        <div class="text-xl font-bold text-white mb-2">相对旧方案好在哪里</div>
        <p class="text-sm text-slate-300 leading-relaxed">横评 Markdown、Raw HTML 与预置卡片，附本机 Codex CLI 四态真实产出数据与交互 Demo。</p>
      </div>
    </div>
    <aside class="notes">文章最精彩的地方不是炫酷 UI，而是一个克制的工程取舍：如何在表达力、Token 效率、流式速度和移动端原生质感四个维度同时拿到高分。</aside>
  </Slide>

  <!-- S03 Definition -->
  <Slide animate>
    <div class="mono text-xs text-cyan-300 uppercase tracking-widest mb-2">PART 1 · DEFINITION</div>
    <h2 class="text-4xl font-bold text-white mb-4">Intelligent UI 是什么？</h2>
    <p class="text-lg text-slate-200 max-w-4xl leading-relaxed mb-6">
      模型在单条回答中<span class="text-cyan-300 font-semibold">按需判断</span>：简单解释继续写 Markdown；遇到对比、测算、筛选、配置任务时，直接生成<span class="text-amber-300 font-semibold">原生可交互微界面</span>。
    </p>
    <div class="grid grid-cols-3 gap-4">
      <Transition order={1} class="kinetic-card p-5">
        <div class="mono text-xs text-violet-300 mb-2">CONTENT + INTERFACE</div>
        <div class="font-bold text-white mb-1.5">表达与界面一体</div>
        <p class="text-xs text-slate-300 leading-relaxed">不仅决定回答内容，还实时组合图表、滑块、并排对比与动态清单。</p>
      </Transition>
      <Transition order={2} class="kinetic-card p-5">
        <div class="mono text-xs text-amber-300 mb-2">MODEL JUDGMENT</div>
        <div class="font-bold text-white mb-1.5">按需触发不滥用</div>
        <p class="text-xs text-slate-300 leading-relaxed">不是每条回答都硬塞卡片，保持对话界面的信噪比与阅读节奏。</p>
      </Transition>
      <Transition order={3} class="kinetic-card p-5">
        <div class="mono text-xs text-emerald-300 mb-2">INLINE & NATIVE</div>
        <div class="font-bold text-white mb-1.5">内联且平台原生</div>
        <p class="text-xs text-slate-300 leading-relaxed">直接嵌在聊天气泡内，统一设计系统语言，原生响应手势与动画。</p>
      </Transition>
    </div>
    <aside class="notes">过去的 ChatGPT 只能输出文字表格，或硬编码几张天气/股票卡片。Intelligent UI 把选组件、搭布局、连状态交给了模型，把视觉默认值与安全边界留在系统里。</aside>
  </Slide>

  <!-- S04 Syntax -->
  <Slide animate>
    <div class="mono text-xs text-cyan-300 uppercase tracking-widest mb-2">PART 1 · FORMAT</div>
    <h2 class="text-4xl font-bold text-white mb-5">核心格式：Markdown + JSX + 轻量 JS</h2>
    <div class="grid grid-cols-12 gap-5 items-stretch">
      <div class="col-span-6 kinetic-card p-5">
        <div class="mono text-[11px] text-slate-400 mb-2">OpenAI 文章代表示例 · Cookie Stand Calculator</div>
        <pre class="mono text-sm leading-relaxed text-cyan-100 bg-[#05060f] p-4 rounded-xl border border-white/10 overflow-x-auto m-0">## Cookie Stand Calculator
const [n, setN] = useState(10);

Total Revenue: $&#123;n * 2&#125;

&lt;button onClick=&#123;() =&gt; setN(n + 1)&#125;&gt;
  Sell a cookie
&lt;/button&gt;</pre>
        <p class="text-xs text-slate-400 mt-3 mb-0">复用模型预训练最熟悉的 MDX / React 语义，大幅降低格式对齐成本。</p>
      </div>
      <div class="col-span-6 flex flex-col gap-3 justify-center">
        <div class="kinetic-card p-4 border-l-4 border-l-violet-400">
          <div class="font-bold text-white text-sm mb-1">受限原语代替任意 div / CSS</div>
          <p class="text-xs text-slate-300 m-0">使用 <code>&lt;Card&gt;</code>、<code>&lt;Grid&gt;</code>、<code>&lt;Slider&gt;</code>、<code>&lt;Table&gt;</code>，避免样式漂移与 Token 浪费。</p>
        </div>
        <div class="kinetic-card p-4 border-l-4 border-l-cyan-400">
          <div class="font-bold text-white text-sm mb-1">开箱美观的默认设计系统</div>
          <p class="text-xs text-slate-300 m-0">排版、暗亮主题与可访问性由宿主统一兜底，输出天然和谐。</p>
        </div>
        <div class="kinetic-card p-4 border-l-4 border-l-emerald-400">
          <div class="font-bold text-white text-sm mb-1">后训练聚焦 Judgment</div>
          <p class="text-xs text-slate-300 m-0">模型不用琢磨像素细节，专注判断何时出 UI 以及如何组织信息。</p>
        </div>
      </div>
    </div>
    <aside class="notes">限制模型的自由度反而提升了输出质量和稳定性。就像给前端工程师成熟的设计系统，大家才能专注业务交互而不是调 margin。</aside>
  </Slide>

  <!-- S05 Pipeline Overview -->
  <Slide animate>
    <div class="mono text-xs text-amber-300 uppercase tracking-widest mb-2">PART 2 · PIPELINE</div>
    <h2 class="text-4xl font-bold text-white mb-2">从模型输出到可交互界面：四阶段流水线</h2>
    <p class="text-sm text-slate-400 mb-2">点击任意阶段查看技术细节</p>
    <PipelineMorph />
    <aside class="notes">整条链路兼顾“聊天流式速度”和“迷你应用交互性”：不需要等所有 token 输出完才渲染，也不需要每点一次按钮就再请求一次大模型。</aside>
  </Slide>

  <!-- S06 Server Compiler -->
  <Slide animate>
    <div class="mono text-xs text-amber-300 uppercase tracking-widest mb-2">PART 2 · DEEP DIVE ①</div>
    <h2 class="text-4xl font-bold text-white mb-5">服务端流式编译器与渐进渲染</h2>
    <div class="grid grid-cols-2 gap-5">
      <div class="kinetic-card p-6 border-rose-400/30">
        <div class="mono text-xs text-rose-300 mb-3">TRADITIONAL · RAW HTML</div>
        <ul class="text-sm text-slate-300 space-y-2.5 list-disc pl-5">
          <li>必须等待标签、CSS 与脚本完整闭合才能挂载执行</li>
          <li>半截代码易报错或出现样式跳变</li>
          <li>首屏看得到字，但<strong>真正可交互</strong>非常滞后</li>
        </ul>
      </div>
      <div class="kinetic-card p-6 border-cyan-400/35">
        <div class="mono text-xs text-cyan-300 mb-3">INTELLIGENT UI · INCREMENTAL</div>
        <ul class="text-sm text-slate-200 space-y-2.5 list-disc pl-5">
          <li>按 token 流解析增量 AST/IR，优雅容忍中间态</li>
          <li>提前编译为 <strong>可执行 JS + 结构化 JSON</strong></li>
          <li>原语白名单校验与参数过滤，阻断危险结构</li>
          <li><strong>回答尚未结束，前半段控件已可操作</strong></li>
        </ul>
      </div>
    </div>
    <aside class="notes">服务端编译器同时扮演安全网关与格式翻译官的双重角色，把不稳定的模型文本流变成确定性的 UI 树。</aside>
  </Slide>

  <!-- S07 Sandbox & Native -->
  <Slide animate>
    <div class="mono text-xs text-amber-300 uppercase tracking-widest mb-2">PART 2 · DEEP DIVE ②</div>
    <h2 class="text-4xl font-bold text-white mb-5">客户端沙箱、安全红队与平台原生渲染</h2>
    <div class="grid grid-cols-3 gap-4">
      <div class="kinetic-card p-5">
        <div class="mono text-xs text-cyan-300 mb-2">ZERO ROUND-TRIP</div>
        <div class="text-lg font-bold text-white mb-2">本地状态毫秒响应</div>
        <p class="text-xs text-slate-300 leading-relaxed">单位换算、滑块筛选与勾选框在客户端沙箱内直接执行，完全不触发二次 LLM 推理。</p>
      </div>
      <div class="kinetic-card p-5 border-rose-400/30">
        <div class="mono text-xs text-rose-300 mb-2">RED TEAMING</div>
        <div class="text-lg font-bold text-white mb-2">沙箱边界 + 自动红队</div>
        <p class="text-xs text-slate-300 leading-relaxed">严格收窄可用 API；持续运行自动化红队测试，防御 Prompt Injection 与数据外泄（Exfiltration）。</p>
      </div>
      <div class="kinetic-card p-5 border-emerald-400/30">
        <div class="mono text-xs text-emerald-300 mb-2">NO WEBVIEW</div>
        <div class="text-lg font-bold text-white mb-2">放弃移动端 WebView</div>
        <p class="text-xs text-slate-300 leading-relaxed">WebView 启动慢、滚动割裂、内存开销大且偶发崩溃；原生渲染器直出平台原生组件。</p>
      </div>
    </div>
    <aside class="notes">只要模型生成带逻辑的代码，安全就是一票否决项。把代码关进受限沙箱并用自动化红队验证边界，才是可规模化的工程解法。</aside>
  </Slide>

  <!-- S08 CPU Optimization -->
  <Slide animate animateId="metrics">
    <div class="mono text-xs text-amber-300 uppercase tracking-widest mb-2">PART 2 · DEEP DIVE ③</div>
    <h2 class="text-4xl font-bold text-white mb-6">工程实战：Codex 把服务端 CPU 压回个位数</h2>
    <div class="grid grid-cols-2 gap-6">
      <div class="kinetic-card p-8 text-center border-rose-400/35">
        <div class="mono text-xs text-rose-300 mb-2">EARLY LOAD TEST</div>
        <div class="mono text-6xl font-bold text-rose-400 my-2">&gt;+100%</div>
        <div class="text-sm text-slate-300">服务端 CPU 使用率直接翻倍</div>
      </div>
      <div class="kinetic-card p-8 text-center border-emerald-400/35">
        <div class="mono text-xs text-emerald-300 mb-2">AT LAUNCH</div>
        <div class="mono text-6xl font-bold text-emerald-400 my-2">低个位数%</div>
        <div class="text-sm text-slate-200">用 Codex 剖析并在数天内落地数十项优化</div>
      </div>
    </div>
    <p class="text-sm text-slate-300 mt-6">
      用真实压测暴露热点，再借编程 Agent 批量实施编译与缓存微优化，是将高复杂度新范式推向全量的关键。
    </p>
    <aside class="notes">这是一个非常值得工程团队借鉴的真实数据：新范式上线前必遇算力悬崖，用 Codex 剖析热点并快速迭代数十项优化，最终把成本压到低个位数百分比。</aside>
  </Slide>

  <!-- S09 Four-way Matrix -->
  <Slide animate>
    <div class="mono text-xs text-emerald-300 uppercase tracking-widest mb-2">PART 3 · TRADE-OFFS</div>
    <h2 class="text-4xl font-bold text-white mb-3">四维横评：为什么不是旧方案？</h2>
    <p class="text-xs text-slate-400 mb-4">场景：对比东京 vs 旧金山 5 天天气、计算温差、°C/°F 切换与 1–5 天动态行李清单</p>
    <div class="kinetic-card overflow-hidden">
      <table class="w-full text-sm border-collapse">
        <thead>
          <tr class="mono text-xs text-slate-400 border-b border-white/20 bg-white/[0.03]">
            <th class="text-left p-3">方案</th>
            <th class="text-left p-3">定制对比</th>
            <th class="text-left p-3">Token 效率</th>
            <th class="text-left p-3">本地交互</th>
            <th class="text-left p-3">流式就绪</th>
            <th class="text-left p-3">移动端原生</th>
          </tr>
        </thead>
        <tbody class="text-xs">
          <tr class="border-b border-white/10"><td class="p-3 font-semibold">Markdown</td><td class="p-3">静态表格</td><td class="p-3 text-emerald-300 mono">极高</td><td class="p-3 text-rose-400">✗</td><td class="p-3 text-emerald-300">✓</td><td class="p-3 text-emerald-300">✓ 高</td></tr>
          <tr class="border-b border-white/10"><td class="p-3 font-semibold">Prebuilt Card JSON</td><td class="p-3 text-rose-300">只能堆两张单城卡</td><td class="p-3 text-emerald-300 mono">高</td><td class="p-3 text-amber-300">受 Schema 限制</td><td class="p-3 text-emerald-300">✓</td><td class="p-3 text-emerald-300">✓ 极高</td></tr>
          <tr class="border-b border-white/10"><td class="p-3 font-semibold">Raw HTML + CSS + JS</td><td class="p-3 text-emerald-300">极高</td><td class="p-3 text-rose-400 mono">低（样板膨胀）</td><td class="p-3 text-emerald-300">✓</td><td class="p-3 text-rose-400">✗ 需闭合</td><td class="p-3 text-rose-400">✗ WebView</td></tr>
          <tr class="bg-violet-500/15 font-semibold"><td class="p-3 text-cyan-300">Intelligent UI</td><td class="p-3 text-emerald-300">高（语义原语组合）</td><td class="p-3 text-cyan-300 mono">较高（-30.2%）</td><td class="p-3 text-emerald-300">✓ 零往返</td><td class="p-3 text-emerald-300">✓ 增量</td><td class="p-3 text-emerald-300">✓ 原生</td></tr>
        </tbody>
      </table>
    </div>
    <aside class="notes">没有哪一种旧方案能同时满足表达力、效率、原生质感与安全边界，这才是 OpenAI 自建编译与运行时栈的根本原因。</aside>
  </Slide>

  <!-- S10 Codex Metrics -->
  <Slide animate animateId="metrics">
    <div class="mono text-xs text-emerald-300 uppercase tracking-widest mb-2">PART 3 · CODEX BENCHMARK</div>
    <h2 class="text-4xl font-bold text-white mb-2">本地 Codex CLI 四态真实产出指标</h2>
    <p class="mono text-xs text-slate-400 mb-5">cospan → codex · gpt-6.2-sol · effort=high · readonly · 177.5s · codex-261221172020-b2ab1e</p>
    <div class="grid grid-cols-4 gap-4 mb-5">
      <div class="kinetic-card p-5"><div class="mono text-xs text-slate-400">Markdown</div><div class="mono text-3xl font-bold text-slate-100 my-1">1,940</div><div class="mono text-[11px] text-slate-400">52 lines · ~485 tok</div></div>
      <div class="kinetic-card p-5"><div class="mono text-xs text-amber-300">Card JSON</div><div class="mono text-3xl font-bold text-amber-200 my-1">2,407</div><div class="mono text-[11px] text-slate-400">106 lines · ~602 tok</div></div>
      <div class="kinetic-card p-5 border-cyan-400/50 bg-cyan-500/10"><div class="mono text-xs text-cyan-300">Intelligent UI</div><div class="mono text-3xl font-bold text-cyan-200 my-1">6,827</div><div class="mono text-[11px] text-cyan-300">191 lines · ~1,707 tok (-30.2%)</div></div>
      <div class="kinetic-card p-5 border-rose-400/40"><div class="mono text-xs text-rose-300">Raw HTML</div><div class="mono text-3xl font-bold text-rose-300 my-1">9,786</div><div class="mono text-[11px] text-slate-400">185 lines · ~2,447 tok</div></div>
    </div>
    <div class="kinetic-card p-4 space-y-2.5">
      <div class="flex items-center gap-3 mono text-xs"><span class="w-28 text-slate-400">Markdown</span><div class="flex-1 h-2.5 bg-white/10 rounded"><div class="h-full bg-slate-400 rounded" style="width:20%"></div></div><span class="w-12 text-right">20%</span></div>
      <div class="flex items-center gap-3 mono text-xs"><span class="w-28 text-amber-300">Card JSON</span><div class="flex-1 h-2.5 bg-white/10 rounded"><div class="h-full bg-amber-400 rounded" style="width:25%"></div></div><span class="w-12 text-right">25%</span></div>
      <div class="flex items-center gap-3 mono text-xs"><span class="w-28 text-cyan-300">Intelligent UI</span><div class="flex-1 h-2.5 bg-white/10 rounded"><div class="h-full bg-cyan-400 rounded" style="width:70%"></div></div><span class="w-12 text-right text-cyan-300">70%</span></div>
      <div class="flex items-center gap-3 mono text-xs"><span class="w-28 text-rose-300">Raw HTML</span><div class="flex-1 h-2.5 bg-white/10 rounded"><div class="h-full bg-rose-400 rounded" style="width:100%"></div></div><span class="w-12 text-right">100%</span></div>
    </div>
    <aside class="notes">真实数据来自 cospan 调用本地 Codex CLI 的原始产出：同样实现交互式对比与行李清单，Intelligent UI 比 Raw HTML 省掉了约 30.2% 的字符与估算 Token。</aside>
  </Slide>

  <!-- S11 Code Diff -->
  <Slide animate>
    <div class="mono text-xs text-emerald-300 uppercase tracking-widest mb-2">PART 3 · REAL CODE EXCERPTS</div>
    <h2 class="text-4xl font-bold text-white mb-4">Token 都花在了哪里？三份原始片段对照</h2>
    <div class="grid grid-cols-3 gap-3.5 text-[10.5px]">
      <div class="kinetic-card p-3.5 border-rose-400/30">
        <div class="mono text-rose-300 font-bold mb-2">Raw HTML · 前 28 行全在写 CSS</div>
        <pre class="mono bg-[#05060f] p-3 rounded-lg text-slate-200 whitespace-pre-wrap m-0">&lt;style&gt;
#weather-compare &#123; max-width: 900px; &#125;
.summary &#123; display: grid; gap: 12px; &#125;
.metric strong &#123; font-size: 1.8rem; &#125;
input[type='range'] &#123; accent-color: #2563eb; &#125;
@media (max-width:540px) &#123; ... &#125;
&lt;/style&gt;</pre>
      </div>
      <div class="kinetic-card p-3.5 border-amber-400/30">
        <div class="mono text-amber-300 font-bold mb-2">Card JSON · 两张单城卡片</div>
        <pre class="mono bg-[#05060f] p-3 rounded-lg text-slate-200 whitespace-pre-wrap m-0">&#123;
  "cards": [
    &#123; "type": "weather_forecast",
      "data": &#123; "city": "Tokyo" &#125; &#125;,
    &#123; "type": "weather_forecast",
      "data": &#123; "city": "San Francisco" &#125; &#125;
  ]
&#125;</pre>
      </div>
      <div class="kinetic-card p-3.5 border-cyan-400/40">
        <div class="mono text-cyan-300 font-bold mb-2">Intelligent UI · 语义原语 + 状态</div>
        <pre class="mono bg-[#05060f] p-3 rounded-lg text-cyan-100 whitespace-pre-wrap m-0">const [unit, setUnit] = useState('C');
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
    <div class="mono text-xs text-cyan-300 uppercase tracking-widest mb-1">LIVE PLAYGROUND · SVELTE 5 RUNES</div>
    <h2 class="text-3xl font-bold text-white mb-1">交互式复现：流式源码与本地状态即时重算</h2>
    <IntelligentUiDemo />
    <aside class="notes">现场体验 °C/°F 切换、1–5 天滑块联动温差与行李清单、Cookie Stand 计数器以及左侧流式输出回放。</aside>
  </Slide>

  <!-- S13 Takeaways -->
  <Slide animate>
    <div class="mono text-xs text-violet-300 uppercase tracking-widest mb-2">SUMMARY &amp; TAKEAWAYS</div>
    <h2 class="text-5xl font-bold text-white mb-7">三条可落地的工程启示</h2>
    <div class="grid grid-cols-3 gap-5 mb-8">
      <div class="kinetic-card p-6 border-t-4 border-t-violet-400">
        <div class="font-bold text-white mb-2">01 · 约束即生产力</div>
        <p class="text-xs text-slate-300 leading-relaxed m-0">受限原语 + 高质量默认设计系统，远比自由 CSS 更省 Token、更稳定。</p>
      </div>
      <div class="kinetic-card p-6 border-t-4 border-t-cyan-400">
        <div class="font-bold text-white mb-2">02 · 微交互留在端侧</div>
        <p class="text-xs text-slate-300 leading-relaxed m-0">模型管结构与规则，点击与换算交给沙箱本地状态，零 LLM 往返延迟。</p>
      </div>
      <div class="kinetic-card p-6 border-t-4 border-t-emerald-400">
        <div class="font-bold text-white mb-2">03 · 渐进式演进</div>
        <p class="text-xs text-slate-300 leading-relaxed m-0">先从 Markdown / MDX 卡片起步，定制需求爆发后再引入流式编译与沙箱。</p>
      </div>
    </div>
    <div class="flex items-center justify-between border-t border-white/10 pt-5">
      <div class="text-2xl font-bold text-white">Q &amp; A · Thank You!</div>
      <div class="mono text-xs text-slate-400">Animotion Architecture · Svelte 5 + Reveal.js 6 + Tailwind v4</div>
    </div>
    <aside class="notes">总结三条可落地启示，并邀请大家通过对比门户横向体验 Slidev、React+MDX 与 Marp 版本。</aside>
  </Slide>
</Presentation>
