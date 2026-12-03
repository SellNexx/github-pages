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
  smartphone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  router: '<rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6.01 18H6M10.01 18H10M15 10v4M17.84 7.17a4 4 0 0 0-5.66 0M20.66 4.34a8 8 0 0 0-11.31 0"/>',
  key: '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4M21 2l-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  trash: '<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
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

// ---------- Cover: SNMP monitoring ----------
const coverSnmp = () => {
  const devs = [
    { x: 150, y: 200, ic: 'network', n: 'Core switch', c: '#1a73e8' },
    { x: 150, y: 400, ic: 'router', n: 'WAN router', c: '#e8a100' },
    { x: 150, y: 600, ic: 'flame', n: 'Firewall', c: '#ea4335' },
    { x: 150, y: 800, ic: 'wifi', n: 'Access point', c: '#34a853' },
  ];
  const hub = { x: 640, y: 470 };
  return shell(`
.dev{position:absolute;left:90px;width:300px;height:120px;transform:translateY(-50%);display:flex;align-items:center;gap:16px;padding:0 22px}
.dev .ic{display:grid;place-items:center;width:58px;height:58px;border-radius:16px}
.dev b{display:block;font:700 20px Inter}.dev small{font:500 14px Inter;color:#716a8f}
.dev .st{margin-left:auto;width:12px;height:12px;border-radius:50%;background:#34a853;box-shadow:0 0 0 5px rgba(52,168,83,.18)}
svg.flow{position:absolute;inset:0}
.hub{position:absolute;left:${hub.x - 95}px;top:${hub.y - 95}px;width:190px;display:grid;justify-items:center;text-align:center}
.hub__tile{width:190px;height:190px;border-radius:50px;display:grid;place-items:center;background:linear-gradient(145deg,#8b5cf6,#5b21b6);box-shadow:0 40px 70px -24px rgba(91,33,182,.75),inset 0 1px 0 rgba(255,255,255,.3)}
.hub b{margin-top:16px;font:800 22px Manrope}.hub small{font:500 15px Inter;color:#716a8f}
.port{position:absolute;padding:6px 12px;border-radius:999px;background:#fff;border:1.5px solid #e2d6fb;font:700 14px Inter;color:#5b21b6;box-shadow:0 8px 20px -12px rgba(76,29,149,.4)}
.oid{left:930px;top:110px;width:580px;padding:28px 30px}
.r{display:grid;grid-template-columns:1fr auto;gap:4px 16px;padding:14px 0;border-bottom:1px solid #f0ebfa;align-items:center}
.r:last-child{border-bottom:0}
.r b{font:700 18px Inter}.r code{grid-column:1;font:500 14px ui-monospace,Menlo,monospace;color:#8a82a8}
.r .v{grid-row:1/3;grid-column:2;font:800 20px Manrope;color:#5b21b6}
.sec{left:930px;top:620px;width:580px;padding:24px 30px;display:flex;align-items:center;gap:18px}
.lv{display:flex;gap:10px;margin-left:auto}
.lv span{padding:8px 14px;border-radius:999px;font:800 13px Inter;letter-spacing:.04em;border:1.5px solid #e6dff6;color:#a59fbf}
.lv span.on{background:#e6f4ea;border-color:#34a853;color:#188038}
.tagpos{position:absolute;left:90px;top:60px}
`, `
<div class="tagpos tag"><span>${icon('network', 15, '#fff', 2.6)}</span>SNMP monitoring</div>
<svg class="flow" width="1600" height="900" viewBox="0 0 1600 900" fill="none">
  ${devs.map((d) => `<path d="M390 ${d.y} C 500 ${d.y}, 470 ${hub.y}, ${hub.x - 95} ${hub.y}" stroke="${d.c}" stroke-width="4" stroke-linecap="round" opacity=".55"/>
  <path d="M390 ${d.y} C 500 ${d.y}, 470 ${hub.y}, ${hub.x - 95} ${hub.y}" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 18"/>`).join('')}
  <path d="M${hub.x + 95} ${hub.y - 40} C 870 ${hub.y - 40}, 860 330, 930 330" stroke="#7c3aed" stroke-width="5" stroke-linecap="round"/>
  <path d="M${hub.x + 95} ${hub.y + 40} C 870 ${hub.y + 40}, 860 680, 930 680" stroke="#7c3aed" stroke-width="5" stroke-linecap="round" opacity=".55"/>
</svg>
${devs.map((d) => `<div class="card dev" style="top:${d.y}px"><span class="ic" style="background:${d.c}1f">${icon(d.ic, 28, d.c, 2.2)}</span><div><b>${d.n}</b><small>SNMP agent</small></div><span class="st"></span></div>`).join('')}
<div class="port" style="left:430px;top:300px">Poll · UDP 161</div>
<div class="port" style="left:440px;top:690px">Traps · UDP 162</div>
<div class="hub"><div class="hub__tile">${icon('server', 84, '#fff', 1.7)}</div><b>NettNexx</b><small>SNMP manager</small></div>
<div class="card oid">
  <div class="h">Standard OIDs</div><div class="sub" style="margin-top:4px">Read on every poll</div>
  <div style="margin-top:10px">
    <div class="r"><b>ifHCInOctets</b><code>1.3.6.1.2.1.31.1.1.1.6</code><span class="v">64-bit</span></div>
    <div class="r"><b>ifOperStatus</b><code>1.3.6.1.2.1.2.2.1.8</code><span class="v" style="color:#188038">up</span></div>
    <div class="r"><b>sysUpTime</b><code>1.3.6.1.2.1.1.3.0</code><span class="v">${icon('clock', 22, '#5b21b6', 2.4)}</span></div>
  </div>
</div>
<div class="card sec"><span class="ic" style="display:grid;place-items:center;width:52px;height:52px;border-radius:16px;background:#f3eefe">${icon('lock', 26, '#7c3aed', 2.2)}</span><div><div class="h" style="font-size:20px">SNMPv3</div><div class="sub">Security level</div></div>
  <div class="lv"><span>noAuth</span><span>auth</span><span class="on">authPriv</span></div></div>`);
};

// ---------- Cover: MDM vs UEM ----------
const coverMdmUem = () => {
  const ep = [['laptop', 'Windows', '#1a73e8'], ['laptop', 'macOS', '#5f6368'], ['monitor', 'Linux', '#e8a100'], ['smartphone', 'Android', '#34a853']];
  return shell(`
.col{top:180px;padding:30px;height:560px}
.mdm{left:90px;width:400px}
.uem{left:560px;width:950px}
.lbl{display:inline-flex;align-items:center;gap:10px;padding:8px 16px;border-radius:999px;font:800 15px Inter;letter-spacing:.1em}
.big{margin-top:18px;font:800 40px/1.1 Manrope;letter-spacing:-.02em}
.dv{display:grid;place-items:center;border-radius:22px;background:#f7f4fd;border:1.5px solid #ece5fa}
.mdm .dv{margin-top:30px;height:230px}
.feat{margin-top:26px;display:grid;gap:12px}
.feat span{display:flex;align-items:center;gap:10px;font:600 17px Inter;color:#33284f}
.feat i{display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:#e6f4ea}
.grid4{margin-top:30px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.grid4 .dv{height:190px;align-content:center;gap:12px}
.grid4 .dv b{font:700 17px Inter}
.bar{margin-top:26px;display:flex;align-items:center;gap:18px;padding:20px 24px;border-radius:22px;background:linear-gradient(145deg,#8b5cf6,#5b21b6);color:#fff;box-shadow:0 30px 60px -28px rgba(91,33,182,.8)}
.bar b{font:800 22px Manrope}.bar small{display:block;font:500 15px Inter;opacity:.85}
.pills{margin-left:auto;display:flex;gap:10px}
.pills span{padding:8px 14px;border-radius:999px;background:rgba(255,255,255,.16);font:700 14px Inter}
.vs{position:absolute;left:497px;top:432px;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:#1a1033;color:#fff;font:800 18px Manrope;box-shadow:0 14px 30px -10px rgba(26,16,51,.6)}
.tagpos{position:absolute;left:90px;top:110px}
`, `
<div class="tagpos tag"><span>${icon('laptop', 15, '#fff', 2.6)}</span>Endpoint management</div>
<div class="card col mdm">
  <span class="lbl" style="background:#f3eefe;color:#6d28d9">MDM</span>
  <div class="big">Mobile devices</div>
  <div class="dv">${icon('smartphone', 110, '#7c3aed', 1.5)}</div>
  <div class="feat"><span><i>${icon('check', 15, '#188038', 3)}</i>Passcode &amp; encryption</span><span><i>${icon('check', 15, '#188038', 3)}</i>Remote lock &amp; wipe</span></div>
</div>
<div class="vs">vs</div>
<div class="card col uem">
  <span class="lbl" style="background:#1a1033;color:#fff">UEM</span>
  <div class="big">Every endpoint. One console.</div>
  <div class="grid4">${ep.map(([ic, n, c]) => `<div class="dv">${icon(ic, 56, c, 1.8)}<b>${n}</b></div>`).join('')}</div>
  <div class="bar">${icon('shield', 40, '#fff', 2)}<div><b>GuardNexx</b><small>One inventory · one policy model</small></div>
    <div class="pills"><span>Inventory</span><span>Compliance</span><span>Self-healing</span></div></div>
</div>`);
};

// ---------- Cover: Zero trust vs VPN ----------
const coverZt = () => {
  const apps = ['HR app', 'Finance', 'Git server', 'File share'];
  return shell(`
.pane{top:150px;height:620px;padding:30px}
.vpn{left:90px;width:640px}.zt{left:790px;width:720px}
.lbl{display:inline-flex;align-items:center;gap:10px;padding:8px 16px;border-radius:999px;font:800 15px Inter;letter-spacing:.1em}
.ttl{margin-top:14px;font:800 30px Manrope;letter-spacing:-.02em}
.user{position:absolute;display:grid;justify-items:center;gap:8px;font:700 16px Inter}
.user span{display:grid;place-items:center;width:76px;height:76px;border-radius:24px;background:#f3eefe}
.net{position:absolute;left:300px;top:150px;width:300px;height:380px;border-radius:26px;border:2.5px dashed #f2b8b5;background:#fdf3f2;padding:20px;display:grid;gap:14px;align-content:center}
.app{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:16px;background:#fff;font:700 17px Inter;box-shadow:0 10px 24px -16px rgba(26,16,51,.4)}
.app i{margin-left:auto;width:10px;height:10px;border-radius:50%}
.nt{position:absolute;left:300px;top:545px;width:300px;text-align:center;font:700 15px Inter;color:#d93025}
.checks{position:absolute;left:250px;top:160px;display:grid;gap:14px}
.ck{display:flex;align-items:center;gap:12px;width:210px;padding:14px 16px;border-radius:16px;background:#fff;border:1.5px solid #e2d6fb;font:700 16px Inter;box-shadow:0 10px 24px -16px rgba(76,29,149,.4)}
.ck em{margin-left:auto;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#e6f4ea;font-style:normal}
.zapps{position:absolute;left:520px;top:200px;display:grid;gap:14px;width:170px}
.zapps .app{padding:14px}
.zapps .off{opacity:.38;box-shadow:none;border:1.5px dashed #ddd3f5;background:transparent}
svg.f{position:absolute;inset:0}
.tagpos{position:absolute;left:90px;top:82px}
`, `
<div class="tagpos tag"><span>${icon('key', 15, '#fff', 2.6)}</span>Remote access</div>
<div class="card pane vpn">
  <span class="lbl" style="background:#fce8e6;color:#d93025">VPN</span>
  <div class="ttl">Trusted once, reaches everything</div>
  <svg class="f" width="640" height="680" fill="none"><path d="M150 340 H300" stroke="#ea4335" stroke-width="16" stroke-linecap="round" opacity=".25"/><path d="M150 340 H300" stroke="#ea4335" stroke-width="4" stroke-linecap="round"/></svg>
  <div class="user" style="left:50px;top:290px"><span>${icon('user', 36, '#7c3aed', 2)}</span>User</div>
  <div class="net">${apps.map((a) => `<div class="app">${icon('server', 20, '#ea4335', 2.2)}${a}<i style="background:#ea4335"></i></div>`).join('')}</div>
  <div class="nt">Whole network reachable</div>
</div>
<div class="card pane zt">
  <span class="lbl" style="background:#e6f4ea;color:#188038">ZERO TRUST</span>
  <div class="ttl">Checked on every request</div>
  <svg class="f" width="720" height="680" fill="none">
    <path d="M140 340 H250" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/>
    <path d="M460 340 C 490 340, 490 226, 520 226" stroke="#34a853" stroke-width="4" stroke-linecap="round"/>
  </svg>
  <div class="user" style="left:50px;top:290px"><span>${icon('user', 36, '#7c3aed', 2)}</span>User</div>
  <div class="checks">${[['user', 'Identity'], ['laptop', 'Device posture'], ['file', 'Policy']].map(([ic, n]) => `<div class="ck">${icon(ic, 20, '#7c3aed', 2.2)}${n}<em>${icon('check', 14, '#188038', 3.2)}</em></div>`).join('')}
    <div class="ck" style="background:linear-gradient(145deg,#8b5cf6,#5b21b6);color:#fff;border:0">${icon('shield', 20, '#fff', 2.2)}GuardNexx ZTNA</div></div>
  <div class="zapps">${apps.map((a, i) => `<div class="app${i ? ' off' : ''}">${icon(i ? 'lock' : 'server', 20, i ? '#a59fbf' : '#188038', 2.2)}${a}${i ? '' : '<i style="background:#34a853"></i>'}</div>`).join('')}</div>
</div>`);
};

// ---------- Cover: DPDP compliance checklist ----------
const coverDpdp = () => {
  const items = [['database', 'Data inventory', 'done'], ['file', 'Notice & consent', 'done'], ['user', 'Data principal requests', 'done'], ['lock', 'Security safeguards', 'prog'], ['bell', 'Breach response · 72 hours', 'prog'], ['trash', 'Retention & erasure', 'todo']];
  const st = { done: ['#e6f4ea', '#188038', 'Done'], prog: ['#fef7e0', '#b06000', 'In progress'], todo: ['#f3f1f8', '#8a82a8', 'To do'] };
  return shell(`
.list{left:90px;top:110px;width:820px;padding:30px 34px}
.row{display:flex;align-items:center;gap:18px;padding:16px 0;border-bottom:1px solid #f0ebfa}
.row:last-child{border-bottom:0}
.row .ic{display:grid;place-items:center;width:50px;height:50px;border-radius:15px;background:#f3eefe}
.row b{font:700 20px Inter}
.row .p{margin-left:auto;padding:7px 14px;border-radius:999px;font:800 13px Inter;letter-spacing:.04em}
.cb{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;border:2px solid #ddd3f5}
.cb.on{background:#34a853;border-color:#34a853}
.tl{left:970px;top:110px;width:540px;padding:30px}
.step{position:relative;padding:0 0 26px 40px}
.step:before{content:'';position:absolute;left:9px;top:26px;bottom:-4px;width:3px;background:#ece5fa}
.step:last-child:before{display:none}
.step i{position:absolute;left:0;top:4px;width:22px;height:22px;border-radius:50%;border:4px solid #fff;box-shadow:0 0 0 2px currentColor}
.step b{display:block;font:800 20px Manrope}.step small{font:500 15px Inter;color:#716a8f}
.pen{left:970px;top:600px;width:540px;padding:24px 30px;display:flex;align-items:center;gap:18px}
.pen .ic{display:grid;place-items:center;width:56px;height:56px;border-radius:16px;background:#fce8e6}
.tagpos{position:absolute;left:90px;top:50px}
`, `
<div class="tagpos tag"><span>${icon('file', 15, '#fff', 2.6)}</span>DPDP Act · India</div>
<div class="card list">
  <div class="h" style="font-size:24px">DPDP compliance checklist</div><div class="sub" style="margin:4px 0 8px">For IT and security teams</div>
  ${items.map(([ic, n, s]) => { const [bg, c, t] = st[s]; return `<div class="row"><span class="cb${s === 'done' ? ' on' : ''}">${s === 'done' ? icon('check', 18, '#fff', 3.2) : ''}</span><span class="ic">${icon(ic, 24, '#7c3aed', 2.2)}</span><b>${n}</b><span class="p" style="background:${bg};color:${c}">${t}</span></div>`; }).join('')}
</div>
<div class="card tl">
  <div class="h" style="margin-bottom:22px">Key dates</div>
  <div class="step" style="color:#1a73e8"><i></i><b>Aug 2023</b><small>DPDP Act passed</small></div>
  <div class="step" style="color:#7c3aed"><i></i><b>Nov 2025</b><small>DPDP Rules notified</small></div>
  <div class="step" style="color:#ea4335"><i></i><b>May 2027</b><small>Most obligations apply</small></div>
</div>
<div class="card pen"><span class="ic">${icon('alert', 28, '#d93025', 2.2)}</span><div><div class="h" style="font-size:20px">Breach report to the Board</div><div class="sub">Detailed report within 72 hours</div></div></div>`);
};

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
  { slug: 'snmp-monitoring-guide', cover: coverSnmp, og: { kicker: 'SellNexx Blog · NettNexx', title: 'SNMP Monitoring Guide', sub: 'v2c vs v3, OIDs, MIBs and traps' } },
  { slug: 'mdm-vs-uem', cover: coverMdmUem, og: { kicker: 'SellNexx Blog · GuardNexx', title: 'MDM vs UEM', sub: 'What is the difference, and which you need' } },
  { slug: 'zero-trust-vs-vpn', cover: coverZt, og: { kicker: 'SellNexx Blog · GuardNexx', title: 'Zero Trust vs VPN', sub: 'Remote access beyond the tunnel' } },
  { slug: 'dpdp-compliance-checklist', cover: coverDpdp, og: { kicker: 'SellNexx Blog · GuardNexx', title: 'DPDP Compliance Checklist', sub: 'What IT and security teams need in place' } },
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
