---
theme: default
layout: default
title: How OpenAI Built Intelligent UI
highlighter: shiki
drawings:
  persist: false
transition: slide-left
aspectRatio: 16/9
colorSchema: dark
---

<div class="h-full flex flex-col justify-between py-1">
<div class="flex items-center justify-between">
  <div class="flex items-center gap-2.5">
    <span class="bp-kicker">OPENAI ENGINEERING · DEC 2026</span>
    <span class="bp-chip">SLIDEV · OBSIDIAN BLUEPRINT</span>
  </div>
  <a href="/" class="portal-nav-link">← 对比门户</a>
</div>
<div class="grid grid-cols-12 gap-6 items-center my-auto">
  <div class="col-span-7">
    <h1 class="!text-[2.45rem] !leading-[1.12] mb-4">
      How OpenAI Built<br />
      <span class="text-sky-300">Intelligent UI</span>
    </h1>
    <p class="text-[0.95rem] text-slate-300 leading-relaxed max-w-xl">
      当 AI 回复不再只是 Markdown：ChatGPT 如何动态生成原生交互界面。附本机 <code class="text-sky-300">Codex CLI</code> 同题四态实测。
    </p>
    <div class="mt-6 pt-4 border-t border-slate-400/18 grid grid-cols-3 gap-3 text-[11px] font-mono text-slate-400 tabular">
      <div><strong class="text-sky-300 block mb-0.5">01 为什么要做</strong>三条老路的坑</div>
      <div><strong class="text-sky-300 block mb-0.5">02 差多少</strong>同题四态实测</div>
      <div><strong class="text-sky-300 block mb-0.5">03 怎么跑</strong>三层架构与流式细节</div>
    </div>
  </div>
  <div class="col-span-5">
    <VisualSchematics variant="cover" />
  </div>
</div>
<div class="flex items-center justify-between text-[10.5px] font-mono text-slate-500 tabular">
  <span>个人工程分享 · 14 页</span>
  <span>Job codex-261221172020-b2ab1e · gpt-6.2-sol · 177.5s</span>
</div>
</div>

<!--
大家好，今天拆解 OpenAI 刚发的一篇工程文章《How we built Intelligent UI in ChatGPT》。咱们不喊空口号，直接按工程师关心的问题聊三件事：以前让 AI 画界面踩过哪些坑、同一道题四条路线实测到底差多少，以及 OpenAI 是怎么把一段还在流式吐字的代码安全变成原生可交互界面的。
-->

---

<div class="flex items-center justify-between mb-2.5">
  <div>
    <span class="bp-kicker mb-1">S02 · 开场</span>
    <h2 class="!text-[1.75rem] m-0">今天聊什么</h2>
  </div>
  <a href="/" class="portal-nav-link">← 对比门户</a>
</div>
<div class="grid grid-cols-12 gap-4 items-stretch mt-1">
  <div class="col-span-5 bp-panel-accent p-3.5 flex flex-col justify-between gap-2.5">
    <div>
      <div class="flex items-center gap-2 text-[10.5px] font-mono text-sky-300 mb-2">
        <svg class="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2.5 3.5h11v7.5H6l-3.5 2.5v-10z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
        <span>贯穿全场的真实提问</span>
      </div>
      <div class="rounded-xl bg-[#050811] border border-sky-400/30 p-3 text-[0.86rem] font-medium text-white leading-snug">
        “帮我对比东京和旧金山未来 5 天天气、算温差，再做一个能切 °C/°F、按 1–5 天调整的行李清单。”
      </div>
      <p class="text-xs text-slate-300 leading-snug !mt-2.5 !mb-0">
        接下来十几分钟，我们就拿这同一个问题，把四种方案的画面、Token 账单和底层工程细节全部摊开对比一遍。
      </p>
    </div>
    <div class="text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-400/20 tabular leading-snug">
      参考：OpenAI 工程博客（2026-12-18）<br />
      实测：Codex CLI · Job codex-261221172020-b2ab1e
    </div>
  </div>
  <div class="col-span-7 bp-panel divide-y divide-slate-400/14">
    <div class="px-4 py-2.5 flex items-start gap-3.5">
      <span class="font-mono text-lg font-bold text-sky-300 tabular shrink-0">01</span>
      <div>
        <div class="text-sm font-bold text-white leading-tight">为什么要做（S03–S04）</div>
        <p class="text-xs text-slate-300 leading-snug !mt-1 !mb-0">三条老路各自的硬伤，以及 OpenAI 怎么用「Markdown + 受限组件 + useState」解开死结。</p>
      </div>
    </div>
    <div class="px-4 py-2.5 flex items-start gap-3.5">
      <span class="font-mono text-lg font-bold text-sky-300 tabular shrink-0">02</span>
      <div>
        <div class="text-sm font-bold text-white leading-tight">差多少（S05–S06）</div>
        <p class="text-xs text-slate-300 leading-snug !mt-1 !mb-0">同一道题四态渲染画面对照，顺便看清 Token 到底烧在了哪儿。</p>
      </div>
    </div>
    <div class="px-4 py-2.5 flex items-start gap-3.5">
      <span class="font-mono text-lg font-bold text-sky-300 tabular shrink-0">03</span>
      <div>
        <div class="text-sm font-bold text-white leading-tight">怎么跑（S07–S12）</div>
        <p class="text-xs text-slate-300 leading-snug !mt-1 !mb-0">服务端编译器、客户端沙箱、原生渲染器怎么配合，再拆开两个最棘手的流式边角。</p>
      </div>
    </div>
    <div class="px-4 py-2.5 flex items-start gap-3.5">
      <span class="font-mono text-lg font-bold text-sky-300 tabular shrink-0">04</span>
      <div>
        <div class="text-sm font-bold text-white leading-tight">现场试玩与经验（S13–S14）</div>
        <p class="text-xs text-slate-300 leading-snug !mt-1 !mb-0">边流边点验证状态保持和骨架占位，最后聊聊自己做 AI 产品能直接带走的三条经验。</p>
      </div>
    </div>
  </div>
</div>

<!--
平时看技术分享最怕概念飞来飞去没有锚点，所以我们先摆出一个谁都能看懂的生活问题：对比东京和旧金山未来 5 天天气、算温差、能切单位、还能按天数改行李清单。后面每一页我们都围着这道题转，讲完大家心里自然就有数了。
-->

---

<div class="mb-3">
  <span class="bp-kicker mb-1.5">S03 · 为什么要做</span>
  <h2 class="!text-[1.7rem] m-0">以前让 AI 画界面，三条老路各有硬伤</h2>
</div>
<div class="bp-panel-accent px-4 py-2 mb-3 text-xs text-slate-200 flex items-center justify-between gap-4">
  <span>大家问 AI 早就不止“查一个答案”，越来越多是在做比较、算账、调滑块、勾清单——光靠纯文字越来越憋屈。</span>
  <span class="bp-chip shrink-0">死表 → 交互小工具</span>
</div>
<VisualSchematics variant="evolution" />
<div class="grid grid-cols-3 gap-3 mt-3 text-xs">
  <div class="bp-panel p-3">
    <div class="font-mono text-[10px] text-slate-400 mb-0.5">01 · MARKDOWN</div>
    <p class="text-slate-300 m-0 leading-relaxed">吐字快、最省 Token，但永远是死表。换个 °F 或改天数，只能再发消息重问。</p>
  </div>
  <div class="bp-panel p-3">
    <div class="font-mono text-[10px] text-amber-200 mb-0.5">02 · PREBUILT CARDS</div>
    <p class="text-slate-300 m-0 leading-relaxed">卡片好看但 Schema 写死了，碰上双城对比只能硬塞两张彼此不搭理的单城卡。</p>
  </div>
  <div class="bp-panel p-3">
    <div class="font-mono text-[10px] text-rose-300 mb-0.5">03 · RAW HTML + CSS + JS</div>
    <p class="text-slate-300 m-0 leading-relaxed">大半 Token 浪费在样式胶水上，难流式渲染，手机塞进 WebView 又白又卡还带风险。</p>
  </div>
</div>

<!--
把过去几年的尝试摆出来，就能明白 OpenAI 为什么要大动干戈。Markdown 缺交互，预置卡片缺组合自由，Raw HTML 又太重、太慢、在手机上太像“聊天框里强行嵌了个网页”。三条老路各有硬伤，谁也没法同时搞定好用、省钱和原生质感。
-->

---

<div class="mb-3">
  <span class="bp-kicker mb-1.5">S04 · 为什么要做</span>
  <h2 class="!text-[1.7rem] m-0">OpenAI 的解法：Markdown + 受限组件 + useState</h2>
</div>
<div class="grid grid-cols-12 gap-5 items-stretch mt-2">
  <div class="col-span-6 flex flex-col justify-between gap-2.5 min-w-0">
    <div class="flex items-center justify-between text-[11px] font-mono text-slate-400">
      <span>OpenAI 博客小例子 · Cookie Stand Calculator</span>
      <span class="text-sky-300">MDX 风格</span>
    </div>

```jsx
## Cookie Stand Calculator
const [n, setN] = useState(10);

Total Revenue: ${n * 2}

<button onClick={() => setN(n + 1)}>
  Sell a cookie
</button>
```

<div class="bp-panel px-3.5 py-2.5 text-xs text-slate-300 leading-relaxed">
  拼起三条老路的优点：留住 Markdown 的紧凑、借预置卡片的设计系统默认值，再拿 Raw HTML 的本地 <code>useState</code>。
</div>
  </div>
  <div class="col-span-6 bp-panel p-4 flex flex-col justify-between gap-3">
    <div class="text-[10.5px] font-mono text-sky-300 uppercase tracking-wider">故意不让模型写 CSS</div>
    <div class="pl-3.5 border-l-2 border-sky-400">
      <div class="text-sm font-bold text-white">只开放受限组件</div>
      <p class="text-xs text-slate-300 m-0 mt-0.5">只许用 <code>&lt;Card&gt;</code>、<code>&lt;Grid&gt;</code>、<code>&lt;Slider&gt;</code>、<code>&lt;Table&gt;</code>、<code>&lt;Toggle&gt;</code>、<code>&lt;Checklist&gt;</code>，禁用任意 <code>div</code> 和内联样式。</p>
    </div>
    <div class="pl-3.5 border-l-2 border-emerald-400">
      <div class="text-sm font-bold text-white">外观交给设计系统默认托管</div>
      <p class="text-xs text-slate-300 m-0 mt-0.5">间距、颜色、暗黑模式和无障碍都由宿主兜底，界面风格天然一致。</p>
    </div>
    <div class="pl-3.5 border-l-2 border-slate-500">
      <div class="text-sm font-bold text-white">后训练专心练判断力（Judgment）</div>
      <p class="text-xs text-slate-300 m-0 mt-0.5">精力全花在“什么时候该出界面、该选哪个组件”，不用猜圆角写几像素。</p>
    </div>
  </div>
</div>

<!--
很多人第一反应是“给模型更多自由会不会更好？”OpenAI 的实践刚好相反：限制自由反而让结果稳得多。不让模型写 CSS 看起来少了一项本事，其实是帮它甩掉了最容易出错、也最浪费 Token 的包袱，专心把数据结构和交互关系写对。
-->

---

<div class="flex items-end justify-between mb-2">
  <div>
    <span class="bp-kicker mb-1">S05 · 差多少</span>
    <h2 class="!text-[1.6rem] m-0">同一道题，四种方案长什么样？</h2>
  </div>
  <span class="bp-chip">东京 vs 旧金山 · °C/°F + 1–5 天清单</span>
</div>
<ComparisonGallery />

<!--
聊数字之前先看图，体感最直接。大家特别盯一下左下角那张 Raw HTML——这就是用户在手机上最讨厌的“白底网页补丁感”。右下角 Intelligent UI 看起来之所以舒服，是因为它的颜色、间距、交互控件天生就和宿主设计系统是一套语言。
-->

---

<div class="flex items-end justify-between mb-2">
  <div>
    <span class="bp-kicker mb-1">S06 · 差多少</span>
    <h2 class="!text-[1.55rem] m-0">同样做交互，为什么省了 30.2% Token？</h2>
  </div>
  <span class="text-[10px] font-mono text-slate-400 tabular">Job codex-261221172020-b2ab1e · gpt-6.2-sol · 177.5s</span>
</div>
<div class="bp-panel overflow-hidden mb-2.5">
  <table class="obs-table">
    <thead>
      <tr>
        <th>方案</th><th class="!text-right">字符数</th><th class="!text-right">行数</th><th class="!text-right">字节</th><th class="!text-right">~Token*</th><th>本地交互</th><th>定制对比</th><th>原生质感</th><th>流式就绪</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="font-semibold text-white">Markdown</td><td class="text-right">1,940</td><td class="text-right">52</td><td class="text-right">2,034</td><td class="text-right">~485</td>
        <td><span class="bp-badge-no"><svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 3l6 6M9 3L3 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>不支持</span></td>
        <td><span class="bp-badge-ok"><svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6.2L4.8 9L10 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>支持</span></td>
        <td>高</td>
        <td><span class="bp-badge-ok"><svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6.2L4.8 9L10 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>支持</span></td>
      </tr>
      <tr>
        <td class="font-semibold text-white">Prebuilt Card JSON</td><td class="text-right">2,407</td><td class="text-right">106</td><td class="text-right">2,407</td><td class="text-right">~602</td>
        <td><span class="bp-badge-no"><svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 3l6 6M9 3L3 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>不支持</span></td>
        <td><span class="bp-badge-no"><svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 3l6 6M9 3L3 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>不支持</span></td>
        <td>高</td>
        <td><span class="bp-badge-ok"><svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6.2L4.8 9L10 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>支持</span></td>
      </tr>
      <tr>
        <td class="font-semibold text-white">Raw HTML + CSS + JS</td><td class="text-right text-rose-300">9,786</td><td class="text-right">185</td><td class="text-right">9,822</td><td class="text-right text-rose-300">~2,447</td>
        <td><span class="bp-badge-ok"><svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6.2L4.8 9L10 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>支持</span></td>
        <td><span class="bp-badge-ok"><svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6.2L4.8 9L10 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>支持</span></td>
        <td class="text-rose-300">低（WebView）</td>
        <td><span class="bp-badge-no"><svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 3l6 6M9 3L3 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>不支持</span></td>
      </tr>
      <tr class="highlight">
        <td class="text-sky-300">Intelligent UI (MDX+JSX)</td><td class="text-right text-sky-300">6,827</td><td class="text-right">191</td><td class="text-right">6,871</td><td class="text-right text-sky-300">~1,707</td>
        <td><span class="bp-badge-ok"><svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6.2L4.8 9L10 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>支持</span></td>
        <td><span class="bp-badge-ok"><svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6.2L4.8 9L10 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>支持</span></td>
        <td class="text-emerald-300">高</td>
        <td><span class="bp-badge-ok"><svg class="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6.2L4.8 9L10 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>支持</span></td>
      </tr>
    </tbody>
  </table>
</div>
<div class="grid grid-cols-12 gap-3 items-stretch">
  <div class="col-span-3 bp-panel-accent p-3 flex flex-col justify-center tabular">
    <div class="text-[10px] font-mono text-sky-300 uppercase">vs Raw HTML</div>
    <div class="text-2xl font-extrabold font-mono text-white my-0.5">-30.2%</div>
    <p class="text-[10.5px] text-slate-300 m-0 leading-snug">6,827 vs 9,786 字符<br/>~1,707 vs ~2,447 tok</p>
  </div>
  <div class="col-span-9 min-w-0">

````md magic-move {lines: false}
```css
/* Raw HTML: 前 28 行都在手写样式 */
#weather-compare { max-width: 900px; }
#weather-compare .metric {
  background: #f3f6fa; border-radius: 10px;
}
@media (max-width: 540px) { /* ... */ }
```
```json
// Prebuilt JSON: 只能硬塞两张单城卡
"cards": [
  { "type": "weather_forecast",
    "city": "Tokyo" },
  { "type": "weather_forecast",
    "city": "San Francisco" }
]
```
```jsx
// Intelligent UI: 直接写状态和组件
const [unit, setUnit] = useState('C');
const [days, setDays] = useState(5);
<Toggle value={unit} onChange={setUnit} />
<Slider min={1} max={5} value={days} />
<Checklist items={checklistItems} />
```
````

  </div>
</div>

<!--
这组数据不是拍脑袋算的，是我们用本机 cospan -> codex 跑同一道题拿回来的原始输出（Job codex-261221172020-b2ab1e，gpt-6.2-sol，effort=high，耗时 177.5s）。把源码放在一起看特别清楚：Raw HTML 烧掉了差不多三成预算在样式规则和媒体查询里，Intelligent UI 把每一行都留给了真正的业务状态和组件关系。按 → 键可切换三段源码。
-->

---

<div class="mb-2">
  <span class="bp-kicker mb-1.5">S07 · 怎么跑</span>
  <h2 class="!text-[1.7rem] m-0">一条回复怎么变成原生界面？三层协作链路</h2>
</div>
<PipelineDiagram />

<!--
整套架构其实就两条路，记住就不会乱。往下走是流式管道，模型刚吐出前半段，用户就能看到前半截界面；往上走全是本地动作，切单位、拖滑块都在沙箱和原生层之间搞定，根本不会再跑一趟大模型，所以是毫秒级的响应。
-->

---

<div class="mb-3">
  <span class="bp-kicker mb-1.5">S08 · 怎么跑</span>
  <h2 class="!text-[1.7rem] m-0">第一关：服务端流式编译器</h2>
</div>
<div class="grid grid-cols-12 gap-5 items-center mt-2">
  <div class="col-span-6 space-y-2.5 text-xs">
    <div class="bp-panel p-3 flex items-start gap-3">
      <span class="font-mono text-sky-300 font-bold">01</span>
      <div><strong class="text-white block">容错闭合半截 JSX</strong><span class="text-slate-300">模型还没吐完 <code>&lt;/Card&gt;</code>，编译器先帮它安全补齐不罢工。</span></div>
    </div>
    <div class="bp-panel p-3 flex items-start gap-3">
      <span class="font-mono text-sky-300 font-bold">02</span>
      <div><strong class="text-white block">白名单拦截</strong><span class="text-slate-300">只放行设计系统登记过的组件和 props，危险属性拦在门外。</span></div>
    </div>
    <div class="bp-panel p-3 flex items-start gap-3">
      <span class="font-mono text-sky-300 font-bold">03</span>
      <div><strong class="text-white block">拆出双产物</strong><span class="text-slate-300">一边生成跨端 <strong>UI Tree JSON</strong>，一边生成给沙箱跑的<strong>受限 JS</strong>。</span></div>
    </div>
    <div class="bp-panel p-3 flex items-start gap-3">
      <span class="font-mono text-sky-300 font-bold">04</span>
      <div><strong class="text-white block">异步预取抢跑</strong><span class="text-slate-300">刚扫到图片或数据引用就提前拉资源，少让用户干等空白。</span></div>
    </div>
  </div>
  <div class="col-span-6 flex flex-col gap-2.5">
    <VisualSchematics variant="compiler-cpu" />
    <div class="bp-panel-accent px-3.5 py-2 text-[11px] text-slate-200 leading-snug">
      早期压测 CPU 飙高 <strong>&gt;+100%</strong> → 并发派 <strong>Codex Agent</strong> 剖析加缓存改 diff → 压回<strong>低个位数百分比</strong>。
    </div>
  </div>
</div>

<!--
服务端编译器就像守在门口的安检员加翻译官，把模型随时可能写歪的字符流整理成干净稳定的结构。这里面最精彩的是压测故事：CPU 翻倍换谁都头疼，但 OpenAI 没把架构砍掉重来，而是让 Coding Agent 批量盯着性能热点一点点抠，几天就把成本压回了完全能接受的低个位数。
-->

---

<div class="mb-2">
  <span class="bp-kicker mb-1">S09 · 怎么跑</span>
  <h2 class="!text-[1.65rem] m-0">第二关：客户端沙箱运行时</h2>
</div>
<div class="grid grid-cols-12 gap-5 items-center mt-1 pb-2">
  <div class="col-span-6">
    <VisualSchematics variant="sandbox" />
  </div>
  <div class="col-span-6 space-y-2">
    <div class="bp-panel p-2.5">
      <div class="text-[10px] font-mono text-sky-300 mb-0.5">01 · 把代码关进小笼子</div>
      <div class="text-[13px] font-bold text-white mb-0.5">严格不碰敏感东西</div>
      <p class="text-[11.5px] text-slate-300 m-0 leading-snug">隔离跑模型代码，拿不到 DOM、Cookie、存储和外网，只留最小通信接口。</p>
    </div>
    <div class="bp-panel-accent p-2.5">
      <div class="text-[10px] font-mono text-emerald-300 mb-0.5">02 · 本地 useState 零往返</div>
      <div class="text-[13px] font-bold text-white mb-0.5">点一下，本地直接算差异</div>
      <p class="text-[11.5px] text-slate-200 m-0 leading-snug">内置轻量 Reconciler 管状态和回调，只发差量补丁给外层，0 次模型往返。</p>
    </div>
    <div class="bp-panel p-2.5 border-rose-400/28">
      <div class="text-[10px] font-mono text-rose-300 mb-0.5">03 · 上线前自动红队扫雷</div>
      <div class="text-[13px] font-bold text-white mb-0.5">挂上自动红队不停撞墙</div>
      <p class="text-[11.5px] text-slate-300 m-0 leading-snug">持续模拟提示注入、沙箱逃逸与数据外泄，抓到漏洞直接拦截。</p>
    </div>
  </div>
</div>

<!--
只要放模型生成能执行的代码，安全就是底线问题。OpenAI 的态度非常务实：压根不指望模型“乖乖听话”，而是从机制上让它即使写坏了、或者被人诱导了，也没法碰宿主数据和外网，再加上自动红队不停撞墙测试，才敢推给海量用户。
-->

---

<div class="mb-2.5">
  <span class="bp-kicker mb-1">S10 · 怎么跑</span>
  <h2 class="!text-[1.65rem] m-0">第三关：为什么手机端坚决不用 WebView？</h2>
</div>
<div class="grid grid-cols-12 gap-5 items-center mt-1">
  <div class="col-span-6 space-y-2.5">
    <div class="bp-panel-accent p-3">
      <div class="text-[10px] font-mono text-sky-300 mb-0.5">一套 UI Tree，三端原生映射</div>
      <div class="text-sm font-bold text-white mb-0.5">React · SwiftUI · Jetpack Compose</div>
      <p class="text-xs text-slate-200 m-0 leading-snug">同一份 JSON 在各端直接画成原生组件，手势、字体、对比度天生一致。</p>
    </div>
    <div class="bp-panel p-3 border-rose-400/25">
      <div class="text-[10px] font-mono text-rose-300 mb-1">手机端 WebView 的真实痛点</div>
      <ul class="text-xs text-slate-300 m-0 pl-4 space-y-1">
        <li>启动慢，第一眼总比原生文字晚半拍；</li>
        <li>嵌套滚动发涩，手势阻尼不像同一个 App；</li>
        <li>吃内存，消息多了容易掉帧甚至闪退；</li>
        <li>字体、暗黑模式和安全区老是对不齐。</li>
      </ul>
    </div>
    <div class="bp-panel px-3 py-2.5 text-xs text-slate-200">
      <strong class="text-emerald-300">额外赚到的两件事：</strong>暗黑模式/无障碍一次托管；组件映射支持 <strong>OTA 热更新</strong>免等审核。
    </div>
  </div>
  <div class="col-span-6">
    <VisualSchematics variant="native" />
  </div>
</div>

<!--
很多 Web 工程师都会问：“直接塞个 iframe 或 WebView 不是省事十倍吗？”如果只是做个内部 Demo 确实省事，但在 ChatGPT 这种每天打开几十次的应用里，WebView 的那半秒白屏和发涩的滚动一下就会暴露出来。用原生渲染器既顺滑，又能靠热更新保持迭代速度。
-->

---

<div class="mb-2">
  <span class="bp-kicker mb-1">S11 · 流式细节</span>
  <h2 class="!text-[1.6rem] m-0">流式难题 ①：用户边看边点，状态怎么不被冲掉？</h2>
</div>
<StreamingStateDemo />

<!--
前几页讲完大家都觉得原理挺清晰，但真自己写一遍，第一个被用户骂惨的 Bug 通常就是这个。流式回答不是拍完照才给你看，而是边拼积木边让你玩；想要不冲掉用户刚按下的选择，核心就是身份标识不能乱变，合并时只添新的、不动旧的状态槽。现场先切到 °F，再点「模拟新 Chunk 到达」看左右差别。
-->

---

<div class="mb-2">
  <span class="bp-kicker mb-1">S12 · 流式细节</span>
  <h2 class="!text-[1.6rem] m-0">流式难题 ②：标签还没吐完，界面怎么不白屏不乱跳？</h2>
</div>
<StreamingSkeletonDemo />

<!--
如果说上一页解决的是“别丢用户的操作”，这一页解决的就是“别让画面发疯”。锁住 132px 骨架高度听起来是个小细节，但对聊天界面的阅读体感影响巨大；再加上坏节点只退回自己那一块的纯文本，系统就有了真正的容错底气。
-->

---

<div class="flex items-center justify-between mb-1.5">
  <div>
    <span class="bp-kicker mb-1">S13 · 现场试玩</span>
    <h2 class="!text-[1.5rem] m-0">现场试玩：流式生成 + 边流边点</h2>
  </div>
  <a href="/" class="portal-nav-link">← 对比门户</a>
</div>
<IntelligentUiPlayground />

<!--
光讲原理不如亲手点两下。大家看我点 Replay Streaming，进度条刚走到一半我就把 °C 切成 °F、天数滑到 2 天。注意右下角行李清单这时候还是灰色的锁高骨架；等下一秒流式收尾，清单冒出来，我的 °F 和 2 天依然稳稳在原地，而且没雨时雨伞提示会自动变成墨镜。旁边是 OpenAI 博客同款 Cookie Stand 计数器。
-->

---

<div class="h-full flex flex-col justify-between py-1">
  <div>
    <span class="bp-kicker mb-1.5">S14 · 收尾与 Q&amp;A</span>
    <h2 class="!text-[1.95rem] m-0">如果是自己做 AI 产品，能带走的三条经验</h2>
  </div>
  <div class="grid grid-cols-12 gap-4 my-auto">
    <div class="col-span-4 bp-panel p-4 flex flex-col justify-between">
      <span class="font-mono text-2xl font-bold text-sky-300 tabular">01</span>
      <div class="mt-3">
        <div class="text-base font-bold text-white mb-1.5">别上来就造大轮子</div>
        <p class="text-xs text-slate-300 leading-relaxed m-0">先用 Markdown 和几张高频预置卡片跑起来；真等到大家天天问定制对比、算账、筛选，再上受限组件和流式编译栈。</p>
      </div>
    </div>
    <div class="col-span-4 bp-panel-accent p-4 flex flex-col justify-between">
      <span class="font-mono text-2xl font-bold text-sky-300 tabular">02</span>
      <div class="mt-3">
        <div class="text-base font-bold text-white mb-1.5">先立规矩，再给能力</div>
        <p class="text-xs text-slate-200 leading-relaxed m-0">把组件白名单、设计系统默认值和沙箱权限先画清楚，配合自动红队检查。规矩越明白，输出越稳、Token 也越省。</p>
      </div>
    </div>
    <div class="col-span-4 bp-panel p-4 flex flex-col justify-between">
      <span class="font-mono text-2xl font-bold text-sky-300 tabular">03</span>
      <div class="mt-3">
        <div class="text-base font-bold text-white mb-1.5">流式细节决定口碑</div>
        <p class="text-xs text-slate-300 leading-relaxed m-0">别偷懒做成“等吐完再一把画出来”。保住边看边点的状态、骨架锁高防乱跳、坏节点退回纯文本，这三件小事最拉好感。</p>
      </div>
    </div>
  </div>
  <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/18 pt-3.5">
    <div class="text-lg font-bold text-white">Q &amp; A · 欢迎随便提问</div>
    <div class="flex items-center gap-2">
      <a href="/slidev/" class="portal-nav-link">Slidev</a>
      <a href="/animotion/" class="portal-nav-link">Animotion</a>
      <a href="/react-mdx/" class="portal-nav-link">React+MDX</a>
      <a href="/marp/" class="portal-nav-link">Marp</a>
      <a href="/" class="portal-nav-link">← 对比门户</a>
    </div>
  </div>
</div>

<!--
收尾时就留给大家这三条我自己也用得上的经验：选型一步步来，规矩先立好，流式细节别将就。Intelligent UI 最打动人的地方，不是让模型学会了写花里胡哨的网页，而是用一套克制又扎实的工程手段，把一次次对话真正做成了顺手的工具。谢谢大家，欢迎随便提问！
-->
