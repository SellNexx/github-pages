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
];

(async () => {
  fs.mkdirSync(pub('images/blog'), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  for (const p of posts) {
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
