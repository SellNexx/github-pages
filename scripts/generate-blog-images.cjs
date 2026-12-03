// Generates blog cover images (1600×900 + 800×450 WebP) and their Open Graph images (1200×630 PNG).
// Uses the pre-installed Playwright and Pillow-free PNG→WebP via the browser. Run: node scripts/generate-blog-images.cjs
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const pub = (p) => path.join(__dirname, '../public', p);
const b64 = (p, mime) => `data:${mime};base64,${fs.readFileSync(p).toString('base64')}`;
const font = (pkg, file) => b64(path.join(path.dirname(require.resolve(`${pkg}/package.json`)), 'files', file), 'font/woff2');
const FONTS = `@font-face{font-family:Manrope;font-weight:200 800;src:url(${font('@fontsource-variable/manrope', 'manrope-latin-wght-normal.woff2')}) format('woff2')}
@font-face{font-family:Inter;font-weight:100 900;src:url(${font('@fontsource-variable/inter', 'inter-latin-wght-normal.woff2')}) format('woff2')}`;

// Lucide-style line icons (24×24).
const I = {
  wifi: '<path d="M5 12.55a11 11 0 0 1 14 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/>',
  network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  sparkles: '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  eyeoff: '<path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/>',
  laptop: '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
};
const icon = (n, size, color, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;
const MARK = `<svg viewBox="0 0 30 26" width="26" height="22"><path d="M14 0L6.53623 12H0L7.46377 0H14Z" fill="#1A73E8"/><path d="M14 26H7.43736L0 14H6.56264L14 26Z" fill="#FBBC04"/><path d="M16 0L23.4638 12H30L22.5362 0H16Z" fill="#EA4335"/><path d="M16 26H22.5626L30 14H23.4374L16 26Z" fill="#34A853"/></svg>`;

// ---------- Cover: self-hosted network monitoring ----------
const nodes = [
  { x: 250, y: 300, c: '#1a73e8', soft: '#e8f0fe', icon: 'wifi', label: 'Access points', sub: 'Radios · clients · RF' },
  { x: 250, y: 610, c: '#e8a100', soft: '#fef7e0', ink: '#b06000', icon: 'network', label: 'Switches & WAN', sub: 'Ports · links · capacity' },
  { x: 1120, y: 300, c: '#ea4335', soft: '#fce8e6', ink: '#d93025', icon: 'flame', label: 'Firewalls', sub: 'Exposure · VPN · logins' },
  { x: 1120, y: 610, c: '#34a853', soft: '#e6f4ea', ink: '#188038', icon: 'server', label: 'Servers & VMs', sub: 'Hosts · RAID · storage' },
];
const panel = { x: 445, y: 270, w: 480, h: 370 };
const cx = panel.x + panel.w / 2;
const pathFor = (n) => {
  const left = n.x < cx;
  const ex = left ? panel.x : panel.x + panel.w;
  const ey = n.y < 450 ? panel.y + 110 : panel.y + panel.h - 110;
  const sx = left ? n.x + 62 : n.x - 62;
  const mx = (sx + ex) / 2;
  return `M${sx} ${n.y} C ${mx} ${n.y}, ${mx} ${ey}, ${ex} ${ey}`;
};

const coverHtml = () => `<!doctype html><html><head><style>${FONTS}
*{margin:0;box-sizing:border-box}
body{width:1600px;height:900px;overflow:hidden;position:relative;font-family:Inter,system-ui,sans-serif;color:#1a1033;
  background:radial-gradient(900px 700px at 15% 10%, #efe7fe 0%, transparent 60%),radial-gradient(900px 700px at 95% 100%, #e9defd 0%, transparent 55%),linear-gradient(160deg,#faf8ff,#f3eefe)}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(124,58,237,.18) 1.3px,transparent 1.5px);background-size:28px 28px;-webkit-mask-image:radial-gradient(ellipse at 50% 50%,#000 30%,transparent 80%)}
.env{position:absolute;left:90px;top:110px;width:1190px;height:690px;border-radius:44px;border:2.5px dashed #b9a2f5;background:rgba(255,255,255,.5);box-shadow:inset 0 0 0 10px rgba(255,255,255,.35)}
.env__tag{position:absolute;left:44px;top:-22px;display:flex;align-items:center;gap:10px;padding:10px 18px 10px 14px;border-radius:999px;background:#fff;border:1.5px solid #e2d6fb;box-shadow:0 10px 30px -14px rgba(76,29,149,.35);font:700 17px Inter;letter-spacing:.12em;text-transform:uppercase;color:#5b21b6}
.env__tag span{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#7c3aed}
svg.links{position:absolute;inset:0}
.node{position:absolute;width:210px;margin-left:-105px;display:grid;justify-items:center;text-align:center}
.node__tile{width:124px;height:124px;border-radius:32px;display:grid;place-items:center;background:#fff;box-shadow:0 24px 50px -22px rgba(26,16,51,.35),0 0 0 1px rgba(26,16,51,.05)}
.node__in{width:84px;height:84px;border-radius:24px;display:grid;place-items:center}
.node b{margin-top:16px;font:800 21px Manrope;color:#1a1033;letter-spacing:-.01em}
.node small{margin-top:4px;font:500 15px Inter;color:#716a8f}
.con{position:absolute;left:${panel.x}px;top:${panel.y}px;width:${panel.w}px;height:${panel.h}px;border-radius:26px;background:#fff;box-shadow:0 50px 100px -40px rgba(46,16,101,.55),0 0 0 1px rgba(124,58,237,.14);overflow:hidden}
.con__top{height:58px;display:flex;align-items:center;gap:10px;padding:0 22px;border-bottom:1px solid #eee8fa;background:linear-gradient(#fcfbff,#f8f5ff)}
.con__top i{width:11px;height:11px;border-radius:50%;background:#e4dcf6}
.con__name{margin-left:10px;display:flex;align-items:center;gap:9px;font:800 19px Manrope;color:#1a1033}
.con__live{margin-left:auto;display:flex;align-items:center;gap:7px;padding:5px 12px;border-radius:999px;background:#f3eefe;font:700 13px Inter;color:#6d28d9;letter-spacing:.06em}
.con__live:before{content:'';width:8px;height:8px;border-radius:50%;background:#7c3aed;box-shadow:0 0 0 4px rgba(124,58,237,.18)}
.con__body{padding:22px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}
.tile{height:74px;border-radius:14px;background:#f8f6fd;padding:14px}
.tile i{display:block;height:9px;width:55%;border-radius:5px;background:#ddd3f5}
.tile em{display:block;margin-top:14px;height:16px;width:70%;border-radius:6px}
.chart{grid-column:1/-1;height:140px;border-radius:14px;background:#f8f6fd;position:relative;overflow:hidden}
.chart svg{position:absolute;inset:0}
.rows{grid-column:1/-1;display:grid;gap:9px}
.row{display:flex;align-items:center;gap:10px}
.row s{width:10px;height:10px;border-radius:50%}
.row u{height:9px;border-radius:5px;background:#e9e2f8;flex:1}
.row u+u{flex:.5;background:#d9ccf7}
.cloud{position:absolute;left:1365px;top:360px;width:190px;display:grid;justify-items:center;text-align:center}
.cloud__tile{position:relative;width:118px;height:118px;border-radius:32px;display:grid;place-items:center;background:rgba(255,255,255,.7);border:2px dashed #cfc5e6}
.cloud__x{position:absolute;right:-12px;top:-12px;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#1a1033;box-shadow:0 8px 18px -6px rgba(26,16,51,.5)}
.cloud b{margin-top:16px;font:800 19px Manrope;color:#4d456b}
.cloud small{margin-top:4px;font:500 15px Inter;color:#8f88aa}
.store{position:absolute;left:${cx}px;top:700px;transform:translateX(-50%);display:flex;align-items:center;gap:12px;padding:12px 20px 12px 12px;border-radius:999px;background:#fff;box-shadow:0 18px 40px -20px rgba(46,16,101,.45),0 0 0 1px rgba(124,58,237,.12);font:700 17px Inter;color:#33284f}
.store span{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#f3eefe}
</style></head><body>
<div class="dots"></div>
<div class="env"><div class="env__tag"><span>${icon('lock', 16, '#fff', 2.4)}</span>Your environment · Self-hosted</div></div>
<svg class="links" width="1600" height="900" viewBox="0 0 1600 900">
  <defs>${nodes.map((n, i) => `<linearGradient id="g${i}" x1="${n.x < cx ? 0 : 1}" x2="${n.x < cx ? 1 : 0}" y1="0" y2="0"><stop offset="0" stop-color="${n.c}"/><stop offset="1" stop-color="#7c3aed"/></linearGradient>`).join('')}</defs>
  ${nodes.map((n, i) => `<path d="${pathFor(n)}" fill="none" stroke="url(#g${i})" stroke-width="4" stroke-linecap="round" opacity=".85"/>
  <path d="${pathFor(n)}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 26" opacity=".9"/>`).join('')}
  <path d="M1282 455 L1362 420" stroke="#cfc5e6" stroke-width="3" stroke-dasharray="6 9" stroke-linecap="round"/>
  ${nodes.map((n) => { const left = n.x < cx; const ex = left ? panel.x : panel.x + panel.w; const ey = n.y < 450 ? panel.y + 110 : panel.y + panel.h - 110; return `<circle cx="${ex}" cy="${ey}" r="9" fill="#fff" stroke="#7c3aed" stroke-width="4"/>`; }).join('')}
</svg>
${nodes.map((n) => `<div class="node" style="left:${n.x}px;top:${n.y - 62}px"><div class="node__tile"><div class="node__in" style="background:${n.soft}">${icon(n.icon, 42, n.ink || n.c, 2.2)}</div></div><b>${n.label}</b><small>${n.sub}</small></div>`).join('')}
<div class="con">
  <div class="con__top"><i></i><i></i><i></i><span class="con__name">${MARK}NettNexx</span><span class="con__live">LIVE</span></div>
  <div class="con__body">
    <div class="tile"><i></i><em style="background:#1a73e8;opacity:.75"></em></div>
    <div class="tile"><i></i><em style="background:#7c3aed;opacity:.8"></em></div>
    <div class="tile"><i></i><em style="background:#34a853;opacity:.75"></em></div>
    <div class="chart"><svg viewBox="0 0 436 140" preserveAspectRatio="none" width="436" height="140">
      <defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c3aed" stop-opacity=".28"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/></linearGradient></defs>
      <path d="M0 98 C 40 90, 60 60, 100 66 S 160 96, 200 78 S 260 34, 300 46 S 370 80, 436 52 L436 140 L0 140Z" fill="url(#ar)"/>
      <path d="M0 98 C 40 90, 60 60, 100 66 S 160 96, 200 78 S 260 34, 300 46 S 370 80, 436 52" fill="none" stroke="#7c3aed" stroke-width="3.5"/>
      <path d="M0 116 C 50 112, 90 100, 140 104 S 230 118, 280 100 S 380 92, 436 96" fill="none" stroke="#fbbc04" stroke-width="3" opacity=".9"/>
    </svg></div>
    <div class="rows">
      <div class="row"><s style="background:#1a73e8"></s><u></u><u></u></div>
      <div class="row"><s style="background:#ea4335"></s><u></u><u style="flex:.3"></u></div>
    </div>
  </div>
</div>
<div class="store"><span>${icon('database', 20, '#7c3aed', 2.2)}</span>Data stays on your server</div>
<div class="cloud"><div class="cloud__tile">${icon('cloud', 52, '#a59fbf', 2)}<span class="cloud__x">${icon('x', 20, '#fff', 3)}</span></div><b>No telemetry egress</b><small>Nothing leaves by default</small></div>
</body></html>`;


// Shared page shell for covers.
const shell = (css, body) => `<!doctype html><html><head><style>${FONTS}
*{margin:0;box-sizing:border-box}
body{width:1600px;height:900px;overflow:hidden;position:relative;font-family:Inter,system-ui,sans-serif;color:#1a1033;
  background:radial-gradient(900px 700px at 12% 8%, #efe7fe 0%, transparent 60%),radial-gradient(900px 700px at 95% 100%, #e9defd 0%, transparent 55%),linear-gradient(160deg,#faf8ff,#f3eefe)}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(124,58,237,.16) 1.3px,transparent 1.5px);background-size:28px 28px;-webkit-mask-image:radial-gradient(ellipse at 50% 50%,#000 30%,transparent 80%)}
.card{position:absolute;background:#fff;border-radius:28px;box-shadow:0 50px 100px -40px rgba(46,16,101,.45),0 0 0 1px rgba(124,58,237,.12)}
.tag{display:inline-flex;align-items:center;gap:10px;padding:9px 16px 9px 12px;border-radius:999px;background:#fff;border:1.5px solid #e2d6fb;box-shadow:0 10px 30px -14px rgba(76,29,149,.35);font:700 15px Inter;letter-spacing:.12em;text-transform:uppercase;color:#5b21b6}
.tag span{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#7c3aed}
.h{font:800 22px Manrope;letter-spacing:-.01em;color:#1a1033}
.sub{font:500 15px Inter;color:#716a8f}
${css}</style></head><body><div class="dots"></div>${body}</body></html>`;

// ---------- Cover: Wi-Fi channel planning ----------
const BLK = { a: ['#1a73e8', '#e8f0fe', '36/40'], b: ['#e8a100', '#fef7e0', '44/48'], c: ['#ea4335', '#fce8e6', '52/56'], d: ['#34a853', '#e6f4ea', '149/153'] };
const aps = [
  { x: 210, y: 230, k: 'a' }, { x: 470, y: 205, k: 'b' }, { x: 720, y: 240, k: 'd' },
  { x: 260, y: 470, k: 'd' }, { x: 520, y: 455, k: 'c', shared: true }, { x: 680, y: 500, k: 'c', shared: true },
  { x: 300, y: 610, k: 'b' }, { x: 820, y: 400, k: 'a' },
];
const strip = [['36/40', 'a'], ['44/48', 'b'], ['52/56', 'c!'], ['60/64', ''], ['100/104', ''], ['108/112', ''], ['116/120', ''], ['124/128', ''], ['132/136', ''], ['140/144', ''], ['149/153', 'd'], ['157/161', '']];
const coverWifi = () => shell(`
.floor{left:90px;top:100px;width:880px;height:700px;overflow:hidden}
.floor svg.plan{position:absolute;inset:0}
.ap{position:absolute;width:0;height:0}
.ap .cell{position:absolute;border-radius:50%;transform:translate(-50%,-50%)}
.ap .dot{position:absolute;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:18px;display:grid;place-items:center;background:#fff;box-shadow:0 14px 30px -12px rgba(26,16,51,.4),0 0 0 1px rgba(26,16,51,.06)}
.ap .ch{position:absolute;transform:translate(-50%,0);top:36px;padding:3px 10px;border-radius:999px;font:700 13px Inter;white-space:nowrap;background:#fff;box-shadow:0 6px 14px -8px rgba(26,16,51,.35)}
.warn{position:absolute;left:600px;top:360px;transform:translateX(-50%);display:flex;align-items:center;gap:10px;padding:10px 16px;border-radius:14px;background:#1a1033;color:#fff;font:700 16px Inter;box-shadow:0 16px 30px -12px rgba(26,16,51,.6);white-space:nowrap}
.warn i{width:10px;height:10px;border-radius:50%;background:#ea4335;box-shadow:0 0 0 4px rgba(234,67,53,.3)}
.ftag{position:absolute;left:120px;top:76px}
.side{left:1020px;top:150px;width:500px;padding:30px}
.grid{margin-top:20px;display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.blk{height:62px;border-radius:14px;display:grid;place-items:center;font:700 15px Inter;border:2px dashed #ddd3f5;color:#a59fbf}
.blk.on{border-style:solid}
.blk.sh{position:relative}
.blk.sh:after{content:'2 APs';position:absolute;top:-10px;right:-8px;padding:2px 8px;border-radius:999px;background:#1a1033;color:#fff;font:700 11px Inter}
.leg{margin-top:20px;display:flex;gap:18px;font:600 14px Inter;color:#716a8f}
.leg span{display:flex;align-items:center;gap:7px}
.leg i{width:14px;height:14px;border-radius:4px}
.util{left:1020px;top:560px;width:500px;padding:26px 30px}
.bar{margin-top:16px;height:16px;border-radius:999px;background:linear-gradient(90deg,#34a853 0 30%,#fbbc04 30% 50%,#f29900 50% 70%,#ea4335 70%);position:relative}
.bar b{position:absolute;left:62%;top:-9px;width:6px;height:34px;border-radius:3px;background:#1a1033;box-shadow:0 0 0 3px #fff}
.scale{margin-top:14px;display:flex;justify-content:space-between;font:600 13px Inter;color:#716a8f}
`, `
<div class="card floor">
  <svg class="plan" width="880" height="700" viewBox="0 0 880 700" fill="none" stroke="#e6dff6" stroke-width="3">
    <rect x="30" y="30" width="820" height="640" rx="18"/><path d="M30 340h300M420 340h430M330 30v180M330 260v160M580 340v330M580 30v120M580 200v140"/>
    <path d="M150 340v330M30 520h120" />
  </svg>
  ${aps.map((a) => { const [c, soft, ch] = BLK[a.k]; return `<div class="ap" style="left:${a.x}px;top:${a.y}px">
    <div class="cell" style="width:${a.shared ? 300 : 230}px;height:${a.shared ? 300 : 230}px;background:radial-gradient(circle, ${c}${a.shared ? '40' : '26'} 0%, ${c}10 60%, transparent 71%);${a.shared ? `border:2.5px dashed ${c}99;` : ''}"></div>
    <div class="dot">${icon('wifi', 28, c, 2.4)}</div>
    <div class="ch" style="color:${c}">ch ${ch}</div></div>`; }).join('')}
  <div class="warn"><i></i>Same block · sharing airtime</div>
</div>
<div class="ftag tag"><span>${icon('wifi', 15, '#fff', 2.6)}</span>Wi-Fi channel plan · 5 GHz</div>
<div class="card side">
  <div class="h">5 GHz blocks at 40 MHz</div>
  <div class="sub" style="margin-top:6px">Each pair is one block of airtime</div>
  <div class="grid">${strip.map(([n, k]) => { const sh = k.endsWith('!'); const key = k.replace('!', ''); if (!key) return `<div class="blk">${n}</div>`; const [c, soft] = BLK[key]; return `<div class="blk on${sh ? ' sh' : ''}" style="background:${soft};border-color:${c};color:${c === '#e8a100' ? '#b06000' : c}">${n}</div>`; }).join('')}</div>
  <div class="leg"><span><i style="background:linear-gradient(90deg,#1a73e8 0 25%,#fbbc04 25% 50%,#ea4335 50% 75%,#34a853 75%)"></i>In use</span><span><i style="border:2px dashed #cfc5e6"></i>Free</span><span><i style="background:#1a1033"></i>Shared</span></div>
</div>
<div class="card util">
  <div class="h">Channel utilization at peak</div>
  <div class="bar"><b></b></div>
  <div class="scale"><span>Fine</span><span>Watch</span><span>Users notice</span><span>Act</span></div>
</div>`);

// ---------- Cover: shadow AI data protection ----------
const coverShadowAI = () => shell(`
.prompt{left:90px;top:250px;width:470px;padding:28px}
.prompt .top,.out .top{display:flex;align-items:center;gap:12px}
.av{display:grid;place-items:center;width:44px;height:44px;border-radius:14px;background:#f3eefe}
.txt{margin-top:20px;font:500 19px/1.75 Inter;color:#33284f}
.hl{padding:2px 8px;border-radius:7px;font-weight:700}
.p1{background:#fce8e6;color:#d93025}.p2{background:#fef7e0;color:#b06000}.p3{background:#e8f0fe;color:#1a73e8}
.m{padding:2px 8px;border-radius:7px;background:#ede7fb;color:#6d28d9;font:700 16px ui-monospace,Menlo,monospace}
.hub{position:absolute;left:640px;top:370px;width:240px;display:grid;justify-items:center;text-align:center}
.hub__tile{width:150px;height:150px;border-radius:44px;display:grid;place-items:center;background:linear-gradient(145deg,#8b5cf6,#5b21b6);box-shadow:0 40px 70px -24px rgba(91,33,182,.75),inset 0 1px 0 rgba(255,255,255,.3)}
.hub b{margin-top:18px;font:800 22px Manrope}
.hub small{margin-top:4px;font:500 15px Inter;color:#716a8f}
svg.flow{position:absolute;inset:0}
.out{left:960px;top:150px;width:550px;padding:26px 28px}
.dest{left:960px;top:510px;width:550px;padding:14px 28px}
.row{display:flex;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid #f0ebfa}
.row:last-child{border-bottom:0}
.row .ic{display:grid;place-items:center;width:48px;height:48px;border-radius:14px}
.row b{font:700 19px Inter;color:#1a1033}
.row small{display:block;font:500 14px Inter;color:#716a8f;margin-top:2px}
.pill{margin-left:auto;display:flex;align-items:center;gap:7px;padding:7px 14px;border-radius:999px;font:800 14px Inter;letter-spacing:.06em}
.tagpos{position:absolute;left:90px;top:160px}
`, `
<div class="tagpos tag"><span>${icon('shield', 15, '#fff', 2.6)}</span>AI governance · Shadow AI</div>
<div class="card prompt">
  <div class="top"><span class="av">${icon('laptop', 24, '#7c3aed', 2.2)}</span><div><div class="h" style="font-size:20px">Employee prompt</div><div class="sub">Sent from a work browser</div></div></div>
  <div class="txt">Draft a reply to <span class="hl p1">Customer name</span> at <span class="hl p2">name@company.com</span> about their renewal. Use key <span class="hl p3">sk-live-••••</span> to check the account.</div>
</div>
<svg class="flow" width="1600" height="900" viewBox="0 0 1600 900" fill="none">
  <defs><linearGradient id="fl" x1="0" x2="1"><stop offset="0" stop-color="#c4b5fd"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>
  <path d="M560 445 C 600 445, 610 445, 680 445" stroke="#a78bfa" stroke-width="5" stroke-linecap="round"/>
  <path d="M840 420 C 900 420, 900 270, 960 270" stroke="#7c3aed" stroke-width="5" stroke-linecap="round"/>
  <path d="M840 470 C 900 470, 900 640, 960 640" stroke="#7c3aed" stroke-width="5" stroke-linecap="round" opacity=".55"/>
  <path d="M560 445 C 600 445, 610 445, 680 445 M840 420 C 900 420, 900 270, 960 270 M840 470 C 900 470, 900 640, 960 640" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 22"/>
</svg>
<div class="hub"><div class="hub__tile">${icon('shield', 70, '#fff', 1.8)}</div><b>GuardNexx</b><small>Redaction proxy</small></div>
<div class="card out">
  <div class="top"><span class="av">${icon('eyeoff', 24, '#7c3aed', 2.2)}</span><div><div class="h" style="font-size:20px">What the AI tool receives</div><div class="sub">Sensitive values masked before it leaves</div></div></div>
  <div class="txt" style="font-size:18px">Draft a reply to <span class="m">[NAME]</span> at <span class="m">[EMAIL]</span> about their renewal. Use key <span class="m">[SECRET]</span> to check the account.</div>
</div>
<div class="card dest">
  <div class="row"><span class="ic" style="background:#e6f4ea">${icon('sparkles', 24, '#188038', 2.2)}</span><div><b>Approved AI assistant</b><small>Reviewed terms</small></div><span class="pill" style="background:#e6f4ea;color:#188038">${icon('check', 15, '#188038', 3)}ALLOW</span></div>
  <div class="row"><span class="ic" style="background:#e8f0fe">${icon('code', 24, '#1a73e8', 2.2)}</span><div><b>Code assistant</b><small>Useful, data is the concern</small></div><span class="pill" style="background:#e8f0fe;color:#1a73e8">${icon('eyeoff', 15, '#1a73e8', 2.6)}MASK</span></div>
  <div class="row"><span class="ic" style="background:#fce8e6">${icon('ban', 24, '#d93025', 2.2)}</span><div><b>Unapproved AI site</b><small>Does not meet requirements</small></div><span class="pill" style="background:#fce8e6;color:#d93025">${icon('ban', 15, '#d93025', 2.6)}BLOCK</span></div>
</div>`);

// ---------- Open Graph ----------
const ogHtml = (p, coverPng) => `<!doctype html><html><head><style>${FONTS}
*{margin:0;box-sizing:border-box} body{width:1200px;height:630px;overflow:hidden;position:relative;font-family:Manrope,Inter,system-ui,sans-serif;color:#1a1033;
  background:radial-gradient(900px 600px at 100% 0%, #e7dcfd 0%, #f3eefe 40%, #fff 75%)}
.copy{position:absolute;left:64px;top:60px;bottom:64px;width:520px;display:flex;flex-direction:column}
.brand img{height:30px}
.k{margin-top:auto;display:flex;align-items:center;gap:12px;font:700 18px Inter;letter-spacing:.12em;text-transform:uppercase;color:#7c3aed}
.k i{width:34px;height:9px;border-radius:3px;background:linear-gradient(90deg,#1a73e8 0 25%,#fbbc04 25% 50%,#ea4335 50% 75%,#34a853 75%)}
h1{margin-top:16px;font-size:50px;line-height:1.08;letter-spacing:-.035em;font-weight:800}
p{margin-top:18px;font:500 22px Inter;color:#4d456b;line-height:1.4}
.img{position:absolute;right:-60px;top:70px;width:680px;border-radius:22px;overflow:hidden;box-shadow:0 30px 70px -24px rgba(26,16,51,.45);border:1px solid #e9e4f5}
.img img{display:block;width:100%}
.bar{position:absolute;left:0;right:0;bottom:0;height:10px;background:linear-gradient(90deg,#1a73e8 0 25%,#fbbc04 25% 50%,#ea4335 50% 75%,#34a853 75%)}
</style></head><body>
<div class="copy"><div class="brand"><img src="${b64(pub('sellnexx-logo.svg'), 'image/svg+xml')}"></div>
<div class="k"><i></i>${p.kicker}</div><h1>${p.title}</h1><p>${p.sub}</p></div>
<div class="img"><img src="${coverPng}"></div><div class="bar"></div></body></html>`;

const posts = [
  { slug: 'self-hosted-network-monitoring', cover: coverHtml, og: { kicker: 'SellNexx Blog', title: 'Self-Hosted Network Monitoring', sub: 'Why IT teams are keeping network data in-house' } },
  { slug: 'wifi-channel-planning-guide', cover: coverWifi, og: { kicker: 'SellNexx Blog · NettNexx', title: 'Wi-Fi Channel Planning Guide', sub: 'Faster, more reliable enterprise Wi-Fi' } },
  { slug: 'shadow-ai-data-protection', cover: coverShadowAI, og: { kicker: 'SellNexx Blog · GuardNexx', title: 'Shadow AI Without the Data Leaks', sub: 'Let employees use AI tools safely' } },
];

// Only regenerate the posts named on the command line (default: all).
const only = process.argv.slice(2);

(async () => {
  fs.mkdirSync(pub('images/blog'), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  for (const p of posts.filter((x) => !only.length || only.includes(x.slug))) {
    await page.setContent(p.cover());
    await page.evaluate(() => document.fonts.ready);
    const png = await page.screenshot({ type: 'png' });
    const coverPng = `data:image/png;base64,${png.toString('base64')}`;
    // Encode WebP at two sizes in the browser (canvas.toDataURL supports image/webp in Chromium).
    for (const w of [1600, 800]) {
      const data = await page.evaluate(async ({ src, w }) => {
        const img = new Image(); img.src = src; await img.decode();
        const c = document.createElement('canvas'); c.width = w; c.height = Math.round((w * 900) / 1600);
        const ctx = c.getContext('2d'); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, 0, 0, c.width, c.height);
        return c.toDataURL('image/webp', 0.88);
      }, { src: coverPng, w });
      fs.writeFileSync(pub(`images/blog/${p.slug}-${w}.webp`), Buffer.from(data.split(',')[1], 'base64'));
    }
    await page.setViewportSize({ width: 1200, height: 630 });
    await page.setContent(ogHtml(p.og, coverPng));
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: pub(`og/blog-${p.slug}.png`) });
    await page.setViewportSize({ width: 1600, height: 900 });
    console.log('blog images', p.slug);
  }
  await browser.close();
})();
