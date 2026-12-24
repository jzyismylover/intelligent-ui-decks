import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const RESULTS_PATH = path.join(ROOT, 'experiments/codex-intelligent-ui/results.json');
const PREBUILT_PATH = path.join(ROOT, 'experiments/codex-intelligent-ui/raw/prebuilt-card.json');
const OUT_DIR = path.join(ROOT, 'content/assets');
const MARP_IMG_DIR = path.join(ROOT, 'decks/marp/images');

const ICON_PATHS = {
  sunny: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
  clear: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
  partly_cloudy: '<path d="M12 3v1.5M18.36 5.64l-1.06 1.06M21 12h-1.5M7.5 14a3.5 3.5 0 0 1 6.72-1.36"/><path d="M7 19h9a3.5 3.5 0 0 0 .4-6.98 4.5 4.5 0 0 0-8.65 1.1A3 3 0 0 0 7 19z"/>',
  cloudy: '<path d="M6.5 18h10a4 4 0 0 0 .45-7.97 5 5 0 0 0-9.62-1.15A3.5 3.5 0 0 0 6.5 18z"/>',
  light_rain: '<path d="M6.5 15h10a3.5 3.5 0 0 0 .4-6.98 4.5 4.5 0 0 0-8.65-1.1A3 3 0 0 0 6.5 15z"/><path d="M9 18l-1 3M13 18l-1 3M17 18l-1 3"/>',
  foggy: '<path d="M4 10h16M3 14h14M6 18h15"/>',
  windy: '<path d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5M3 12h15a2.5 2.5 0 1 1-2.5 2.5M3 16h8a2 2 0 1 1-2 2"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
  warn: '<path d="M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 10v6M12 7h.01"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  sparkles: '<path d="M12 3l1.8 4.8L18.5 9.6l-4.7 1.8L12 16.2l-1.8-4.8L5.5 9.6l4.7-1.8L12 3z"/>',
  umbrella: '<path d="M12 3v16a2 2 0 0 1-4 0"/><path d="M21 12a9 9 0 0 0-18 0z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
};

function svgIcon(name, size = 14, color = 'currentColor', strokeWidth = 2) {
  const pathData = ICON_PATHS[name] || ICON_PATHS.info;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;display:inline-block;vertical-align:middle">${pathData}</svg>`;
}

function fmtNum(n) {
  return Number(n).toLocaleString('en-US');
}

function calcPctReduction(base, target) {
  return (((base - target) / base) * 100).toFixed(1);
}

function iconColor(icon) {
  if (icon === 'sunny' || icon === 'clear') return '#f59e0b';
  if (icon === 'light_rain') return '#38bdf8';
  if (icon === 'windy') return '#5eead4';
  if (icon === 'foggy') return '#94a3b8';
  return '#cbd5e1';
}

function iconColorLight(icon) {
  if (icon === 'sunny' || icon === 'clear') return '#d97706';
  if (icon === 'light_rain') return '#0284c7';
  if (icon === 'windy') return '#0d9488';
  return '#64748b';
}

async function loadData() {
  const results = JSON.parse(await fs.readFile(RESULTS_PATH, 'utf8'));
  const prebuilt = JSON.parse(await fs.readFile(PREBUILT_PATH, 'utf8'));
  const tokyoCard = prebuilt.cards.find((c) => c.data.location.city === 'Tokyo').data;
  const sfCard = prebuilt.cards.find((c) => c.data.location.city === 'San Francisco').data;
  const days = tokyoCard.forecast.map((tk, i) => ({
    day: tk.day,
    tokyo: tk,
    sf: sfCard.forecast[i],
    highDelta: tk.high - sfCard.forecast[i].high,
    lowDelta: tk.low - sfCard.forecast[i].low,
  }));
  const avgHigh = (days.reduce((s, d) => s + d.highDelta, 0) / days.length).toFixed(1);
  const avgLow = (days.reduce((s, d) => s + d.lowDelta, 0) / days.length).toFixed(1);
  return { results, tokyoCard, sfCard, days, avgHigh, avgLow };
}

const SHARED_CSS = `
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #0b0e13; color: #e6edf3; -webkit-font-smoothing: antialiased;
}
.mono { font-family: "SF Mono", "JetBrains Mono", Menlo, monospace; font-variant-numeric: tabular-nums; }
.tnum { font-variant-numeric: tabular-nums; }
.chat-frame {
  background: #12161e; border: 1px solid #232a36; border-radius: 14px;
  display: flex; flex-direction: column; overflow: hidden; height: 100%;
}
.chat-frame.featured { border-color: rgba(16, 163, 127, 0.55); box-shadow: 0 0 0 1px rgba(16, 163, 127, 0.2), 0 16px 40px rgba(0, 0, 0, 0.35); }
.frame-head {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 10px 14px; border-bottom: 1px solid #1f2633; background: #161b24;
}
.frame-title { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: #f0f6fc; }
.idx { font-size: 10px; font-weight: 700; letter-spacing: 0.06em; padding: 2px 6px; border-radius: 4px; background: #222938; color: #9aa7b8; }
.idx.teal { background: rgba(16,163,127,0.18); color: #34d399; }
.idx.rose { background: rgba(239,68,68,0.16); color: #f87171; }
.idx.amber { background: rgba(245,158,11,0.16); color: #fbbf24; }
.metric-pill {
  display: inline-flex; align-items: center; gap: 6px; padding: 3px 8px; border-radius: 999px;
  background: #1f2633; border: 1px solid #2d3646; font-size: 11px; color: #cbd5e1; white-space: nowrap;
}
.metric-pill.save { background: rgba(16,163,127,0.15); border-color: rgba(16,163,127,0.45); color: #34d399; font-weight: 600; }
.bubble-wrap { flex: 1; padding: 12px 14px; display: flex; flex-direction: column; gap: 9px; overflow: hidden; }
.assistant-row { display: flex; gap: 9px; align-items: flex-start; flex: 1; min-height: 0; }
.avatar {
  width: 24px; height: 24px; border-radius: 999px; background: #1c2430; border: 1px solid #2e3848;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px;
}
.avatar.teal { background: rgba(16,163,127,0.18); border-color: rgba(16,163,127,0.5); }
.bubble { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px; height: 100%; }
.md-table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
.md-table th, .md-table td { padding: 6px 8px; border: 1px solid #2a3240; text-align: left; }
.md-table th { background: #1a202b; color: #9fb0c3; font-weight: 600; }
.md-table td.num, .md-table th.num { text-align: right; }
.frame-foot {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 8px 14px; border-top: 1px solid #1f2633; background: #11151d; font-size: 11px; color: #9aa7b8;
}
.status-tag { display: inline-flex; align-items: center; gap: 4px; font-weight: 500; white-space: nowrap; }
.status-tag.good { color: #34d399; }
.status-tag.bad { color: #f87171; }
.status-tag.warn { color: #fbbf24; }
.card-box { background: #181e28; border: 1px solid #262f3e; border-radius: 10px; padding: 10px 12px; }
.badge-delta {
  display: inline-block; padding: 1px 6px; border-radius: 999px; font-size: 10.5px; font-weight: 600;
  background: rgba(245,158,11,0.14); color: #fbbf24; border: 1px solid rgba(245,158,11,0.3);
}
.badge-delta.peak { background: rgba(239,68,68,0.14); color: #fca5a5; border-color: rgba(239,68,68,0.35); }
.badge-info {
  display: inline-block; padding: 1px 6px; border-radius: 999px; font-size: 9.5px; font-weight: 600;
  background: rgba(16,163,127,0.16); color: #34d399; border: 1px solid rgba(16,163,127,0.32);
}
.wv-outer {
  position: relative; background: #ffffff; color: #202124; border: 1px solid #cbd5e1;
  border-radius: 8px; overflow: hidden; display: flex; flex-direction: column; flex: 1;
  font-family: Arial, Helvetica, sans-serif; box-shadow: inset 0 0 0 1px rgba(0,0,0,0.04);
}
.wv-bar {
  background: #e2e8f0; border-bottom: 1px solid #cbd5e1; padding: 4px 10px; font-size: 10px;
  color: #475569; display: flex; align-items: center; justify-content: space-between;
}
.wv-scroll { flex: 1; padding: 10px 18px 10px 12px; position: relative; overflow: hidden; }
.wv-scrollbar { position: absolute; top: 24px; right: 2px; bottom: 2px; width: 9px; background: #f1f5f9; border-left: 1px solid #e2e8f0; border-radius: 4px; }
.wv-thumb { width: 5px; height: 96px; margin: 4px auto; background: #94a3b8; border-radius: 4px; }
.wv-fade { position: absolute; left: 0; right: 10px; bottom: 0; height: 34px; background: linear-gradient(transparent, #ffffff 88%); pointer-events: none; }
.wv-btn { border: 1px solid #94a3b8; background: #f8fafc; color: #1e293b; border-radius: 5px; padding: 3px 9px; font-size: 10px; }
.quad-mode .frame-head { padding: 7px 12px; }
.quad-mode .frame-foot { padding: 6px 12px; font-size: 10.5px; }
.quad-mode .bubble-wrap { padding: 9px 12px; gap: 6px; }
.quad-mode .bubble { gap: 5px; }
.quad-mode .md-table th, .quad-mode .md-table td { padding: 3.5px 7px; font-size: 10.5px; }
.quad-mode .card-box { padding: 6px 9px; }
.quad-mode .iui-row { padding: 2px 5px !important; font-size: 10px !important; }
.quad-mode .iui-kpi-val { font-size: 15px !important; }
.quad-mode .iui-pack { padding: 6px 9px !important; gap: 4px !important; }
.quad-mode .md-pack { padding: 5px 8px !important; gap: 2px !important; font-size: 9.8px !important; }
`;

function renderMarkdownBody(data) {
  const rows = data.days.map((d) => `
    <tr>
      <td>${d.day}</td>
      <td>${svgIcon(d.tokyo.icon, 12, iconColor(d.tokyo.icon))} ${d.tokyo.condition} · <span class="tnum">${d.tokyo.high}°/${d.tokyo.low}°</span></td>
      <td>${svgIcon(d.sf.icon, 12, iconColor(d.sf.icon))} ${d.sf.condition} · <span class="tnum">${d.sf.high}°/${d.sf.low}°</span></td>
      <td class="num tnum" style="color:#fbbf24">+${d.highDelta}°</td>
      <td class="num tnum" style="color:#94a3b8">+${d.lowDelta}°</td>
    </tr>`).join('');
  return `
    <div style="font-size:12.5px;font-weight:600;color:#f0f6fc">Tokyo vs. San Francisco — 5-day weather forecast</div>
    <div style="font-size:10.5px;color:#8b98a9;font-style:italic">All temperatures are in °C. Use °F = °C × 1.8 + 32 to convert manually.</div>
    <table class="md-table mono">
      <thead><tr><th>Day</th><th>Tokyo</th><th>San Francisco</th><th class="num">High Δ</th><th class="num">Low Δ</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="md-pack" style="background:#171c25;border:1px solid #252d3b;border-radius:7px;padding:8px 10px;font-size:10.5px;color:#9aa7b8;display:flex;flex-direction:column;gap:4px">
      <div style="font-weight:600;color:#cbd5e1;font-size:10.5px">Packing checklist (static markdown text)</div>
      <div class="mono">- [ ] 5 shirts or lightweight tops &nbsp;&nbsp;- [ ] 2 pairs of trousers</div>
      <div class="mono">- [ ] 1 compact umbrella (Wed rain) &nbsp;- [ ] 1 wind-resistant jacket</div>
    </div>
    <div style="display:flex;align-items:center;gap:6px;font-size:10.5px;color:#8b98a9">
      ${svgIcon('info', 12, '#94a3b8')}<span>Avg high diff: <strong class="tnum" style="color:#e6edf3">+${data.avgHigh}°C</strong> · Static text only, re-prompt required for °F or 3-day trip.</span>
    </div>`;
}

function renderCityCard(city) {
  const miniRows = city.forecast.map((d) => `
    <div style="display:flex;align-items:center;justify-content:space-between;font-size:10.5px;padding:4px 0;border-bottom:1px solid #222a38">
      <span style="width:28px;color:#9aa7b8">${d.day}</span>
      <span style="flex:1;display:flex;align-items:center;gap:5px;color:#cbd5e1">${svgIcon(d.icon, 12, iconColor(d.icon))}${d.condition}</span>
      <span class="tnum" style="font-weight:600;color:#f0f6fc">${d.high}° <span style="color:#6e7b8e;font-weight:400">/ ${d.low}°</span></span>
    </div>`).join('');
  return `
    <div class="card-box" style="flex:1;min-width:0;padding:10px 11px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
        <div>
          <div style="font-size:13px;font-weight:700;color:#f0f6fc">${city.title}</div>
          <div style="font-size:9.5px;color:#7d8b9e">${city.location.country} · ${city.location.timezone}</div>
        </div>
        <span style="font-size:9.5px;padding:2px 6px;border-radius:4px;background:#222b3a;color:#9fb0c3">°${city.temperatureUnit}</span>
      </div>
      ${miniRows}
    </div>`;
}

function renderPrebuiltBody(data) {
  return `
    <div style="font-size:10.5px;color:#8b98a9;display:flex;align-items:center;gap:6px">
      <span class="mono" style="color:#fbbf24;font-size:10px">cards[2]:</span>
      <span>type: <code class="mono" style="color:#cbd5e1">"weather_forecast"</code> (v1 schema — single city only)</span>
    </div>
    <div style="display:flex;gap:10px;flex:1;min-height:0">${renderCityCard(data.tokyoCard)}${renderCityCard(data.sfCard)}</div>
    <div style="border:1px dashed rgba(245,158,11,0.5);background:rgba(245,158,11,0.07);border-radius:8px;padding:7px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:10.5px;color:#fbbf24">
      <span style="display:flex;align-items:center;gap:6px">${svgIcon('lock', 12, '#fbbf24')}<strong>Schema Locked:</strong>&nbsp;2 isolated cards</span>
      <span style="display:flex;gap:10px;color:#cbd5e1;font-size:10px">
        <span class="status-tag bad">${svgIcon('x', 10, '#f87171')}Temp Δ</span>
        <span class="status-tag bad">${svgIcon('x', 10, '#f87171')}°C/°F</span>
        <span class="status-tag bad">${svgIcon('x', 10, '#f87171')}Checklist</span>
      </span>
    </div>`;
}

function renderRawHtmlBody(data) {
  const rows = data.days.slice(0, 4).map((d) => `
    <tr>
      <td style="padding:4px 6px;border-bottom:1px solid #e2e8f0">${d.day}</td>
      <td style="padding:4px 6px;border-bottom:1px solid #e2e8f0">${svgIcon(d.tokyo.icon, 11, iconColorLight(d.tokyo.icon))} ${d.tokyo.high}° / ${d.tokyo.low}°</td>
      <td style="padding:4px 6px;border-bottom:1px solid #e2e8f0">${svgIcon(d.sf.icon, 11, iconColorLight(d.sf.icon))} ${d.sf.high}° / ${d.sf.low}°</td>
      <td style="padding:4px 6px;border-bottom:1px solid #e2e8f0;color:#9a3412;font-weight:700;text-align:right">+${d.highDelta}°C</td>
    </tr>`).join('');
  return `
    <div style="font-size:10.5px;color:#fca5a5;display:flex;align-items:center;gap:6px">
      ${svgIcon('warn', 12, '#f87171')}<span>Nested bright-white WebView iframe inside dark chat bubble (waits for closing tag)</span>
    </div>
    <div class="wv-outer">
      <div class="wv-bar">
        <span style="display:flex;align-items:center;gap:5px">${svgIcon('globe', 11, '#64748b')}about:srcdoc · Sandboxed WebView (unmatched theme)</span>
        <span class="mono" style="color:#b91c1c;font-weight:600">&lt;style&gt; 28 lines</span>
      </div>
      <div class="wv-scroll">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px">
          <strong style="font-size:13px;color:#111827">Tokyo vs. San Francisco</strong>
          <span class="wv-btn">Switch to °F</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
          <div style="background:#f3f6fa;border:1px solid #e2e8f0;border-radius:6px;padding:6px 8px">
            <div style="font-size:9px;color:#64748b">Average high diff</div>
            <div class="tnum" style="font-size:16px;font-weight:700;color:#1d4ed8">+${data.avgHigh}°C</div>
          </div>
          <div style="background:#f3f6fa;border:1px solid #e2e8f0;border-radius:6px;padding:6px 8px">
            <div style="font-size:9px;color:#64748b">Average low diff</div>
            <div class="tnum" style="font-size:16px;font-weight:700;color:#1d4ed8">+${data.avgLow}°C</div>
          </div>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:10px;margin-bottom:8px" class="tnum">
          <thead><tr style="background:#f7f8fa;color:#475569"><th style="text-align:left;padding:4px 6px">Day</th><th style="text-align:left;padding:4px 6px">Tokyo</th><th style="text-align:left;padding:4px 6px">SF</th><th style="text-align:right;padding:4px 6px">High Δ</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <div style="border:1px solid #dce0e5;border-radius:6px;padding:6px 8px;font-size:10px;color:#334155">
          <div style="display:flex;align-items:center;gap:6px">
            <span>Duration:</span>
            <div style="flex:1;height:4px;background:#cbd5e1;border-radius:4px;position:relative"><div style="width:100%;height:4px;background:#2563eb;border-radius:4px"></div></div>
            <span class="tnum">5 days</span>
          </div>
          <div style="margin-top:4px;height:5px;background:#e2e8f0;border-radius:3px"><div style="width:24%;height:5px;background:#2563eb;border-radius:3px"></div></div>
          <div style="margin-top:6px;display:flex;flex-direction:column;gap:3px;font-size:9.5px;color:#475569">
            <div>&#9744; 5 × Shirts or lightweight tops</div>
            <div>&#9744; 5 × Pairs of underwear</div>
            <div>&#9744; 1 × Compact umbrella (Wed rain)</div>
          </div>
        </div>
        <div class="wv-scrollbar"><div class="wv-thumb"></div></div>
        <div class="wv-fade"></div>
      </div>
    </div>`;
}

function renderIntelligentUiBody(data) {
  const rows = data.days.map((d) => `
    <div class="iui-row" style="display:grid;grid-template-columns:34px 1fr 1fr 48px;align-items:center;gap:6px;padding:3.5px 6px;border-bottom:1px solid #1e2634;font-size:10.5px">
      <span style="color:#9aa7b8;font-weight:600">${d.day}</span>
      <span style="display:flex;align-items:center;gap:4px">${svgIcon(d.tokyo.icon, 11, iconColor(d.tokyo.icon))}<span class="tnum" style="color:#f0f6fc">${d.tokyo.high}°<span style="color:#6e7b8e">/${d.tokyo.low}°</span></span></span>
      <span style="display:flex;align-items:center;gap:4px">${svgIcon(d.sf.icon, 11, iconColor(d.sf.icon))}<span class="tnum" style="color:#cbd5e1">${d.sf.high}°<span style="color:#6e7b8e">/${d.sf.low}°</span></span></span>
      <span style="text-align:right"><span class="badge-delta tnum ${d.highDelta >= 6 ? 'peak' : ''}">+${d.highDelta}°C</span></span>
    </div>`).join('');
  const items = [
    ['5 × Shirts or lightweight tops', true],
    ['2 × Pairs of trousers', true],
    ['1 × Compact umbrella (Wed rain)', true],
    ['1 × Wind-resistant jacket', false],
  ].map(([label, checked]) => `
    <div style="display:flex;align-items:center;gap:6px;font-size:10px;color:${checked ? '#7d8b9e' : '#dbe4ee'};text-decoration:${checked ? 'line-through' : 'none'}">
      <span style="width:12px;height:12px;border-radius:3px;border:1px solid ${checked ? '#10a37f' : '#3a4659'};background:${checked ? '#10a37f' : 'transparent'};display:inline-flex;align-items:center;justify-content:center">${checked ? svgIcon('check', 9, '#081512', 3) : ''}</span>
      <span>${label}</span>
    </div>`).join('');
  return `
    <div style="display:flex;align-items:center;justify-content:space-between">
      <div>
        <div style="font-size:12px;font-weight:700;color:#f0f6fc">5-day forecast</div>
        <div style="font-size:9.5px;color:#7d8b9e">Native design tokens · zero CSS boilerplate</div>
      </div>
      <div style="display:inline-flex;background:#1a212c;border:1px solid #2b3545;border-radius:7px;padding:2px;font-size:10.5px;font-weight:600">
        <span style="padding:2px 9px;border-radius:5px;background:#10a37f;color:#05221a">°C</span>
        <span style="padding:2px 9px;color:#9aa7b8">°F</span>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <div class="card-box" style="padding:6px 10px;display:flex;align-items:center;justify-content:space-between">
        <div><div style="font-size:9.5px;color:#8b98a9">Avg High Δ</div><div class="tnum iui-kpi-val" style="font-size:17px;font-weight:700;color:#f0f6fc">+${data.avgHigh}°C</div></div>
        <span class="badge-info">Tokyo warmer</span>
      </div>
      <div class="card-box" style="padding:6px 10px;display:flex;align-items:center;justify-content:space-between">
        <div><div style="font-size:9.5px;color:#8b98a9">Avg Low Δ</div><div class="tnum iui-kpi-val" style="font-size:17px;font-weight:700;color:#f0f6fc">+${data.avgLow}°C</div></div>
        <span class="badge-info">Tokyo warmer</span>
      </div>
    </div>
    <div class="card-box" style="padding:2px 6px">${rows}</div>
    <div class="card-box iui-pack" style="padding:8px 10px;display:flex;flex-direction:column;gap:5px">
      <div style="display:flex;align-items:center;gap:8px;font-size:10px">
        <span style="font-weight:600;color:#e6edf3">Trip duration</span>
        <div style="flex:1;height:4px;border-radius:4px;background:#263042;position:relative">
          <div style="width:100%;height:4px;border-radius:4px;background:#10a37f"></div>
          <div style="position:absolute;right:0;top:-4px;width:12px;height:12px;border-radius:999px;background:#e6edf3;border:2px solid #10a37f"></div>
        </div>
        <span class="badge-info tnum">5 days</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:3px 10px">${items}</div>
      <div style="display:flex;align-items:center;gap:6px;font-size:9.5px;color:#34d399">
        ${svgIcon('umbrella', 11, '#34d399')}<span>Wed rain detected · compact umbrella auto-added · <span class="tnum">3/9</span> packed</span>
      </div>
    </div>`;
}

function renderCard({ key, idx, idxClass, title, metric, savePill, featured, body, footLeft, footRight }) {
  return `
    <div class="chat-frame ${featured ? 'featured' : ''}" data-card="${key}">
      <div class="frame-head">
        <div class="frame-title"><span class="idx ${idxClass}">${idx}</span><span>${title}</span></div>
        <div style="display:flex;align-items:center;gap:6px">
          ${savePill ? `<span class="metric-pill save mono">${savePill}</span>` : ''}
          <span class="metric-pill mono">${metric}</span>
        </div>
      </div>
      <div class="bubble-wrap">
        <div class="assistant-row">
          <div class="avatar ${featured ? 'teal' : ''}">${svgIcon('sparkles', 12, featured ? '#34d399' : '#94a3b8')}</div>
          <div class="bubble">${body}</div>
        </div>
      </div>
      <div class="frame-foot">
        <span style="display:flex;align-items:center;gap:6px">${footLeft}</span>
        <span style="display:flex;align-items:center;gap:10px">${footRight}</span>
      </div>
    </div>`;
}

function getCardSpecs(data) {
  const { formats } = data.results;
  const pct = calcPctReduction(formats.raw_html.metrics.chars, formats.intelligent_ui.metrics.chars);
  const m = (k) => `${fmtNum(formats[k].metrics.chars)} chars · ~${fmtNum(formats[k].metrics.approxTokens)} tok`;
  return [
    {
      key: 'markdown', file: 'state-markdown.png', idx: '01', idxClass: '', title: 'Markdown',
      metric: m('markdown'), body: renderMarkdownBody(data),
      footLeft: '静态表格最省 Token，但无法交互或联动重算',
      footRight: `<span class="status-tag good">${svgIcon('check', 11, '#34d399')}Stream</span><span class="status-tag bad">${svgIcon('x', 11, '#f87171')}Interact</span>`,
    },
    {
      key: 'prebuilt', file: 'state-prebuilt.png', idx: '02', idxClass: 'amber', title: 'Prebuilt Card JSON',
      metric: m('prebuilt_card_json'), body: renderPrebuiltBody(data),
      footLeft: '原生外观清晰，但 Schema 写死只能堆两张单城卡',
      footRight: `<span class="status-tag good">${svgIcon('check', 11, '#34d399')}Native</span><span class="status-tag bad">${svgIcon('x', 11, '#f87171')}Bespoke Δ</span>`,
    },
    {
      key: 'raw-html', file: 'state-raw-html.png', idx: '03', idxClass: 'rose', title: 'Raw HTML + CSS + JS',
      metric: m('raw_html'), body: renderRawHtmlBody(data),
      footLeft: 'WebView 白底割裂、样板暴涨且无法流式渲染',
      footRight: `<span class="status-tag bad">${svgIcon('x', 11, '#f87171')}Stream</span><span class="status-tag bad">${svgIcon('x', 11, '#f87171')}WebView</span>`,
    },
    {
      key: 'intelligent-ui', file: 'state-intelligent-ui.png', idx: '04', idxClass: 'teal', title: 'Intelligent UI (MDX + JSX)',
      metric: m('intelligent_ui'), savePill: `-${pct}% vs Raw HTML`, featured: true,
      body: renderIntelligentUiBody(data),
      footLeft: '原生暗色微应用、增量流式编译、零 LLM 往返',
      footRight: `<span class="status-tag good">${svgIcon('check', 11, '#34d399')}Stream</span><span class="status-tag good">${svgIcon('check', 11, '#34d399')}Native</span><span class="status-tag good">${svgIcon('check', 11, '#34d399')}Interact</span>`,
    },
  ];
}

function buildSingleHtml(spec, width, height) {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>${SHARED_CSS}
    html { width: ${width}px; height: ${height}px; overflow: hidden; background: #0b0e13; margin: 0; padding: 0; }
    body { width: ${width}px; height: ${height}px; overflow: hidden; background: #0b0e13; margin: 0; padding: 12px; }
  </style></head><body>${renderCard(spec)}</body></html>`;
}

function buildQuadHtml(specs, results) {
  const { meta, formats } = results;
  const pct = calcPctReduction(formats.raw_html.metrics.chars, formats.intelligent_ui.metrics.chars);
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>${SHARED_CSS}
    html { width: 1600px; height: 920px; overflow: hidden; background: #090c10; margin: 0; padding: 0; }
    body { width: 1600px; height: 920px; overflow: hidden; background: #090c10; margin: 0; padding: 16px 20px; display: flex; flex-direction: column; gap: 10px; }
    .quad-head { display: flex; align-items: center; justify-content: space-between; padding-bottom: 9px; border-bottom: 1px solid #1f2633; }
    .quad-grid { flex: 1; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 12px; min-height: 0; }
    .quad-foot { display: flex; align-items: center; justify-content: space-between; font-size: 11px; color: #7d8b9e; padding-top: 6px; border-top: 1px solid #1a202b; }
  </style></head><body class="quad-mode">
    <div class="quad-head">
      <div style="display:flex;align-items:center;gap:12px">
        <span style="width:30px;height:30px;border-radius:8px;background:rgba(16,163,127,0.16);border:1px solid rgba(16,163,127,0.45);display:flex;align-items:center;justify-content:center">${svgIcon('layers', 16, '#34d399')}</span>
        <div>
          <div style="font-size:18px;font-weight:700;color:#f0f6fc;letter-spacing:-0.01em">Intelligent UI · Four-Format Visual &amp; Token Comparison</div>
          <div style="font-size:11.5px;color:#8b98a9">Tokyo vs. San Francisco 5-day forecast · °C/°F toggle · 1–5 day packing checklist · Real Codex CLI Output</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        <span class="metric-pill mono">Job ${meta.jobId}</span>
        <span class="metric-pill save mono">-${pct}% chars/tok vs Raw HTML</span>
      </div>
    </div>
    <div class="quad-grid">${specs.map(renderCard).join('')}</div>
    <div class="quad-foot">
      <span class="mono">Source: ${meta.tool} · ${meta.model} (effort=${meta.effort}, ${meta.durationSec}s) · experiments/codex-intelligent-ui/results.json</span>
      <span class="mono tnum">MD: ${fmtNum(formats.markdown.metrics.chars)} · Prebuilt: ${fmtNum(formats.prebuilt_card_json.metrics.chars)} · Raw HTML: ${fmtNum(formats.raw_html.metrics.chars)} · Intelligent UI: ${fmtNum(formats.intelligent_ui.metrics.chars)} chars</span>
    </div>
  </body></html>`;
}

async function renderPng(htmlPath, outPath, width, height, scale) {
  await execFileAsync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    `--screenshot=${outPath}`,
    `--window-size=${width},${height}`,
    `--force-device-scale-factor=${scale}`,
    pathToFileURL(htmlPath).href,
  ]);
}

async function main() {
  const data = await loadData();
  const specs = getCardSpecs(data);
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'zy-slidev-assets-'));
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.mkdir(MARP_IMG_DIR, { recursive: true });

  try {
    const jobs = [
      ...specs.map((spec) => ({
        file: spec.file, width: 760, height: 480, scale: 2,
        html: buildSingleHtml(spec, 760, 480),
      })),
      {
        file: 'compare-quad.png', width: 1600, height: 920, scale: 1.5,
        html: buildQuadHtml(specs, data.results),
      },
    ];

    for (const job of jobs) {
      const htmlPath = path.join(tmpDir, `${job.file}.html`);
      const outPath = path.join(OUT_DIR, job.file);
      await fs.writeFile(htmlPath, job.html, 'utf8');
      await renderPng(htmlPath, outPath, job.width, job.height, job.scale);
      await fs.copyFile(outPath, path.join(MARP_IMG_DIR, job.file));
      console.log(`Rendered ${job.file}`);
    }
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
}

await main();
