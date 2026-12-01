// Renders the Niyet lotus logo into app icons. Run: node tools/icons.js
const { chromium } = require("playwright");
const svg = (pad) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3DDA4"/><stop offset=".55" stop-color="#D9B66F"/><stop offset="1" stop-color="#9C7A3C"/></linearGradient></defs>
<g transform="translate(32 32) scale(${pad}) translate(-32 -32)">
<circle cx="32" cy="32" r="29" fill="none" stroke="url(#g)" stroke-width="1.6"/>
<path d="M32 14C39 24 39 36 32 46C25 36 25 24 32 14Z" fill="url(#g)"/>
<path d="M32 46C21 45 14 37 12 28C21 28 29 35 32 46Z" fill="url(#g)" opacity=".75"/>
<path d="M32 46C43 45 50 37 52 28C43 28 35 35 32 46Z" fill="url(#g)" opacity=".75"/>
<path d="M19 51Q32 57 45 51" fill="none" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round"/>
<circle cx="32" cy="9" r="1.8" fill="url(#g)"/></g></svg>`;
const page = (size, pad, round) => `<html><body style="margin:0"><div style="width:${size}px;height:${size}px;display:grid;place-items:center;
background:radial-gradient(circle at 50% 38%,#33265E,#0F0B1C 72%);${round ? "border-radius:22%;" : ""}">
<div style="width:${size * 0.78}px;height:${size * 0.78}px">${svg(pad)}</div></div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const jobs = [["www/icons/icon-192.png", 192, 1], ["www/icons/icon-512.png", 512, 1], ["www/icons/icon-maskable-512.png", 512, 0.72],
    ["www/icons/apple-touch-icon.png", 180, 1], ["resources/icon.png", 1024, 1], ["resources/icon-foreground.png", 1024, 0.62], ["resources/splash.png", 2732, 0.35]];
  for (const [file, size, pad] of jobs) {
    await p.setViewportSize({ width: size, height: size });
    let html = page(size, pad, false);
    if (file.includes("foreground")) html = html.replace(/background:[^;]+;/, "background:transparent;");
    await p.setContent(html);
    await p.screenshot({ path: file, omitBackground: file.includes("foreground"), clip: { x: 0, y: 0, width: size, height: size } });
    console.log(file);
  }
  await b.close();
})();
