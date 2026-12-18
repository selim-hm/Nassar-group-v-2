// Shared brand assets + headless-Chrome renderer for OG images and brochures.
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { ROOT } = require("./programs.cjs");

const pub = (p) => pathToFileURL(path.join(ROOT, "public", p)).href;

const CHROME =
  process.env.CHROME_PATH ||
  [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
  ].find((p) => fs.existsSync(p));

function loadPuppeteer() {
  const tries = [process.env.PUPPETEER_CORE, "puppeteer-core", "puppeteer"].filter(Boolean);
  for (const t of tries) {
    try { return require(t); } catch {}
  }
  throw new Error("Install puppeteer-core (npm i -D puppeteer-core) or set PUPPETEER_CORE to its path.");
}

const FONT_CSS = `
@font-face{font-family:"Thmanyah Serif Display";src:url("${pub("fonts/thmanyah/thmanyahserifdisplay-Regular.woff2")}") format("woff2");font-weight:400}
@font-face{font-family:"Thmanyah Serif Display";src:url("${pub("fonts/thmanyah/thmanyahserifdisplay-Medium.woff2")}") format("woff2");font-weight:500}
@font-face{font-family:"Thmanyah Serif Display";src:url("${pub("fonts/thmanyah/thmanyahserifdisplay-Bold.woff2")}") format("woff2");font-weight:700}
@font-face{font-family:"Thmanyah Serif Display";src:url("${pub("fonts/thmanyah/thmanyahserifdisplay-Black.woff2")}") format("woff2");font-weight:900}
@font-face{font-family:"Shamel Sans";src:url("${pub("fonts/shamel/ShamelSansOne-Book.ttf")}") format("truetype");font-weight:400}
@font-face{font-family:"Shamel Sans";src:url("${pub("fonts/shamel/ShamelSansOne-Bold.ttf")}") format("truetype");font-weight:700}
:root{
  --navy-950:#07111f;--navy-900:#0b1d3a;--navy-800:#0f274c;--navy-700:#183764;
  --gold-600:#8a6a1f;--gold-500:#b8913a;--gold-400:#d9b45a;--gold-300:#e8cf8f;--gold-100:#f7efd9;
  --ink:#0f1b2d;--muted:#4a5568;--line:#e6e9ef;--surface:#f5f7fa;
}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:"Shamel Sans",system-ui,sans-serif;color:var(--ink)}
.display{font-family:"Thmanyah Serif Display",serif}
.tabular{font-variant-numeric:tabular-nums}
`;

const N_MARK = (size = 48, right = "currentColor") => `
<svg width="${size}" height="${size * 1.04}" viewBox="0 0 100 104" aria-hidden="true">
  <defs><linearGradient id="ng" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#E8CF8F"/><stop offset=".5" stop-color="#D9B45A"/><stop offset="1" stop-color="#B8913A"/>
  </linearGradient></defs>
  <polygon points="2,32 25,19 25,102 2,102" fill="${right}"/>
  <polygon points="25,19 76,84 76,102 66,102 25,57" fill="url(#ng)"/>
  <polygon points="76,14 98,2 98,102 76,102" fill="${right}"/>
</svg>`;

const PROGRAM_LOGOS = {
  aptd: "images/aptd-logo.png",
  cptd: "images/cptd-logo.png",
  "asis-cpp": "images/cpp-logo.png",
  "asis-psp": "images/psp-logo.png",
  capm: "images/CAPM-logo.png",
  pmp: "images/pmp-logo.jpg",
  "shrm-cp": "images/cp-logo.avif",
  "shrm-scp": "images/scp-logo.avif",
  "cipd-level-3": "images/cipd-logo.png",
  "cipd-level-5": "images/cipd-logo.png",
  "cipd-level-7": "images/cipd-logo.png",
};

const escapeHtml = (s = "") =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/** LRM after ® keeps "PMP®" intact inside RTL runs. */
const bidi = (s = "") => escapeHtml(s).replace(/®/g, "®\u200E");

async function withBrowser(fn) {
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ["--allow-file-access-from-files", "--font-render-hinting=none"],
  });
  try {
    return await fn(browser);
  } finally {
    await browser.close();
  }
}

/** Write HTML next to /public so file:// assets resolve, then load it. */
async function openHtml(browser, html, viewport) {
  const tmp = path.join(ROOT, ".render-tmp.html");
  fs.writeFileSync(tmp, html);
  const page = await browser.newPage();
  if (viewport) await page.setViewport(viewport);
  await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  return { page, cleanup: () => fs.rmSync(tmp, { force: true }) };
}

module.exports = { pub, FONT_CSS, N_MARK, PROGRAM_LOGOS, escapeHtml, bidi, withBrowser, openHtml };
