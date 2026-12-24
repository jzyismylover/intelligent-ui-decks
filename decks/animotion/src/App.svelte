<script lang="ts">
  import Presentation from './lib/components/Presentation.svelte'
  import Slide from './lib/components/Slide.svelte'
  import Transition from './lib/components/Transition.svelte'
  import PipelineMorph from './lib/components/PipelineMorph.svelte'
  import IntelligentUiDemo from './lib/components/IntelligentUiDemo.svelte'
  import StageVisuals from './lib/components/StageVisuals.svelte'
  import ModuleVisuals from './lib/components/ModuleVisuals.svelte'
  import StreamingStateDemo from './lib/components/StreamingStateDemo.svelte'
  import StreamingSkeletonDemo from './lib/components/StreamingSkeletonDemo.svelte'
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
        <h1 data-id="title" class="text-[3.25rem] font-extrabold leading-[1.06] text-white mb-5">
          How OpenAI Built<br />
          <span class="text-indigo-300">Intelligent UI</span>
        </h1>
        <p class="text-lg text-slate-300 leading-relaxed max-w-xl mb-7">
          当 AI 回复不再只是 Markdown：ChatGPT 如何动态生成原生交互界面。
        </p>
        <div class="grid grid-cols-3 gap-4 pt-4 border-t border-indigo-200/15 mono text-xs text-slate-400 tabular">
          <div><strong class="text-indigo-300 block mb-0.5">01 为什么要做</strong>三条老路的坑</div>
          <div><strong class="text-indigo-300 block mb-0.5">02 差多少</strong>同题四态实测</div>
          <div><strong class="text-indigo-300 block mb-0.5">03 怎么跑</strong>三层架构与流式细节</div>
        </div>
      </div>
      <div class="col-span-5">
        <StageVisuals variant="cover" />
      </div>
    </div>
    <aside class="notes">大家好，今天拆解 OpenAI 刚发的一篇工程文章《How we built Intelligent UI in ChatGPT》。咱们不喊空口号，直接按工程师关心的问题聊三件事：以前让 AI 画界面踩过哪些坑、同一道题四条路线实测到底差多少，以及 OpenAI 是怎么把一段还在流式吐字的代码安全变成原生可交互界面的。</aside>
  </Slide>

  <!-- S02 Agenda -->
  <Slide animate animateId="hero">
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-2">00 · TODAY'S TALK</div>
    <h2 data-id="title" class="text-4xl font-extrabold text-white mb-5">今天聊什么</h2>
    <div class="grid grid-cols-12 gap-6 items-stretch">
      <div class="col-span-5 kinetic-card-accent p-5 flex flex-col justify-between">
        <div>
          <div class="mono text-[11px] text-indigo-200 uppercase mb-2.5">贯穿全场的真实提问</div>
          <div class="rounded-2xl rounded-tr-sm bg-[#0b0e1e] border border-indigo-300/35 px-4 py-3.5 text-sm font-medium text-white leading-relaxed shadow-lg">
            “帮我对比东京和旧金山未来 5 天天气、算温差，再做一个能切 °C/°F、按 1–5 天调整的行李清单。”
          </div>
          <p class="text-xs text-slate-200 leading-relaxed mt-3.5 mb-0">
            接下来十几分钟，我们就拿这同一个问题，把四种方案的画面、Token 账单和底层工程细节全部摊开对比一遍。
          </p>
        </div>
        <div class="mono text-[10.5px] text-slate-400 pt-3.5 border-t border-indigo-200/20 space-y-0.5 tabular">
          <div>来源：OpenAI 工程博客（2026-12-18）</div>
          <div class="text-indigo-300">Codex CLI 实测 · Job codex-261221172020-b2ab1e</div>
        </div>
      </div>
      <div class="col-span-7 kinetic-card divide-y divide-indigo-200/12 flex flex-col justify-between">
        <div class="p-4 flex items-start gap-4">
          <span class="mono text-xl font-bold text-indigo-300 tabular">01</span>
          <div>
            <div class="text-base font-bold text-white mb-0.5">为什么要做（S03–S04）</div>
            <p class="text-xs text-slate-300 m-0">三条老路各自的硬伤，以及「Markdown + 受限组件 + useState」怎么解开死结。</p>
          </div>
        </div>
        <div class="p-4 flex items-start gap-4">
          <span class="mono text-xl font-bold text-indigo-300 tabular">02</span>
          <div>
            <div class="text-base font-bold text-white mb-0.5">差多少（S05–S06）</div>
            <p class="text-xs text-slate-300 m-0">同一道题四态渲染画面对照，顺便看清 Token 到底烧在了哪儿。</p>
          </div>
        </div>
        <div class="p-4 flex items-start gap-4">
          <span class="mono text-xl font-bold text-indigo-300 tabular">03</span>
          <div>
            <div class="text-base font-bold text-white mb-0.5">怎么跑（S07–S12）</div>
            <p class="text-xs text-slate-300 m-0">编译器、沙箱、原生渲染器三层怎么配合，再拆开两个最棘手的流式边角。</p>
          </div>
        </div>
        <div class="p-4 flex items-start gap-4">
          <span class="mono text-xl font-bold text-indigo-300 tabular">04</span>
          <div>
            <div class="text-base font-bold text-white mb-0.5">现场试玩与经验（S13–S14）</div>
            <p class="text-xs text-slate-300 m-0">边流边点验证状态保持和骨架占位，最后聊聊能直接带走的三条经验。</p>
          </div>
        </div>
      </div>
    </div>
    <aside class="notes">平时看技术分享最怕概念飞来飞去没有锚点，所以我们先摆出一个谁都能看懂的生活问题：对比东京和旧金山未来 5 天天气、算温差、能切单位、还能按天数改行李清单。后面每一页我们都围着这道题转，讲完大家心里自然就有数了。</aside>
  </Slide>

  <!-- S03 Three legacy paths -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-1.5">PART 1 · 三条老路的坑</div>
    <h2 class="text-4xl font-extrabold text-white mb-2">以前让 AI 画界面，三条老路各有硬伤</h2>
    <p class="text-sm text-slate-300 mb-4 m-0">
      大家问 AI 已经不只是查一个答案，越来越多时候是在<strong class="text-white">做比较、算账、调滑块、勾清单</strong>——光靠纯文字越来越憋屈。
    </p>
    <StageVisuals variant="evolution" />
    <div class="grid grid-cols-3 gap-4 mt-4">
      <Transition order={1} class="kinetic-card p-4">
        <div class="mono text-[11px] text-slate-400 mb-1">01 · MARKDOWN（死表）</div>
        <div class="text-sm font-bold text-white mb-1">省 Token 但没法点</div>
        <p class="text-xs text-slate-300 m-0 leading-relaxed">吐字飞快、最省 Token，但想切 °F 或把 5 天改成 3 天，只能再问一遍。</p>
      </Transition>
      <Transition order={2} class="kinetic-card p-4">
        <div class="mono text-[11px] text-slate-400 mb-1">02 · PREBUILT CARDS（写死难组合）</div>
        <div class="text-sm font-bold text-white mb-1">精致但组合不动</div>
        <p class="text-xs text-slate-300 m-0 leading-relaxed">Schema 写死了，碰上双城对比加温差加动态清单，只能硬塞两张单城天气卡。</p>
      </Transition>
      <Transition order={3} class="kinetic-card p-4 border-rose-400/30">
        <div class="mono text-[11px] text-rose-300 mb-1">03 · RAW HTML+CSS+JS</div>
        <div class="text-sm font-bold text-white mb-1">肥大难流式 + WebView 割裂</div>
        <p class="text-xs text-slate-300 m-0 leading-relaxed">大半 Token 烧在样式上；没吐完不能渲染；手机端塞进 WebView 白底又卡顿。</p>
      </Transition>
    </div>
    <aside class="notes">把过去几年的尝试摆出来，就能明白 OpenAI 为什么要大动干戈。Markdown 缺交互，预置卡片缺组合自由，Raw HTML 又太重、太慢、在手机上太像“聊天框里强行嵌了个网页”。三条老路各有硬伤，谁也没法同时搞定好用、省钱和原生质感。</aside>
  </Slide>

  <!-- S04 OpenAI's solution -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-1.5">PART 1 · OPENAI'S APPROACH</div>
    <h2 class="text-4xl font-extrabold text-white mb-3">OpenAI 的解法：Markdown + 受限组件 + useState</h2>
    <StageVisuals variant="synthesis" />
    <div class="grid grid-cols-12 gap-5 mt-4 items-stretch">
      <div class="col-span-6 kinetic-card p-5 flex flex-col justify-between min-w-0">
        <div>
          <div class="flex items-center justify-between mono text-[11px] text-slate-400 mb-2">
            <span>OpenAI 文章小例子 · Cookie Stand Calculator</span>
            <span class="text-indigo-300">MDX DSL</span>
          </div>
          <pre class="mono text-sm leading-relaxed text-indigo-100 bg-[#05060f] p-4 rounded-xl border border-indigo-200/15 m-0">## Cookie Stand Calculator
const [n, setN] = useState(10);
Total Revenue: $&#123;n * 2&#125;
&lt;button onClick=&#123;() =&gt; setN(n + 1)&#125;&gt;
  Sell a cookie
&lt;/button&gt;</pre>
        </div>
        <p class="text-xs text-slate-300 mt-3 mb-0">复用模型最熟悉的 MDX 写法，把每一行 Token 留给数据和交互关系。</p>
      </div>
      <div class="col-span-6 kinetic-card p-5 flex flex-col justify-between">
        <div class="mono text-xs text-indigo-300 uppercase tracking-wider">核心约束 · 故意不让模型写 CSS</div>
        <div class="space-y-3.5 my-auto">
          <div class="pl-4 border-l-2 border-indigo-400">
            <div class="font-bold text-white text-sm mb-0.5">只给受限组件</div>
            <p class="text-xs text-slate-300 m-0">开放 <code>&lt;Card&gt;</code>、<code>&lt;Grid&gt;</code>、<code>&lt;Slider&gt;</code>、<code>&lt;Table&gt;</code>、<code>&lt;Toggle&gt;</code>、<code>&lt;Checklist&gt;</code>。</p>
          </div>
          <div class="pl-4 border-l-2 border-slate-500">
            <div class="font-bold text-white text-sm mb-0.5">设计系统默认托管</div>
            <p class="text-xs text-slate-300 m-0">间距、颜色、暗黑模式和无障碍全兜底，不用模型猜圆角写几像素。</p>
          </div>
          <div class="pl-4 border-l-2 border-slate-500">
            <div class="font-bold text-white text-sm mb-0.5">精力全花在 Judgment</div>
            <p class="text-xs text-slate-300 m-0">后训练只专注“什么时候该出界面、该选哪个组件”。</p>
          </div>
        </div>
      </div>
    </div>
    <aside class="notes">很多人第一反应是“给模型更多自由会不会更好？”OpenAI 的实践刚好相反：限制自由反而让结果稳得多。不让模型写 CSS 看起来少了一项本事，其实是帮它甩掉了最容易出错、也最浪费 Token 的包袱，专心把数据结构和交互关系写对。</aside>
  </Slide>

  <!-- S05 Visual Comparison -->
  <Slide animate>
    <div class="flex items-end justify-between mb-2">
      <div>
        <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-1">PART 2 · 同题四态画面</div>
        <h2 class="text-3xl font-extrabold text-white m-0">同一道题，四种方案长什么样？</h2>
      </div>
      <div class="mono text-[11px] text-slate-400">东京 vs 旧金山 5 天天气 · 温差 · °C/°F · 行李清单</div>
    </div>
    <StageVisuals variant="compareQuad" />
    <div class="grid grid-cols-4 gap-3 mt-2.5 text-[11px]">
      <div class="kinetic-card px-3 py-1.5"><strong class="text-slate-200">Markdown</strong><span class="text-slate-400 ml-1.5">规整但静态死表</span></div>
      <div class="kinetic-card px-3 py-1.5"><strong class="text-slate-200">Prebuilt Cards</strong><span class="text-slate-400 ml-1.5">两张单城卡丢清单</span></div>
      <div class="kinetic-card px-3 py-1.5 border-rose-400/35"><strong class="text-rose-300">Raw HTML</strong><span class="text-slate-400 ml-1.5">刺眼白底 WebView</span></div>
      <div class="kinetic-card-accent px-3 py-1.5"><strong class="text-indigo-200">Intelligent UI</strong><span class="text-slate-200 ml-1.5">原生暗色小工具</span></div>
    </div>
    <aside class="notes">聊数字之前先看图，体感最直接。大家特别盯一下左下角那张 Raw HTML——这就是用户在手机上最讨厌的“白底网页补丁感”。右下角 Intelligent UI 看起来之所以舒服，是因为它的颜色、间距、交互控件天生就和宿主设计系统是一套语言。</aside>
  </Slide>

  <!-- S06 Metrics & Source Diff -->
  <Slide animate animateId="metrics">
    <div class="flex items-end justify-between mb-2">
      <div>
        <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-1">PART 2 · TOKEN 账单与源码</div>
        <h2 class="text-3xl font-extrabold text-white m-0">同样做交互，为什么省了 30.2% Token？</h2>
      </div>
      <div class="mono text-[10.5px] text-slate-400 tabular">Job codex-261221172020-b2ab1e · gpt-6.2-sol · 177.5s</div>
    </div>
    <div class="kinetic-card overflow-hidden mb-3">
      <table class="w-full text-xs border-collapse tabular">
        <thead>
          <tr class="mono text-[10.5px] text-slate-400 border-b border-indigo-200/20 bg-white/[0.03]">
            <th class="text-left px-3 py-2">方案</th>
            <th class="text-right px-3 py-2">字符数</th>
            <th class="text-right px-3 py-2">行数</th>
            <th class="text-right px-3 py-2">字节</th>
            <th class="text-right px-3 py-2">估算 Token</th>
            <th class="text-center px-2 py-2">本地交互</th>
            <th class="text-center px-2 py-2">定制对比</th>
            <th class="text-center px-2 py-2">原生质感</th>
            <th class="text-center px-2 py-2">流式就绪</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-b border-white/8">
            <td class="px-3 py-2 font-semibold">Markdown</td>
            <td class="px-3 py-2 text-right mono">1,940</td>
            <td class="px-3 py-2 text-right mono">52</td>
            <td class="px-3 py-2 text-right mono">2,034</td>
            <td class="px-3 py-2 text-right mono">~485</td>
            <td class="px-2 py-2 text-center"><StageVisuals variant="no" label="不支持" /></td>
            <td class="px-2 py-2 text-center"><StageVisuals variant="ok" label="支持" /></td>
            <td class="px-2 py-2 text-center text-slate-200">高</td>
            <td class="px-2 py-2 text-center"><StageVisuals variant="ok" label="支持" /></td>
          </tr>
          <tr class="border-b border-white/8">
            <td class="px-3 py-2 font-semibold">Prebuilt Card JSON</td>
            <td class="px-3 py-2 text-right mono">2,407</td>
            <td class="px-3 py-2 text-right mono">106</td>
            <td class="px-3 py-2 text-right mono">2,407</td>
            <td class="px-3 py-2 text-right mono">~602</td>
            <td class="px-2 py-2 text-center"><StageVisuals variant="no" label="不支持" /></td>
            <td class="px-2 py-2 text-center"><StageVisuals variant="no" label="不支持" /></td>
            <td class="px-2 py-2 text-center text-slate-200">高</td>
            <td class="px-2 py-2 text-center"><StageVisuals variant="ok" label="支持" /></td>
          </tr>
          <tr class="border-b border-white/8">
            <td class="px-3 py-2 font-semibold">Raw HTML + CSS + JS</td>
            <td class="px-3 py-2 text-right mono text-rose-300">9,786</td>
            <td class="px-3 py-2 text-right mono">185</td>
            <td class="px-3 py-2 text-right mono">9,822</td>
            <td class="px-3 py-2 text-right mono text-rose-300">~2,447</td>
            <td class="px-2 py-2 text-center"><StageVisuals variant="ok" label="支持" /></td>
            <td class="px-2 py-2 text-center"><StageVisuals variant="ok" label="支持" /></td>
            <td class="px-2 py-2 text-center text-rose-300">低（WebView）</td>
            <td class="px-2 py-2 text-center"><StageVisuals variant="no" label="不支持" /></td>
          </tr>
          <tr class="bg-indigo-500/18 font-semibold">
            <td class="px-3 py-2 text-indigo-200">Intelligent UI (MDX+JSX)</td>
            <td class="px-3 py-2 text-right mono text-white">6,827</td>
            <td class="px-3 py-2 text-right mono text-indigo-100">191</td>
            <td class="px-3 py-2 text-right mono text-indigo-100">6,871</td>
            <td class="px-3 py-2 text-right mono text-emerald-300">~1,707 (-30.2%)</td>
            <td class="px-2 py-2 text-center"><StageVisuals variant="ok" label="支持" /></td>
            <td class="px-2 py-2 text-center"><StageVisuals variant="ok" label="支持" /></td>
            <td class="px-2 py-2 text-center text-emerald-300">高</td>
            <td class="px-2 py-2 text-center"><StageVisuals variant="ok" label="支持" /></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="grid grid-cols-3 gap-3.5 text-[10.5px]">
      <div class="kinetic-card p-3 border-rose-400/30 min-w-0">
        <div class="mono text-rose-300 font-bold mb-1.5">Raw HTML · 前 28 行全在写样式</div>
        <pre class="mono bg-[#05060f] p-2.5 rounded-lg text-slate-200 m-0">&lt;style&gt;
#weather-compare &#123; max-width: 900px; &#125;
#weather-compare .metric &#123;
  background: #f3f6fa; border-radius: 10px;
&#125;
@media (max-width: 540px) &#123; ... &#125;
&lt;/style&gt;</pre>
      </div>
      <div class="kinetic-card p-3 min-w-0">
        <div class="mono text-slate-300 font-bold mb-1.5">Prebuilt JSON · 硬塞两张单城卡</div>
        <pre class="mono bg-[#05060f] p-2.5 rounded-lg text-slate-200 m-0">"cards": [
  &#123; "type": "weather_forecast",
    "city": "Tokyo" &#125;,
  &#123; "type": "weather_forecast",
    "city": "SF" &#125;
]</pre>
      </div>
      <div class="kinetic-card-accent p-3 min-w-0">
        <div class="mono text-indigo-200 font-bold mb-1.5">Intelligent UI · 直接写状态与组件</div>
        <pre class="mono bg-[#05060f] p-2.5 rounded-lg text-indigo-100 m-0">const [unit, setUnit] = useState('C');
const [days, setDays] = useState(5);
&lt;Toggle value=&#123;unit&#125; onChange=&#123;setUnit&#125; /&gt;
&lt;Slider min=&#123;1&#125; max=&#123;5&#125; value=&#123;days&#125; /&gt;
&lt;Checklist items=&#123;checklistItems&#125; /&gt;</pre>
      </div>
    </div>
    <aside class="notes">这组数据不是拍脑袋算的，是我们用本机 cospan 调用 codex 跑同一道题拿回来的原始输出（Job codex-261221172020-b2ab1e，gpt-6.2-sol，effort=high，耗时 177.5s）。把源码放在一起看特别清楚：Raw HTML 烧掉了差不多三成预算在样式规则和媒体查询里，Intelligent UI 把每一行都留给了真正的业务状态和组件关系。</aside>
  </Slide>

  <!-- S07 Three-layer collaboration -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-1.5">PART 3 · 三层协作链路</div>
    <h2 class="text-4xl font-extrabold text-white mb-1">一条回复怎么变成原生界面？三层协作链路</h2>
    <PipelineMorph />
    <aside class="notes">整套架构其实就两条路，记住就不会乱。往下走是流式管道，模型刚吐出前半段，用户就能看到前半截界面；往上走全是本地动作，切单位、拖滑块都在沙箱和原生层之间搞定，根本不会再跑一趟大模型，所以是毫秒级的响应。</aside>
  </Slide>

  <!-- S08 First gate: Server streaming compiler -->
  <Slide animate animateId="metrics">
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-1.5">PART 3 · 第一关</div>
    <h2 class="text-4xl font-extrabold text-white mb-4">第一关：服务端流式编译器</h2>
    <div class="grid grid-cols-12 gap-6 items-center tabular">
      <div class="col-span-6 grid grid-cols-2 gap-3.5">
        <div class="kinetic-card p-4">
          <div class="mono text-[11px] text-indigo-300 mb-1">01 · 容错闭合</div>
          <div class="text-sm font-bold text-white mb-1">先帮半截 JSX 补齐</div>
          <p class="text-xs text-slate-300 m-0">没吐完 <code>&lt;/Card&gt;</code> 也能先编译，不至于一遇残缺语法就罢工。</p>
        </div>
        <div class="kinetic-card p-4">
          <div class="mono text-[11px] text-indigo-300 mb-1">02 · 白名单拦截</div>
          <div class="text-sm font-bold text-white mb-1">陌生标签挡在门外</div>
          <p class="text-xs text-slate-300 m-0">只放行设计系统登记过的组件和合法属性，拦掉危险 props。</p>
        </div>
        <div class="kinetic-card p-4">
          <div class="mono text-[11px] text-indigo-300 mb-1">03 · 拆双产物</div>
          <div class="text-sm font-bold text-white mb-1">JSON 树 + 受限 JS</div>
          <p class="text-xs text-slate-300 m-0">一边出跨端 <strong>UI Tree JSON</strong>，一边出给沙箱跑的<strong>受限 JS</strong>。</p>
        </div>
        <div class="kinetic-card p-4">
          <div class="mono text-[11px] text-indigo-300 mb-1">04 · 异步预取</div>
          <div class="text-sm font-bold text-white mb-1">扫到地址提前抢跑</div>
          <p class="text-xs text-slate-300 m-0">不等整条回复写完就开始拉图片和数据，少让用户干等空白。</p>
        </div>
      </div>
      <div class="col-span-6 space-y-3">
        <ModuleVisuals variant="cpu" />
        <div class="kinetic-card-accent p-3.5 text-xs text-slate-200 leading-relaxed">
          <strong class="text-indigo-200">压测救场：</strong>早期压测服务端 CPU 直接飙高 <span class="mono text-rose-300">&gt;+100%</span>；团队并发派出 <strong>Codex Agent</strong> 剖析热点、加缓存、改增量 diff，把开销压回了<strong class="text-emerald-300">低个位数百分比</strong>。
        </div>
      </div>
    </div>
    <aside class="notes">服务端编译器就像守在门口的安检员加翻译官，把模型随时可能写歪的字符流整理成干净稳定的结构。CPU 翻倍换谁都头疼，但 OpenAI 没把架构砍掉重来，而是让 Coding Agent 批量盯着性能热点一点点抠，几天就把成本压回了完全能接受的低个位数。</aside>
  </Slide>

  <!-- S09 Second gate: Client sandbox runtime -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-1">PART 3 · 第二关</div>
    <h2 class="text-3xl font-extrabold text-white mb-4">第二关：客户端沙箱运行时</h2>
    <div class="grid grid-cols-12 gap-6 items-center">
      <div class="col-span-6">
        <ModuleVisuals variant="sandbox" />
      </div>
      <div class="col-span-6 space-y-2.5">
        <div class="kinetic-card px-4 py-3">
          <div class="mono text-[10.5px] text-indigo-300 mb-0.5">隔离执行</div>
          <div class="text-sm font-bold text-white mb-0.5">把代码关进小笼子</div>
          <p class="text-xs text-slate-300 m-0 leading-snug">宿主 DOM、Cookie、本地存储和任意外网请求统统拿不到，只留最小接口。</p>
        </div>
        <div class="kinetic-card px-4 py-3 border-emerald-400/30">
          <div class="mono text-[10.5px] text-emerald-300 mb-0.5">零模型往返</div>
          <div class="text-sm font-bold text-white mb-0.5">本地 useState 算差量补丁</div>
          <p class="text-xs text-slate-300 m-0 leading-snug">轻量 Reconciler 管着状态和事件，点完按钮只发 patch 给外层渲染器。</p>
        </div>
        <div class="kinetic-card px-4 py-3 border-rose-400/30">
          <div class="mono text-[10.5px] text-rose-300 mb-0.5">上线前扫雷</div>
          <div class="text-sm font-bold text-white mb-0.5">自动红队天天撞墙</div>
          <p class="text-xs text-slate-300 m-0 leading-snug">持续模拟提示注入、沙箱逃逸、数据外泄，抓到漏洞直接拦住。</p>
        </div>
      </div>
    </div>
    <aside class="notes">只要放模型生成能执行的代码，安全就是底线问题。OpenAI 的态度非常务实：压根不指望模型“乖乖听话”，而是从机制上让它即使写坏了、或者被人诱导了，也没法碰宿主数据和外网，再加上自动红队不停撞墙测试，才敢推给海量用户。</aside>
  </Slide>

  <!-- S10 Third gate: Why not mobile WebView -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-1">PART 3 · 第三关</div>
    <h2 class="text-3xl font-extrabold text-white mb-4">第三关：为什么手机端坚决不用 WebView？</h2>
    <div class="grid grid-cols-12 gap-6 items-center">
      <div class="col-span-6">
        <ModuleVisuals variant="native" />
      </div>
      <div class="col-span-6 space-y-2.5">
        <div class="kinetic-card px-4 py-3">
          <div class="mono text-[10.5px] text-indigo-300 mb-0.5">一套树 · 三端原生</div>
          <div class="text-sm font-bold text-white mb-0.5">React · SwiftUI · Jetpack Compose</div>
          <p class="text-xs text-slate-300 m-0 leading-snug">同一份 JSON 结构直接映射三端原生组件，不用让模型为各端各写一遍。</p>
        </div>
        <div class="kinetic-card px-4 py-3 border-rose-400/30">
          <div class="mono text-[10.5px] text-rose-300 mb-0.5">WebView 的真实痛点</div>
          <div class="text-sm font-bold text-white mb-0.5">慢半拍、滚动发涩、还吃内存</div>
          <p class="text-xs text-slate-300 m-0 leading-snug">启动慢、手势阻尼割裂、消息一多易掉帧闪退，暗黑模式和安全区也难对齐。</p>
        </div>
        <div class="kinetic-card px-4 py-3 border-emerald-400/30">
          <div class="mono text-[10.5px] text-emerald-300 mb-0.5">额外赚到的两件事</div>
          <div class="text-sm font-bold text-white mb-0.5">设计系统托管 + OTA 热更新</div>
          <p class="text-xs text-slate-300 m-0 leading-snug">暗黑模式、字号缩放和无障碍一次做好；改样式映射规则不用等商店审核。</p>
        </div>
      </div>
    </div>
    <aside class="notes">很多 Web 工程师都会问：“直接塞个 iframe 或 WebView 不是省事十倍吗？”如果只是做个内部 Demo 确实省事，但在 ChatGPT 这种每天打开几十次的应用里，WebView 的那半秒白屏和发涩的滚动一下就会暴露出来。用原生渲染器既顺滑，又能靠热更新保持迭代速度。</aside>
  </Slide>

  <!-- S11 Streaming Edge Case 1: State Preservation -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-1">PART 3 · 流式难题 ①</div>
    <h2 class="text-3xl font-extrabold text-white mb-3">流式难题 ①：用户边看边点，状态怎么不被冲掉？</h2>
    <StreamingStateDemo />
    <aside class="notes">前几页讲完大家都觉得原理挺清晰，但真自己写一遍，第一个被用户骂惨的 Bug 通常就是这个。流式回答不是拍完照才给你看，而是边拼积木边让你玩；想要不冲掉用户刚按下的选择，核心就是身份标识不能乱变，合并时只添新的、不动旧的状态槽。</aside>
  </Slide>

  <!-- S12 Streaming Edge Case 2: Skeleton & Fallback -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-1">PART 3 · 流式难题 ②</div>
    <h2 class="text-3xl font-extrabold text-white mb-3">流式难题 ②：标签还没吐完，界面怎么不白屏不乱跳？</h2>
    <StreamingSkeletonDemo />
    <aside class="notes">如果说上一页解决的是“别丢用户的操作”，这一页解决的就是“别让画面发疯”。锁住骨架高度听起来是个小细节，但对聊天界面的阅读体感影响巨大；再加上坏节点只退回自己那一块的纯文本，系统就有了真正的容错底气。</aside>
  </Slide>

  <!-- S13 Live Playground -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-1">PART 4 · 现场试玩</div>
    <h2 class="text-3xl font-extrabold text-white mb-1">现场试玩：流式生成 + 边流边点</h2>
    <IntelligentUiDemo />
    <aside class="notes">光讲原理不如亲手点两下。大家看我点 Replay Streaming，进度条刚走到一半我就把 °C 切成 °F、天数滑到 3 天。注意右下角行李清单这时候还是灰色的锁高骨架；等下一秒流式收尾，清单冒出来，而我的 °F 和 3 天依然稳稳在原地，这就是前面两页机制叠在一起的体感。</aside>
  </Slide>

  <!-- S14 Takeaways & Q&A -->
  <Slide animate>
    <div class="mono text-xs text-indigo-300 uppercase tracking-widest mb-2">PART 4 · 总结与 Q&amp;A</div>
    <h2 class="text-4xl font-extrabold text-white mb-6">如果是自己做 AI 产品，能带走的三条经验</h2>
    <div class="grid grid-cols-12 gap-5 mb-6 tabular">
      <div class="col-span-4 kinetic-card p-5 flex flex-col justify-between">
        <span class="mono text-2xl font-extrabold text-indigo-300">01</span>
        <div class="mt-3">
          <div class="text-base font-bold text-white mb-1.5">别上来就造大轮子，一步步来</div>
          <p class="text-xs text-slate-300 leading-relaxed m-0">先用 Markdown 和高频预置卡片跑起来；真等到定制对比、算账需求多了，再上受限组件和流式编译栈。</p>
        </div>
      </div>
      <div class="col-span-4 kinetic-card-accent p-5 flex flex-col justify-between">
        <span class="mono text-2xl font-extrabold text-indigo-200">02</span>
        <div class="mt-3">
          <div class="text-base font-bold text-white mb-1.5">先立规矩，再给能力</div>
          <p class="text-xs text-slate-200 leading-relaxed m-0">组件白名单、设计系统默认值和沙箱权限先画清楚，再挂自动红队。规矩越明白，输出越稳、Token 越省（-30.2%）。</p>
        </div>
      </div>
      <div class="col-span-4 kinetic-card p-5 flex flex-col justify-between">
        <span class="mono text-2xl font-extrabold text-indigo-300">03</span>
        <div class="mt-3">
          <div class="text-base font-bold text-white mb-1.5">流式细节决定像不像好产品</div>
          <p class="text-xs text-slate-300 leading-relaxed m-0">别做成“等吐完再一把画出来”。保住边看边点的状态、用锁高骨架稳住页面、坏节点退回纯文本。</p>
        </div>
      </div>
    </div>
    <div class="flex items-center justify-between border-t border-indigo-200/15 pt-4">
      <div class="text-2xl font-extrabold text-white">Q &amp; A · 欢迎提问</div>
      <div class="flex items-center gap-2 mono text-[11px]">
        <a href="/slidev/" class="px-2.5 py-1 rounded-full bg-white/5 border border-white/15 text-slate-300 hover:border-indigo-400">Slidev</a>
        <a href="/animotion/" class="px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/50 text-indigo-100">Animotion</a>
        <a href="/react-mdx/" class="px-2.5 py-1 rounded-full bg-white/5 border border-white/15 text-slate-300 hover:border-indigo-400">React+MDX</a>
        <a href="/marp/" class="px-2.5 py-1 rounded-full bg-white/5 border border-white/15 text-slate-300 hover:border-indigo-400">Marp</a>
      </div>
    </div>
    <aside class="notes">收尾时就留给大家这三条我自己也用得上的经验：选型一步步来，规矩先立好，流式细节别将就。Intelligent UI 最打动人的地方，不是让模型学会了写花里胡哨的网页，而是用一套克制又扎实的工程手段，把一次次对话真正做成了顺手的工具。谢谢大家，欢迎随便提问！</aside>
  </Slide>
</Presentation>
