// Generates favicons, the Organization logo PNG and the Open Graph (social share) images.
// Uses the pre-installed Playwright. Run: node scripts/generate-brand-assets.cjs
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const pub = (p) => path.join(__dirname, '../public', p);
const b64 = (p, mime) => `data:${mime};base64,${fs.readFileSync(pub(p)).toString('base64')}`;
const MARK = `<svg viewBox="0 0 30 26" xmlns="http://www.w3.org/2000/svg"><path d="M14 0L6.53623 12H0L7.46377 0H14Z" fill="#1A73E8"/><path d="M14 26H7.43736L0 14H6.56264L14 26Z" fill="#FBBC04"/><path d="M16 0L23.4638 12H30L22.5362 0H16Z" fill="#EA4335"/><path d="M16 26H22.5626L30 14H23.4374L16 26Z" fill="#34A853"/></svg>`;

const og = [
  { file: 'sellnexx-enterprise-it-software', kicker: 'Enterprise Software', title: 'Software that helps IT teams operate, secure and scale.', sub: 'NettNexx · GuardNexx · HRNexx', shots: ['images/nettnexx-network-monitoring-dashboard-1600.webp', 'images/guardnexx-endpoint-security-dashboard-1600.webp'] },
  { file: 'nettnexx-self-hosted-network-operations', kicker: 'NettNexx · Operate', title: 'Your entire network. One live console. On your server.', sub: 'Self-hosted network operations platform', logo: 'nettnexx-logo.svg', shots: ['images/nettnexx-network-monitoring-dashboard-1600.webp', 'images/nettnexx-live-network-topology-map-1600.webp'] },
  { file: 'guardnexx-device-identity-data-protection', kicker: 'GuardNexx · Protect', title: 'Secure identities. Control devices. Protect data.', sub: 'Enterprise device & data protection platform', logo: 'guardnexx-logo.svg', shots: ['images/guardnexx-endpoint-security-dashboard-1600.webp', 'images/guardnexx-tamper-evident-audit-log-1600.webp'] },
  { file: 'hrnexx-workforce-management', kicker: 'HRNexx · Coming Soon', title: 'Workforce Management, simplified.', sub: 'Join the waitlist for launch updates' },
  { file: 'about-sellnexx', kicker: 'About SellNexx', title: 'Building software for the complexity behind modern businesses.', sub: 'Build. Operate. Secure. Simplify.' },
  { file: 'contact-sellnexx', kicker: 'Contact', title: "Let's talk about what you're trying to solve.", sub: 'sales@sellnexx.com' },
];

const ogHtml = (p) => `<!doctype html><html><head><style>
  *{margin:0;box-sizing:border-box} body{width:1200px;height:630px;overflow:hidden;position:relative;font-family:Manrope,Inter,system-ui,sans-serif;color:#1a1033;
    background:radial-gradient(900px 600px at 100% 0%, #e7dcfd 0%, #f3eefe 40%, #fff 75%)}
  .grid{position:absolute;inset:0;background-image:radial-gradient(rgba(124,58,237,.22) 1.2px,transparent 1.4px);background-size:26px 26px;-webkit-mask-image:linear-gradient(100deg,transparent 40%,#000 90%)}
  .copy{position:absolute;left:72px;top:64px;bottom:64px;width:${p.shots ? 560 : 640}px;display:flex;flex-direction:column}
  .brand{display:flex;align-items:center;gap:16px}
  .brand img{height:34px}
  .by{font:600 18px Inter,system-ui;color:#716a8f;padding-left:16px;border-left:2px solid #e9e4f5}
  .k{margin-top:auto;display:flex;align-items:center;gap:12px;font:700 20px Inter,system-ui;letter-spacing:.12em;text-transform:uppercase;color:#7c3aed}
  .k i{width:34px;height:9px;border-radius:3px;background:linear-gradient(90deg,#1a73e8 0 25%,#fbbc04 25% 50%,#ea4335 50% 75%,#34a853 75%)}
  h1{margin-top:18px;font-size:${p.shots ? 52 : 64}px;line-height:1.08;letter-spacing:-.035em;font-weight:800}
  p{margin-top:20px;font:500 24px Inter,system-ui;color:#4d456b}
  .shots{position:absolute;right:-40px;top:96px;width:620px;height:470px}
  .shots img{position:absolute;width:560px;border-radius:14px;border:1px solid #e9e4f5;box-shadow:0 30px 70px -24px rgba(26,16,51,.45)}
  .shots img:nth-child(1){right:0;top:0;opacity:.9}
  .shots img:nth-child(2){left:0;bottom:0;width:520px}
  .bigmark{position:absolute;right:90px;top:150px;width:300px;opacity:.95}
  .bar{position:absolute;left:0;right:0;bottom:0;height:10px;background:linear-gradient(90deg,#1a73e8 0 25%,#fbbc04 25% 50%,#ea4335 50% 75%,#34a853 75%)}
</style></head><body><div class="grid"></div>
<div class="copy">
  <div class="brand"><img src="${b64(p.logo || 'sellnexx-logo.svg', 'image/svg+xml')}">${p.logo ? '<span class="by">by SellNexx</span>' : ''}</div>
  <div class="k"><i></i>${p.kicker}</div><h1>${p.title}</h1><p>${p.sub}</p>
</div>
${p.shots ? `<div class="shots">${p.shots.map((s) => `<img src="${b64(s, 'image/webp')}">`).join('')}</div>` : `<div class="bigmark">${MARK}</div>`}
<div class="bar"></div></body></html>`;

const iconHtml = (size, pad, bg) => `<!doctype html><html><head><style>*{margin:0}body{width:${size}px;height:${size}px;display:grid;place-items:center;background:${bg}}svg{width:${size - pad * 2}px;height:auto}</style></head><body>${MARK}</body></html>`;

(async () => {
  fs.mkdirSync(pub('og'), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  // Favicons & app icons
  for (const [name, size, pad, bg] of [['favicon-32x32.png', 32, 2, 'transparent'], ['favicon-16x16.png', 16, 1, 'transparent'], ['apple-touch-icon.png', 180, 30, '#ffffff'], ['icon-192.png', 192, 32, '#ffffff'], ['icon-512.png', 512, 86, '#ffffff']]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(iconHtml(size, pad, bg));
    await page.screenshot({ path: pub(name), omitBackground: bg === 'transparent' });
  }
  // Organization logo (PNG for search engines)
  await page.setViewportSize({ width: 600, height: 120 });
  await page.setContent(`<!doctype html><html><body style="margin:0;width:600px;height:120px;display:grid;place-items:center;background:#fff"><img style="width:540px" src="${b64('sellnexx-logo.svg', 'image/svg+xml')}"></body></html>`);
  await page.screenshot({ path: pub('sellnexx-logo.png') });
  // Open Graph images (Manrope/Inter are loaded from the installed packages)
  const fontCss = ['@fontsource-variable/manrope/index.css', '@fontsource-variable/inter/index.css'];
  await page.setViewportSize({ width: 1200, height: 630 });
  for (const p of og) {
    await page.setContent(ogHtml(p));
    for (const f of fontCss) await page.addStyleTag({ path: require.resolve(f) }).catch(() => {});
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: pub(`og/${p.file}.png`) });
    console.log('og', p.file);
  }
  await browser.close();
})();
