// Illicit Apothecary - V2 mic holder announcement for the home page.
// Loaded by one line in the home page's header code injection. It builds its own section under the hero,
// and after the end date below it does nothing at all, so the page goes back to normal by itself.
const ENDS = Date.parse('2026-12-31T06:00:00Z');            // midnight Central at the end of 30 Dec 2026 (30 days from 30 Nov)
const ASSETS = new URL('./assets/', import.meta.url).href;   // the folder beside this file
const inEditor = window.top !== window.self || /(^|\s)sqs-edit-mode(\s|$)/.test(document.body.className);

const CSS = `#iav2-host{display:block;position:relative;margin:0;padding:0}
.iav2{
  /* Colours and type read off the live illicitapothecary.com home page: obsidian ground, parchment text, machined gold,
     gunmetal hairlines, Playfair headings, Inter body, JetBrains Mono labels. */
  --bg:#0A0A0A; --surface:#0F0F0F; --line:#2A2A2A; --text:#E8E2D6; --muted:#948B7E; --gold:#D4AF37; --soft:#bdb6a8;
  --display:'Playfair Display',Georgia,'Times New Roman',serif;
  --body:Inter,ui-sans-serif,system-ui,sans-serif;
  --mono:'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,monospace;
  --out:cubic-bezier(.165,.84,.44,1);
  color-scheme:dark; background:var(--bg); color:var(--text); font-family:var(--body); font-size:16px; line-height:1.6; text-align:left;
  -webkit-tap-highlight-color:rgba(212,175,55,.18);
}
.iav2 *{box-sizing:border-box}
.iav2 .wrap{max-width:1200px;margin:0 auto;padding-left:24px;padding-right:24px}
.iav2 .eyebrow{font-family:var(--mono);font-size:10px;letter-spacing:.34em;text-transform:uppercase;color:var(--gold)}
.iav2 .rule{display:flex;align-items:center;gap:18px;justify-content:center;color:var(--muted)}
.iav2 .rule::before,.iav2 .rule::after{content:"";height:1px;background:var(--line);flex:1}
.iav2 h2,.iav2 h3{font-family:var(--display);font-weight:600;text-wrap:balance;margin:0;padding:0;color:var(--text);letter-spacing:0;text-transform:none;text-align:inherit}
.iav2 h2{font-size:clamp(28px,3.4vw,40px);line-height:1.15}
.iav2 h2 em,.iav2 h3 em{font-style:italic;font-weight:500;color:var(--gold)}
.iav2 h2.title{font-size:clamp(38px,5.4vw,64px);line-height:1.06;margin-top:18px}
.iav2 p{margin:0;max-width:58ch;color:var(--soft);font-family:inherit;font-size:inherit;line-height:inherit;letter-spacing:0;text-align:inherit}
.iav2 img{max-width:none;margin:0;border-radius:0}
.iav2 figure,.iav2 dl,.iav2 dd,.iav2 dt,.iav2 li{margin:0}
.iav2 button{font:inherit;color:inherit;cursor:pointer;border-radius:0;touch-action:manipulation;-webkit-appearance:none;appearance:none}
.iav2 a{touch-action:manipulation}
.iav2 :focus-visible{outline:2px solid var(--gold);outline-offset:3px}

.iav2 .btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:12px 20px;border:1px solid var(--line);background:transparent;color:var(--text);
  font-family:var(--mono);font-size:10px;letter-spacing:.3em;text-transform:uppercase;text-decoration:none;transition:border-color .15s ease,color .15s ease,background-color .15s ease,transform .12s var(--out)}
.iav2 .btn:active{transform:scale(.97)}
.iav2 .btn.gold{background:var(--gold);border-color:var(--gold);color:#0A0A0A;font-weight:700}
.iav2 .acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}

/* hero */
.iav2 .hero{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:44px;align-items:center;padding-top:64px;padding-bottom:72px}
.iav2 .lede{margin-top:18px;font-size:17px}
.iav2 .choices{display:flex;flex-direction:column;gap:12px;margin-top:30px}
.iav2 .group{display:grid;grid-template-columns:84px minmax(0,1fr);align-items:center;gap:12px}
.iav2 .group > span{font-family:var(--mono);font-size:10px;letter-spacing:.26em;text-transform:uppercase;color:var(--muted)}
.iav2 .row{display:flex;flex-wrap:wrap;gap:8px}
.iav2 .chip{border:1px solid var(--line);background:transparent;padding:9px 14px;font-family:var(--mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;display:inline-flex;align-items:center;gap:8px;min-height:44px;color:var(--text);
  transition:border-color .15s ease,color .15s ease,transform .12s var(--out)}
.iav2 .chip:active{transform:scale(.97)}
.iav2 .chip[aria-pressed="true"]{border-color:var(--gold);color:var(--gold)}
.iav2 .chip small{font-size:9px;color:var(--muted);letter-spacing:.14em}
.iav2 .dot{width:11px;height:11px;border-radius:50%;border:1px solid rgba(232,226,214,.45)}
.iav2 .spec{display:grid;grid-template-columns:minmax(0,1fr) 200px;gap:18px;align-items:center;border-top:1px solid var(--line);margin-top:28px;padding-top:22px}
.iav2 .spec dl{display:grid;grid-template-columns:auto 1fr;gap:6px 18px;margin:0;font-size:14px}
.iav2 .spec dt{font-family:var(--mono);font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:var(--muted);padding-top:4px}
.iav2 .spec dd{margin:0;color:var(--text);font-variant-numeric:tabular-nums}
.iav2 .diagram svg{display:block;width:100%;height:auto}
.iav2 .diagram .lobe{stroke-dasharray:1;stroke-dashoffset:0}

/* the stage: amber-lit drafting table */
.iav2 .stage{position:relative;aspect-ratio:4/3;border:1px solid var(--line);overflow:hidden;background:
  radial-gradient(58% 54% at 50% 54%,rgba(120,92,52,.62) 0%,rgba(72,54,32,.42) 34%,rgba(20,16,12,.2) 68%,rgba(10,10,10,0) 100%),var(--bg)}
.iav2 .stage::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;
  background-image:linear-gradient(rgba(212,175,55,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.09) 1px,transparent 1px);background-size:36px 36px;background-position:center;
  -webkit-mask-image:radial-gradient(70% 66% at 50% 52%,#000 0%,transparent 100%);mask-image:radial-gradient(70% 66% at 50% 52%,#000 0%,transparent 100%)}
.iav2 .stage::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.22;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")}
.iav2 .stage canvas,.iav2 .stage img.poster{position:absolute;inset:0;width:100%;height:100%;display:block;max-width:none}
.iav2 .stage canvas{opacity:0;transition:opacity .3s ease-out;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:grab}
.iav2 .stage canvas.dragging{cursor:grabbing}
.iav2 .stage img.poster{object-fit:contain;transition:opacity .3s ease-out}
.iav2 .stage.live canvas{opacity:1}
.iav2 .stage.live img.poster{opacity:0}
.iav2 .tag{position:absolute;z-index:2;font-family:var(--mono);font-size:10px;letter-spacing:.26em;text-transform:uppercase;color:var(--muted);pointer-events:none}
.iav2 .tag.fig{left:16px;top:14px;color:var(--gold)}
.iav2 .tag.hint{right:16px;top:14px}
.iav2 .tag.readout{left:16px;bottom:16px;color:var(--text)}
.iav2 .tag.status{left:50%;top:14px;transform:translateX(-50%);color:var(--gold)}
.iav2 [hidden]{display:none !important}
.iav2 .tools{position:absolute;z-index:3;right:12px;bottom:10px;display:flex;gap:6px}
.iav2 .tools button{border:1px solid var(--line);background:rgba(10,10,10,.62);padding:8px 12px;min-height:44px;font-family:var(--mono);font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:var(--text);
  transition:border-color .15s ease,color .15s ease,transform .12s var(--out)}
.iav2 .tools button:active{transform:scale(.97)}
.iav2 .tools button[aria-pressed="true"]{border-color:var(--gold);color:var(--gold)}

/* the line */
.iav2 .sheet{padding:72px 0 80px;border-top:1px solid var(--line)}
.iav2 .head{text-align:center}
.iav2 .head h2{margin-top:22px}
.iav2 .head p{margin:14px auto 0}
.iav2 .cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;margin-top:40px}
.iav2 .card{border:1px solid var(--line);background:var(--surface);padding:16px 18px 20px;display:flex;flex-direction:column;gap:14px;min-width:0;transition:border-color .2s ease}
.iav2 .card figure{margin:0;aspect-ratio:4/3;overflow:hidden;background:radial-gradient(60% 56% at 50% 56%,rgba(120,92,52,.5) 0%,rgba(40,31,20,.3) 55%,rgba(10,10,10,0) 100%)}
.iav2 .card img{display:block;width:100%;height:100%;object-fit:contain;transition:transform .5s var(--out)}
.iav2 .card .fig{font-family:var(--mono);font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:var(--gold)}
.iav2 .card h3{font-size:26px;margin-top:6px}
.iav2 .card .meta{font-size:14px;color:var(--soft);font-variant-numeric:tabular-nums;margin-top:2px}
.iav2 .card .diagram{border-top:1px solid var(--line);padding-top:12px;margin-top:auto}
.iav2 .card .btn{align-self:flex-start}

/* v1 to v2 */
.iav2 .then{padding:72px 0 84px;border-top:1px solid var(--line)}
.iav2 .then-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px;margin-top:40px;align-items:start}
.iav2 .then figure{margin:0;border:1px solid var(--line);background:var(--surface);min-width:0}
.iav2 .then figure img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover}
.iav2 .then figure.render img{object-fit:contain;background:radial-gradient(60% 56% at 50% 56%,rgba(120,92,52,.5) 0%,rgba(40,31,20,.3) 55%,rgba(10,10,10,0) 100%)}
.iav2 .then figcaption{padding:13px 16px;font-family:var(--mono);font-size:10px;letter-spacing:.24em;text-transform:uppercase;color:var(--muted);border-top:1px solid var(--line)}
.iav2 .changes{list-style:none;margin:22px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
.iav2 .changes li{border:1px solid var(--line);background:var(--surface);padding:20px 20px 22px;font-size:15px;color:var(--soft);min-width:0}
.iav2 .changes b{display:block;font-family:var(--display);font-size:21px;font-weight:600;color:var(--text);margin-bottom:8px}
.iav2 .changes i{display:block;font-style:normal;font-family:var(--mono);font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:var(--gold);margin-bottom:10px}

@media (hover:hover) and (pointer:fine){
  .iav2 .btn:hover{border-color:var(--gold);color:var(--gold)}
  .iav2 .btn.gold:hover{background:#e6c558;border-color:#e6c558;color:#0A0A0A}
  .iav2 .chip:hover,.iav2 .tools button:hover{border-color:var(--muted)}
  .iav2 .chip[aria-pressed="true"]:hover,.iav2 .tools button[aria-pressed="true"]:hover{border-color:var(--gold)}
  .iav2 .card:hover{border-color:rgba(212,175,55,.55)}
  .iav2 .card:hover img{transform:scale(1.04)}
}
/* entrances: things settle in as they scroll into view; nothing moves for people who ask for less motion */
@media (prefers-reduced-motion:no-preference){
  .iav2.js [data-rv]{opacity:0;transform:translateY(14px);transition:opacity .5s var(--out),transform .5s var(--out);transition-delay:calc(var(--i,0) * 70ms)}
  .iav2.js [data-rv].in{opacity:1;transform:none}
  .iav2 .diagram .lobe{animation:iav2-draw .6s var(--out) both}
  @keyframes iav2-draw{from{stroke-dashoffset:1;fill-opacity:0}to{stroke-dashoffset:0}}
}
@media (max-width:900px){
  .iav2 .hero{grid-template-columns:minmax(0,1fr);gap:28px;padding-top:28px;padding-bottom:52px}
  .iav2 .hero .stage{order:-1}
  .iav2 .cards,.iav2 .changes,.iav2 .then-grid{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:480px){
  .iav2 .wrap{padding-left:18px;padding-right:18px}
  .iav2 .group{grid-template-columns:minmax(0,1fr);gap:6px}
  .iav2 .spec{grid-template-columns:minmax(0,1fr)}
  .iav2 .spec .diagram{max-width:260px}
  .iav2 .tag.hint,.iav2 .tag.readout{display:none}
}`;

const HTML = `<div class="iav2" id="iav2">
  <div class="wrap hero">
    <div class="copy">
      <div class="eyebrow" data-rv>New &middot; V2 Stereo Mic Holders</div>
      <h2 class="title" data-rv style="--i:1">The Angle Is <em>Built In</em></h2>
      <p class="lede" data-rv style="--i:2">Each V2 holder fixes two small diaphragm condensers at the angle and spacing of a classic stereo pattern. Pick the pattern, pick the cradle size, set the pair in place.</p>

      <div class="choices" data-rv style="--i:3">
        <div class="group"><span id="iav2-l-pattern">Pattern</span>
          <div class="row" id="iav2-patterns" role="group" aria-labelledby="iav2-l-pattern">
            <button class="chip" type="button" data-p="xy" aria-pressed="true">X/Y</button>
            <button class="chip" type="button" data-p="nos" aria-pressed="false">NOS</button>
            <button class="chip" type="button" data-p="ortf" aria-pressed="false">ORTF</button>
          </div>
        </div>
        <div class="group"><span id="iav2-l-size">Mic Body</span>
          <div class="row" id="iav2-sizes" role="group" aria-labelledby="iav2-l-size">
            <button class="chip" type="button" data-s="15" aria-pressed="false">15&nbsp;mm</button>
            <button class="chip" type="button" data-s="19" aria-pressed="true">19&nbsp;mm</button>
            <button class="chip" type="button" data-s="23" aria-pressed="false">23&nbsp;mm</button>
          </div>
        </div>
        <div class="group"><span id="iav2-l-finish">Finish</span>
          <div class="row" id="iav2-finishes" role="group" aria-labelledby="iav2-l-finish">
            <button class="chip" type="button" data-f="black" aria-pressed="true"><span class="dot" style="background:#1b1b1e" aria-hidden="true"></span>Black</button>
            <button class="chip" type="button" data-f="white" aria-pressed="false"><span class="dot" style="background:#e6e2d8" aria-hidden="true"></span>White</button>
            <!-- Grey is a concept colour, not in the store. Delete this one line to drop it. -->
            <button class="chip" type="button" data-f="grey" aria-pressed="false"><span class="dot" style="background:#4b545a" aria-hidden="true"></span>Grey <small>Concept</small></button>
          </div>
        </div>
      </div>

      <div class="spec" data-rv style="--i:4">
        <dl id="iav2-spec"></dl>
        <div class="diagram" id="iav2-diagram" aria-hidden="true"></div>
      </div>
      <div class="acts" data-rv style="--i:5"><a class="btn gold" href="https://www.illicitapothecary.com/store/books">Enter the Store</a></div>
    </div>

    <div class="stage" id="iav2-stage" data-rv style="--i:2">
      <img class="poster" id="iav2-poster" src="${ASSETS}posters/xy-schematic.webp" width="1200" height="900" alt="X/Y V2 mic holder, drawn as a gold line schematic" fetchpriority="high">
      <canvas id="iav2-canvas" tabindex="0" role="img" aria-label="V2 mic holder in 3D. Drag, or use the arrow keys, to turn it."></canvas>
      <div class="tag fig" id="iav2-fig" translate="no">Fig. 01 &middot; X/Y</div>
      <div class="tag status" id="iav2-status" role="status" aria-live="polite" hidden>Loading model&hellip;</div>
      <div class="tag hint" id="iav2-hint">Drag to turn</div>
      <div class="tag readout" id="iav2-readout">X/Y &middot; 19&nbsp;mm &middot; Black</div>
      <div class="tools">
        <button type="button" id="iav2-spin" aria-pressed="true" hidden>Auto Turn</button>
        <button type="button" id="iav2-view" aria-pressed="false">Schematic</button>
      </div>
    </div>
  </div>

  <div class="sheet">
    <div class="wrap">
      <div class="head">
        <div class="eyebrow rule" data-rv>The V2 Line</div>
        <h2 data-rv style="--i:1">3 Patterns, <em>3 Cradle Sizes</em></h2>
        <p data-rv style="--i:2">The pattern and the cradle size are marked on every holder, so the right one comes out of the mic drawer first time.</p>
      </div>
      <div class="cards" id="iav2-cards"></div>
    </div>
  </div>

  <div class="then"><div class="wrap">
    <div class="head">
      <div class="eyebrow rule" data-rv>From V1 to V2</div>
      <h2 data-rv style="--i:1">Same Idea, <em>Redrawn Around the Mic</em></h2>
    </div>
    <div class="then-grid">
      <figure class="render" data-rv><img id="iav2-v1ortf" src="${ASSETS}stills/v1-ortf-vs-v2-ortf-b.webp" width="1200" height="900" alt="The V1 ORTF holder next to the V2 ORTF holder, drawn at the same scale" loading="lazy"><figcaption>V1 and V2 ORTF &middot; Same Scale</figcaption></figure>
      <figure class="render" data-rv style="--i:1"><img id="iav2-v1v2" src="${ASSETS}stills/v1-vs-v2.webp" width="1200" height="900" alt="The V1 block next to the V2 X/Y holder, drawn at the same scale" loading="lazy"><figcaption>V1 and V2 X/Y &middot; Same Scale</figcaption></figure>
    </div>
    <ul class="changes">
      <li data-rv><i>01</i><b>Sized Cradles</b>V1 was one size fits all. V2 comes in 15, 19 and 23&nbsp;mm, with the size marked on the part.</li>
      <li data-rv style="--i:1"><i>02</i><b>3 Patterns</b>X/Y at 90&deg;, ORTF at 110&deg; with the capsules 17&nbsp;cm apart, and NOS at 90&deg; with 30&nbsp;cm between them.</li>
      <li data-rv style="--i:2"><i>03</i><b>Clear of the Grille</b>On the X/Y holder only thin tips reach forward, so nothing covers the grille or the vents behind the capsule.</li>
    </ul>
  </div></div>
</div>`;

if (Date.now() < ENDS && !inEditor && !document.getElementById('iav2')) mount();

function mount() {
  const fonts = document.createElement('link'); fonts.rel = 'stylesheet';
  fonts.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;700&family=Playfair+Display:ital,wght@0,600;1,500;1,600&display=swap';
  const style = document.createElement('style'); style.textContent = CSS;
  document.head.append(fonts, style);
  const host = document.createElement('section'); host.id = 'iav2-host'; host.innerHTML = HTML;
  const hero = document.querySelector('section.page-section');
  if (hero) hero.after(host); else (document.querySelector('main') || document.body).prepend(host);


const MODEL_EXT = '.iam.gz';

const PATTERNS = {
  xy:   { fig: 'Fig. 01', name: 'X/Y',  angle: 90,  spacing: 0,   specs: [['Pattern', 'Coincident X/Y'], ['Angle', '90°'], ['Capsules', 'Stacked']] },
  nos:  { fig: 'Fig. 02', name: 'NOS',  angle: 90,  spacing: 300, specs: [['Pattern', 'Near Coincident NOS'], ['Angle', '90°'], ['Spacing', '30 cm']] },
  ortf: { fig: 'Fig. 03', name: 'ORTF', angle: 110, spacing: 170, specs: [['Pattern', 'Near Coincident ORTF'], ['Angle', '110°'], ['Spacing', '17 cm']] }
};
const FIN = { black: 'Black', white: 'White', grey: 'Grey' };
const CARD_FINISH = { xy: 'black', nos: 'white', ortf: 'white' };
const root = document.getElementById('iav2'), $ = id => document.getElementById(id);
const cur = { p: 'xy', s: '19', f: 'black', view: 'solid' };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js');

// Plan-view sketch of the pair: capsules, mic bodies trailing back, and the cardioid pickup each one hears.
function diagram(p, ink, gold) {
  const k = 0.6, L = 92 * k, a = p.angle / 2 * Math.PI / 180, s = p.spacing * k, cx = 140, cy = 58, r = 5, R = 42;
  let g = '';
  for (const sign of [-1, 1]) {
    const x = cx + sign * s / 2, dx = sign * Math.sin(a), dy = -Math.cos(a), ax = Math.atan2(dy, dx);
    let d = '';
    for (let i = 0; i <= 48; i++) { const t = i / 48 * 2 * Math.PI, rr = R * 0.5 * (1 + Math.cos(t)); d += (i ? 'L' : 'M') + (x + rr * Math.cos(ax + t)).toFixed(1) + ' ' + (cy + rr * Math.sin(ax + t)).toFixed(1); }
    g += `<path class="lobe" pathLength="1" d="${d}Z" fill="${gold}" fill-opacity=".1" stroke="${gold}" stroke-opacity=".7" stroke-width="1"/>`;
    g += `<line x1="${x.toFixed(1)}" y1="${cy}" x2="${(x - dx * L).toFixed(1)}" y2="${(cy - dy * L).toFixed(1)}" stroke="${ink}" stroke-width="${(19 * k).toFixed(1)}" stroke-linecap="round" opacity=".22"/>`;
    g += `<circle cx="${x.toFixed(1)}" cy="${cy}" r="${r}" fill="#0A0A0A" stroke="${ink}" stroke-width="1.2"/>`;
  }
  const lab = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="10" letter-spacing="2" fill="${gold}">${t}</text>`;
  const y = cy + L * Math.cos(a) + 18;
  if (s > 0) {
    g += `<line x1="${cx - s / 2}" y1="${y}" x2="${cx + s / 2}" y2="${y}" stroke="${gold}" stroke-width="1"/>`;
    for (const sign of [-1, 1]) g += `<line x1="${cx + sign * s / 2}" y1="${cy + r + 3}" x2="${cx + sign * s / 2}" y2="${y + 4}" stroke="${gold}" stroke-width="1" stroke-dasharray="2 3"/>`;
    g += lab(cx, y + 15, p.spacing / 10 + ' CM');
  } else g += lab(cx, y + 15, 'STACKED');
  g += lab(cx, 11, p.angle + '°');
  return `<svg viewBox="0 0 280 144" role="img" aria-label="${p.name} plan view">${g}</svg>`;
}

function setPressed(box, attr, val) { box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset[attr] === val))); }
function posterFor(view) { return `${ASSETS}posters/${cur.p}-${view === 'schematic' ? 'schematic' : cur.f}.webp`; }
function describe(redraw) {
  const P = PATTERNS[cur.p];
  $('iav2-spec').innerHTML = P.specs.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('') + `<dt>Cradle</dt><dd>${cur.s} mm mic body</dd>`;
  if (redraw) $('iav2-diagram').innerHTML = diagram(P, '#E8E2D6', '#D4AF37');
  $('iav2-fig').textContent = `${P.fig} · ${P.name}`;
  $('iav2-readout').textContent = `${P.name} · ${cur.s} mm · ${FIN[cur.f]}`;
  const img = $('iav2-poster');
  img.src = posterFor(stage || failed ? cur.view : 'schematic');
  img.alt = `${P.name} V2 mic holder, ${cur.view === 'schematic' && !failed ? 'drawn as a gold line schematic' : FIN[cur.f].toLowerCase()}`;
}
$('iav2-v1ortf').src = ASSETS + 'stills/v1-ortf-vs-v2-ortf-b.webp';
$('iav2-v1v2').src = ASSETS + 'stills/v1-vs-v2.webp';
$('iav2-cards').innerHTML = Object.entries(PATTERNS).map(([k, P], i) => `
  <article class="card" data-rv style="--i:${i}">
    <figure><img src="${ASSETS}stills/card-${k}.webp" width="1000" height="750" alt="${P.name} V2 mic holder in ${CARD_FINISH[k]}" loading="lazy"></figure>
    <div><div class="fig" translate="no">${P.fig}</div><h3>${P.name}</h3><div class="meta">${P.specs.slice(1).map(s => s[1]).join(' · ')} · 15, 19 or 23 mm</div></div>
    <div class="diagram" aria-hidden="true">${diagram(P, '#E8E2D6', '#D4AF37')}</div>
    <button class="btn" type="button" data-show="${k}">View ${P.name} in 3D</button>
  </article>`).join('');

// ---- live 3D: only if the browser can do it, and only once the stage scrolls into view ----
const stageEl = $('iav2-stage'), canvas = $('iav2-canvas'), statusEl = $('iav2-status'), spinBtn = $('iav2-spin'), viewBtn = $('iav2-view');
let stage = null, failed = false, booting = false, token = 0, drag = null, lastTouch = -1e9, visible = false, raf = 0, prev = 0, turning = true, wipe = null;   // always opens with Fig. 01 turning; the Auto Turn button stops it
describe(true);

const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;      // in-out: the wipe crosses something already on screen
function wipeTo(target, ms, wait = 0) {
  if (!stage) return;
  if (calm || ms <= 0) { wipe = null; stage.sweep = target; kick(); return; }
  wipe = { from: stage.sweep, to: target, t0: performance.now() + wait, ms }; kick();
}
async function showModel(first) {
  if (!stage) return;
  const my = ++token; statusEl.hidden = false;
  try {
    await stage.show([{ key: `${cur.p}-${cur.s}`, finish: cur.f }]);
    if (my !== token) return;
    wipe = null; stage.sweep = calm && cur.view === 'solid' ? 1 : 0; stage.render(); stageEl.classList.add('live');
    if (cur.view === 'solid') wipeTo(1, first ? 1600 : 900, first ? 700 : 150);
  } catch (e) { if (my === token) stageEl.classList.remove('live'); }
  if (my === token) statusEl.hidden = true;
}
function loop(t) {
  raf = 0; if (!stage || !visible || document.hidden) return;
  const dt = Math.min((t - prev) / 1000, 0.1); prev = t;
  if (wipe) { const u = Math.max(0, Math.min(1, (t - wipe.t0) / wipe.ms)); stage.sweep = wipe.from + (wipe.to - wipe.from) * ease(u); if (u >= 1) wipe = null; }
  if (turning && !drag && t - lastTouch > 2500) stage.spin = stage.spin + dt * 0.32;
  if (stage.dirty) stage.render();
  if (wipe || turning) raf = requestAnimationFrame(loop);
}
function kick() { if (!raf && stage) { prev = performance.now(); raf = requestAnimationFrame(loop); } }

async function boot() {
  if (stage || booting || failed) return; booting = true;
  try {
    const mod = await import(ASSETS + 'ia-v2-stage.js');
    if (!mod.supported()) throw new Error('no webgl');
    stage = mod.createStage(canvas, { base: ASSETS + 'models/', ext: MODEL_EXT, zoom: 1.12, az: -0.45, el: 0.26, sweep: 0 });
    spinBtn.hidden = false; setSpin(turning);
    await showModel(true); kick();
  } catch (e) { failed = true; $('iav2-hint').hidden = true; canvas.hidden = true; describe(false); }
}
function setSpin(on) { turning = on; spinBtn.setAttribute('aria-pressed', String(on)); if (on) kick(); }
spinBtn.addEventListener('click', () => setSpin(!turning));
viewBtn.addEventListener('click', () => {
  cur.view = cur.view === 'solid' ? 'schematic' : 'solid'; viewBtn.setAttribute('aria-pressed', String(cur.view === 'schematic'));
  if (stage) wipeTo(cur.view === 'solid' ? 1 : 0, 900); else describe(false);
});
new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) { boot(); kick(); } }, { rootMargin: '200px' }).observe(stageEl);
document.addEventListener('visibilitychange', kick);
addEventListener('resize', () => { if (stage) { stage.touch(); kick(); if (!turning) requestAnimationFrame(() => stage.render()); } });

function pick(kind, val) {
  if (cur[kind] === val) return; cur[kind] = val;
  setPressed($({ p: 'iav2-patterns', s: 'iav2-sizes', f: 'iav2-finishes' }[kind]), kind, val); describe(kind === 'p');
  if (kind === 'f') { if (stage) { stage.setFinish(val); kick(); requestAnimationFrame(() => stage && stage.dirty && stage.render()); } } else showModel(false);
}
for (const [id, kind] of [['iav2-patterns', 'p'], ['iav2-sizes', 's'], ['iav2-finishes', 'f']])
  $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(kind, b.dataset[kind]); });
$('iav2-cards').addEventListener('click', e => {
  const b = e.target.closest('button[data-show]'); if (!b) return;
  pick('p', b.dataset.show); stageEl.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); canvas.focus({ preventScroll: true });
});

canvas.addEventListener('pointerdown', e => { if (!stage) return; drag = { x: e.clientX, y: e.clientY, spin: stage.spin, el: stage.el }; canvas.setPointerCapture(e.pointerId); canvas.classList.add('dragging'); });
canvas.addEventListener('pointermove', e => { if (!drag) return; stage.spin = drag.spin + (e.clientX - drag.x) * 0.008; stage.el = drag.el + (e.clientY - drag.y) * 0.005; lastTouch = performance.now(); if (!raf) stage.render(); });
const end = () => { if (!drag) return; drag = null; canvas.classList.remove('dragging'); lastTouch = performance.now(); };
canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
canvas.addEventListener('keydown', e => {
  if (!stage) return; const k = e.key;
  if (k === 'ArrowLeft' || k === 'ArrowRight') stage.spin = stage.spin + (k === 'ArrowLeft' ? -0.2 : 0.2);
  else if (k === 'ArrowUp' || k === 'ArrowDown') stage.el = stage.el + (k === 'ArrowUp' ? 0.08 : -0.08);
  else return;
  lastTouch = performance.now(); stage.render(); e.preventDefault();
});

// entrances
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
root.querySelectorAll('[data-rv]').forEach(el => io.observe(el));
}

