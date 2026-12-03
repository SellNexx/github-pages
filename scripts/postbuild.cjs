// GitHub Pages: a page that shares its name with a folder (dist/blog.html + dist/blog/) can be served
// from /blog/ instead of /blog. Copy each such page to <name>/index.html so both addresses work.
const fs = require('fs');
const path = require('path');
const dist = path.join(__dirname, '../dist');
for (const f of fs.readdirSync(dist)) {
  if (!f.endsWith('.html')) continue;
  const dir = path.join(dist, f.replace(/\.html$/, ''));
  if (fs.existsSync(dir) && fs.statSync(dir).isDirectory() && !fs.existsSync(path.join(dir, 'index.html'))) {
    fs.copyFileSync(path.join(dist, f), path.join(dir, 'index.html'));
    console.log(`postbuild: ${f} → ${path.relative(dist, dir)}/index.html`);
  }
}

// The old site's sitemap lived at /sitemap.xml and is still registered in Google Search Console.
// Serve the current page list there too, so that entry keeps working.
const sm = path.join(dist, 'sitemap-0.xml');
if (fs.existsSync(sm)) {
  fs.copyFileSync(sm, path.join(dist, 'sitemap.xml'));
  console.log('postbuild: sitemap-0.xml → sitemap.xml');
}
