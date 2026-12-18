// Generates 1200x630 Open Graph cards: public/og/home.png and public/og/<program>.png
// Usage: node scripts/og/build-og.cjs
const fs = require("fs");
const path = require("path");
const { ROOT, loadPrograms } = require("../lib/programs.cjs");
const { pub, FONT_CSS, N_MARK, PROGRAM_LOGOS, bidi, withBrowser, openHtml } = require("../lib/brand.cjs");

const OUT = path.join(ROOT, "public/og");
fs.mkdirSync(OUT, { recursive: true });

const shell = (inner) => `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>
${FONT_CSS}
body{width:1200px;height:630px;overflow:hidden;background:var(--navy-900);color:#fff;position:relative}
.glow{position:absolute;inset:0;background:radial-gradient(60% 80% at 18% 30%,rgba(217,180,90,.16),transparent 60%),radial-gradient(70% 90% at 90% 110%,rgba(24,55,100,.9),transparent 60%)}
.slash{position:absolute;top:-40px;left:300px;width:300px;height:720px}
.brand{position:absolute;top:56px;right:72px;display:flex;align-items:center;gap:16px;color:#fff}
.brand b{display:block;font-family:"Thmanyah Serif Display";font-weight:900;font-size:30px;line-height:1.1}
.brand small{display:block;font-size:16px;color:var(--gold-300);margin-top:4px}
.copy{position:absolute;right:72px;top:178px;width:640px}
.chip{display:inline-block;border:1.5px solid rgba(217,180,90,.55);color:var(--gold-300);border-radius:999px;padding:7px 18px;font-size:19px;font-weight:700}
h1{font-family:"Thmanyah Serif Display";font-weight:900;font-size:68px;line-height:1.18;margin-top:22px;text-wrap:balance}
h1 em{font-style:normal;color:var(--gold-300)}
.sub{margin-top:14px;font-size:24px;line-height:1.55;color:rgba(255,255,255,.8);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.foot{position:absolute;right:72px;bottom:54px;left:72px;display:flex;align-items:center;gap:14px}
.pill{display:flex;align-items:center;gap:10px;border:1.5px solid rgba(255,255,255,.18);border-radius:999px;padding:10px 20px;font-size:19px}
.pill svg{width:20px;height:20px;stroke:var(--gold-400)}
.price{margin-inline-start:auto;text-align:left}
.price small{display:block;font-size:16px;color:rgba(255,255,255,.6)}
.price b{font-family:"Thmanyah Serif Display";font-weight:900;font-size:46px;color:var(--gold-300)}
.bar{position:absolute;bottom:0;left:0;right:0;height:8px;background:linear-gradient(90deg,var(--gold-500),var(--gold-300),var(--gold-500))}
</style></head><body><div class="glow"></div>
<svg class="slash" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8cf8f" stop-opacity=".95"/><stop offset="1" stop-color="#d9b45a" stop-opacity=".05"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b45a" stop-opacity=".18"/><stop offset="1" stop-color="#d9b45a" stop-opacity="0"/></linearGradient></defs><polygon points="0,0 40,0 100,100 60,100" fill="url(#f)"/><line x1="0" y1="0" x2="60" y2="100" stroke="url(#s)" stroke-width="2" vector-effect="non-scaling-stroke"/><line x1="40" y1="0" x2="100" y2="100" stroke="url(#s)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
<div class="brand">${N_MARK(56, "#fff")}<div><b>مجموعة نصار</b><small>للاستشارات وتطوير الأعمال</small></div></div>
${inner}<div class="bar"></div></body></html>`;

const ICON = {
  live: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
};

function programCard(p) {
  const m = p.titleAr.match(/^(.*?)\s*\((.*)\)\s*$/) || p.titleAr.match(/^(.*?)\s+[-–—]\s+(.*)$/);
  const main = m ? m[1] : p.titleAr;
  const sub = m ? m[2] : p.issuingBodyAr;
  const logo = PROGRAM_LOGOS[p.dir];
  const pills = [
    `<span class="pill">${ICON.live}أونلاين لايف</span>`,
    p.includesHafiz ? `<span class="pill">${ICON.award}أهلية دعم «هدف»</span>` : "",
    p.includesQualityGuarantee ? `<span class="pill">${ICON.shield}ضمان الجودة</span>` : "",
  ].join("");
  const visual = logo
    ? `<div style="position:absolute;left:96px;top:150px;width:300px;height:300px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 30px 80px rgba(0,0,0,.45);outline:10px solid rgba(217,180,90,.28)"><img src="${pub(logo)}" style="width:72%;height:72%;object-fit:contain"></div>`
    : `<div style="position:absolute;left:120px;top:160px;color:#fff;opacity:.95">${N_MARK(250, "#fff")}</div>`;
  return shell(`${visual}
  <div class="copy"><span class="chip">${bidi(p.categoryAr.split(/\s[-–—]\s/)[0])}</span>
  <h1>${bidi(main)}</h1><p class="sub">${bidi(sub)}</p></div>
  <div class="foot">${pills}<div class="price"><small>رسوم البرنامج</small><b class="tabular">${bidi(p.price.replace("SAR", "ريال"))}</b></div></div>`);
}

function homeCard() {
  const logos = ["images/pmp-logo.jpg", "images/cp-logo.avif", "images/cipd-logo.png", "images/aptd-logo.png", "images/psp-logo.png"];
  return shell(`
  <img src="${pub("hero/h1.png")}" style="position:absolute;left:40px;bottom:0;height:600px;filter:drop-shadow(0 30px 50px rgba(0,0,0,.45))">
  <div class="copy" style="top:170px"><h1 style="margin-top:0;font-size:64px">تأهيل للشهادات المهنية الدولية<br><em>مسارك الأسرع للقيادة</em></h1>
  <p class="sub">برامج أونلاين لايف بقيادة محاضرين معتمدين دولياً، وبنك +2,000 سؤال، وضمان إعادة الحضور مجاناً.</p></div>
  <div class="foot" style="left:auto;gap:12px">${logos
    .map((l) => `<span style="width:72px;height:72px;border-radius:50%;background:#fff;display:grid;place-items:center"><img src="${pub(l)}" style="width:72%;height:72%;object-fit:contain"></span>`)
    .join("")}</div>`);
}

(async () => {
  const programs = loadPrograms();
  await withBrowser(async (browser) => {
    const jobs = [["home", homeCard()], ...programs.map((p) => [p.dir, programCard(p)])];
    for (const [name, html] of jobs) {
      const { page, cleanup } = await openHtml(browser, html, { width: 1200, height: 630 });
      await page.screenshot({ path: path.join(OUT, `${name}.png`), type: "png" });
      await page.close();
      cleanup();
      console.log("og", name);
    }
  });
})().catch((e) => { console.error(e); process.exit(1); });
