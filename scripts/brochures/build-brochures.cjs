// Regenerates the program brochures in public/brochures/*.pdf from the program
// page data (src/app/programs/*/page.tsx), in the site's navy/gold identity.
// Usage: node scripts/brochures/build-brochures.cjs [programDir ...]
const fs = require("fs");
const path = require("path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const L = require("lucide-react");
const { ROOT, loadPrograms, splitFacts } = require("../lib/programs.cjs");
const { pub, FONT_CSS, N_MARK, PROGRAM_LOGOS, bidi, withBrowser, openHtml } = require("../lib/brand.cjs");

const icon = (Comp, size = 18, sw = 1.8) => renderToStaticMarkup(React.createElement(Comp, { size, strokeWidth: sw }));

// Contact details as published on the site (src/content/contact.ts)
const contactSrc = fs.readFileSync(path.join(ROOT, "src/content/contact.ts"), "utf8");
const CONTACT = {
  phoneDisplay: contactSrc.match(/phoneDisplay:\s*"([^"]+)"/)[1],
  email: contactSrc.match(/email:\s*"([^"]+)"/)[1],
  address: "مول داون تاون، السادات، المنوفية، مصر",
  site: "www.nassaradvisory.com",
};

// Guarantee wording shared with the program pages
const detailSrc = fs.readFileSync(path.join(ROOT, "src/components/ProgramDetail/ProgramDetailClient.tsx"), "utf8");
const constant = (name) => (detailSrc.match(new RegExp(`const ${name} = "([^"]+)"`)) || [])[1] || "";
const GUARANTEE = {
  quality: constant("QUALITY_GUARANTEE_AR"),
  hadaf: constant("HAFIZ_CLAUSE_AR"),
  payment: constant("FLEXIBLE_PAYMENT_AR"),
};

const COVER_PHOTO = (dir) =>
  /^(pmp|capm)$/.test(dir) ? "highlights/material.jpg"
  : /^shrm|^cipd/.test(dir) ? "highlights/students.jpg"
  : /^(aptd|cptd)$/.test(dir) ? "highlights/smallBatch.jpg"
  : /^asis/.test(dir) ? "highlights/safe.jpg"
  : "highlights/faculty.jpg";

const clean = (s = "") => String(s).replace(/\*\*/g, "").trim();

/** Picks an icon for a study-format fact by its wording. */
function factIcon(text) {
  if (/Zoom|أونلاين|لايف/.test(text)) return L.MonitorPlay;
  if (/المدة|أسابيع|أشهر|شهراً|سنة/.test(text)) return L.CalendarRange;
  if (/ساعة|ساعات/.test(text)) return L.Clock3;
  if (/جلسات|محاضرت|أيام|أسبوعياً|مسائية/.test(text)) return L.MoonStar;
  if (/لغة|اللغة|شرح|عربي|إنجليزي|English/.test(text)) return L.Languages;
  if (/اختبار|سؤال|امتحان/.test(text)) return L.ClipboardCheck;
  if (/تقييم|أبحاث|بحث|Assignments/.test(text)) return L.FileText;
  if (/شهادة|PDU/.test(text)) return L.Award;
  return L.CircleCheck;
}

function parseFees(feesAr) {
  const t = clean(feesAr);
  const official = (t.match(/السعر الرسمي:\s*([\d,]+)/) || t.match(/^([\d,]+)\s*ريال/) || [])[1];
  const group = (t.match(/سعر المجموعات والعروض:\s*([\d,]+)/) || [])[1];
  const payment = (t.match(/\(([^)]*(?:تقسيط|كاش)[^)]*)\)/) || [])[1];
  const after = t.split(/\s—\s/)[1] || "";
  let includesText = after;
  let excludes = "";
  let note = "";
  const ex = after.match(/(?:غير مشمولة:|ملاحظة:)\s*(.*?)(?=\s*يستغرق|$)/);
  if (ex) {
    excludes = ex[1].trim();
    includesText = after.slice(0, ex.index);
  }
  const nt = after.match(/(يستغرق[^.]*\.)/);
  if (nt) {
    note = nt[1];
    includesText = includesText.replace(nt[1], "");
  }
  includesText = includesText.replace(/^شاملة:?\s*/, "").replace(/\.\s*$/, "");
  const includes = includesText
    .split(/،\s*/)
    .map((s) => s.replace(/^و(?=ال|ضمان|دعم|متابعة|شهادة)/, "").replace(/\.$/, "").trim())
    .filter((s) => s.length > 2);
  return { official, group, payment, includes, excludes, note };
}

function sectionHead(num, title) {
  return `<div class="sh"><span class="num tabular">${num}</span><h2 class="display">${bidi(title)}</h2><span class="rule"></span></div>`;
}

function brochureHtml(p) {
  const m = p.titleAr.match(/^(.*?)\s*\((.*)\)\s*$/) || p.titleAr.match(/^(.*?)\s+[-–—]\s+(.*)$/);
  const main = m ? m[1] : p.titleAr;
  const sub = m ? m[2] : "";
  const logo = PROGRAM_LOGOS[p.dir];
  const facts = splitFacts(clean(p.studyFormatAr)).map((f) => f.replace(/^المدة:\s*/, "المدة: "));
  const exam = p.officialExamAr ? splitFacts(clean(p.officialExamAr)) : [];
  // exam details get their own section; keep the study list about the course itself
  const studyFacts = exam.length ? facts.filter((f) => !/^الاختبار:|^الأفراد|^المحاور/.test(f)) : facts;
  const fees = parseFees(p.feesAr);
  const specs = p.specializationsAr || [];
  const coverFacts = facts.slice(0, 6);
  const heroH = 180 + (3 - Math.ceil(coverFacts.length / 2)) * 17;
  let n = 0;
  const next = () => String(++n).padStart(2, "0");

  const badges = [
    p.includesQualityGuarantee && [L.ShieldCheck, "ضمان الجودة وإعادة الحضور"],
    p.includesHafiz && [L.BadgeCheck, "أهلية دعم «هدف»"],
    p.includesFlexiblePayment && [L.WalletCards, "تقسيط حتى 4 دفعات"],
    [L.Headset, "متابعة حتى يوم الاختبار"],
  ].filter(Boolean).slice(0, 3);

  const guarantees = [
    p.includesQualityGuarantee && [L.ShieldCheck, "ضمان الجودة والمتابعة", GUARANTEE.quality.replace(/^ضمان الجودة والمتابعة:\s*/, "")],
    p.includesHafiz && [L.BadgeCheck, "أهلية دعم «هدف»", GUARANTEE.hadaf.replace(/^أهلية دعم «هدف»:\s*/, "")],
    p.includesFlexiblePayment && [L.WalletCards, "سداد مرن", GUARANTEE.payment],
  ].filter(Boolean);

  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${bidi(p.titleAr)} — مجموعة نصار</title><style>
${FONT_CSS}
@page{size:A4;margin:16mm 15mm 18mm}
@page :first{margin:0}
body{font-size:10.5pt;line-height:1.85;color:var(--ink)}
.cover{height:297mm;width:210mm;position:relative;overflow:hidden;break-after:page;background:#fff}
.hero{position:absolute;inset:0 0 auto 0;height:${heroH}mm;overflow:hidden;background:var(--navy-900);color:#fff}
.hero .photo{position:absolute;inset:0;background:url("${pub(COVER_PHOTO(p.dir))}") center/cover;transform:scale(1.32);opacity:.55}
.hero .shade{position:absolute;inset:0;background:linear-gradient(200deg,rgba(7,17,31,.55) 0%,rgba(11,29,58,.88) 55%,var(--navy-900) 100%)}
.hero .slash{position:absolute;top:-10mm;left:28mm;width:46mm;height:${heroH + 24}mm}
.lock{position:absolute;top:14mm;right:16mm;display:flex;gap:10px;align-items:center}
.lock b{display:block;font-family:"Thmanyah Serif Display";font-weight:900;font-size:17pt;line-height:1.1}
.lock small{display:block;font-size:8.5pt;color:var(--gold-300)}
.logo{position:absolute;top:14mm;left:16mm;width:30mm;height:30mm;border-radius:50%;background:#fff;display:grid;place-items:center;outline:2.2mm solid rgba(217,180,90,.3)}
.logo img{width:72%;height:72%;object-fit:contain}
.htext{position:absolute;right:16mm;left:16mm;bottom:16mm}
.chip{display:inline-block;border:1px solid rgba(232,207,143,.6);color:var(--gold-300);border-radius:99px;padding:1.2mm 4mm;font-size:9pt;font-weight:700}
.htext h1{font-family:"Thmanyah Serif Display";font-weight:900;font-size:34pt;line-height:1.2;margin-top:5mm;text-wrap:balance}
.htext .sub{font-size:13pt;color:var(--gold-300);margin-top:1mm}
.htext .desc{font-size:10pt;line-height:1.9;color:rgba(255,255,255,.82);margin-top:4mm;max-width:160mm}
.cbody{position:absolute;top:${heroH}mm;right:0;left:0;bottom:20mm;padding:8mm 16mm 9mm;display:flex;flex-direction:column}
.kf{display:grid;grid-template-columns:1fr 1fr;gap:3mm 6mm}
.kf div{display:flex;gap:3mm;align-items:flex-start;padding:2.4mm 0;border-bottom:1px solid var(--line);font-size:10pt;line-height:1.7}
.kf svg,.list svg{flex:none;color:var(--gold-500);margin-top:.6mm}
.badges{display:flex;gap:3mm;margin-top:auto}
.badges span{flex:1;display:flex;align-items:center;gap:2.5mm;background:var(--gold-100);color:var(--navy-800);border-radius:3mm;padding:3mm 3.5mm;font-weight:700;font-size:9.2pt;line-height:1.4}
.badges svg{flex:none;color:var(--gold-600)}
.cfoot{position:absolute;bottom:0;right:0;left:0;height:20mm;background:var(--navy-900);color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 16mm}
.cfoot .price small{display:block;font-size:8.5pt;color:rgba(255,255,255,.6)}
.cfoot .price b{font-family:"Thmanyah Serif Display";font-weight:900;font-size:20pt;color:var(--gold-300)}
.cfoot .wa{display:flex;align-items:center;gap:2mm;font-weight:700;font-size:10.5pt}
.cfoot .wa svg{color:var(--gold-400)}
.sh{display:flex;align-items:center;gap:3mm;margin:9mm 0 4mm;break-after:avoid}
.sh .num{font-family:"Thmanyah Serif Display";font-weight:900;font-size:13pt;color:var(--gold-500)}
.sh h2{font-weight:900;font-size:18pt;color:var(--navy-800);line-height:1.2}
.sh .rule{flex:1;height:1.5px;background:linear-gradient(to left,var(--gold-400),transparent)}
section:first-of-type .sh{margin-top:0}
.body-p{color:#2d3748}
.issuer{display:flex;gap:5mm;align-items:center;background:var(--surface);border-radius:4mm;padding:5mm;margin-top:4mm;break-inside:avoid}
.issuer .il{flex:none;width:20mm;height:20mm;border-radius:50%;background:#fff;display:grid;place-items:center;border:1px solid var(--line)}
.issuer .il img{width:72%;height:72%;object-fit:contain}
.issuer b{display:block;color:var(--navy-800);font-size:11.5pt}
.list{display:grid;grid-template-columns:1fr 1fr;gap:0 7mm}
.list.one{grid-template-columns:1fr}
.list div{display:flex;gap:3mm;align-items:flex-start;padding:2.6mm 0;border-bottom:1px dashed var(--line);break-inside:avoid}
.callout{display:flex;gap:4mm;background:var(--surface);border-inline-start:0;border-radius:4mm;padding:5mm;break-inside:avoid}
.callout svg{flex:none;color:var(--gold-600)}
.specs{display:flex;flex-wrap:wrap;gap:2.5mm}
.specs span{border:1px solid var(--line);border-radius:99px;padding:1.4mm 4mm;font-size:9.5pt}
.prices{display:grid;grid-template-columns:${fees.group ? "1fr 1fr" : "1fr"};gap:4mm;break-inside:avoid}
.pc{border-radius:4mm;padding:5mm 6mm;border:1px solid var(--line)}
.pc.hl{background:var(--navy-900);color:#fff;border-color:transparent}
.pc small{display:block;font-size:9pt;opacity:.75}
.pc b{font-family:"Thmanyah Serif Display";font-weight:900;font-size:24pt;line-height:1.3}
.pc.hl b{color:var(--gold-300)}
.pc .pay{font-size:9pt;opacity:.8}
.sub-h{break-after:avoid;font-weight:700;color:var(--navy-800);margin:5mm 0 1mm;font-size:11pt}
.excl{margin-top:4mm;font-size:9.5pt;color:#4a5568;display:flex;gap:2.5mm;align-items:flex-start}
.excl svg{flex:none;color:#a0aec0;margin-top:.8mm}
.guar{background:var(--navy-900);color:rgba(255,255,255,.88);border-radius:5mm;padding:3mm 7mm;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.guar div{break-inside:avoid;display:flex;gap:4mm;padding:4.5mm 0;border-bottom:1px solid rgba(255,255,255,.1)}
.guar div:last-child{border-bottom:0}
.guar svg{flex:none;color:var(--gold-400);margin-top:1mm}
.guar b{display:block;color:var(--gold-300);font-size:11pt}
.disc{margin-top:6mm;font-size:9pt;color:#5a4a1f;background:#fbf6e9;border-radius:3mm;padding:4mm 5mm;display:flex;gap:3mm;break-inside:avoid}
.disc svg{flex:none;color:var(--gold-600);margin-top:.6mm}
.contact{margin-top:9mm;background:var(--navy-900);color:#fff;border-radius:5mm;padding:7mm;position:relative;overflow:hidden;break-inside:avoid}
.contact h3{font-family:"Thmanyah Serif Display";font-weight:900;font-size:17pt}
.contact p.lead{color:rgba(255,255,255,.75);font-size:10pt;margin-top:1mm}
.cgrid{display:grid;grid-template-columns:1fr 1fr;gap:3mm 6mm;margin-top:5mm}
.cgrid div{display:flex;gap:2.5mm;align-items:center;font-size:10pt}
.cgrid svg{flex:none;color:var(--gold-400)}
.ltr{direction:ltr;unicode-bidi:isolate}
.sign{margin-top:5mm;padding-top:4mm;border-top:1px solid rgba(255,255,255,.12);font-size:9.5pt;color:rgba(255,255,255,.7)}
.sign b{color:#fff}
</style></head><body>

<div class="cover">
  <div class="hero">
    <div class="photo"></div><div class="shade"></div>
    <svg class="slash" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8cf8f" stop-opacity=".95"/><stop offset="1" stop-color="#d9b45a" stop-opacity=".05"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b45a" stop-opacity=".2"/><stop offset="1" stop-color="#d9b45a" stop-opacity="0"/></linearGradient></defs><polygon points="0,0 40,0 100,100 60,100" fill="url(#f)"/><line x1="0" y1="0" x2="60" y2="100" stroke="url(#s)" stroke-width="1.4" vector-effect="non-scaling-stroke"/><line x1="40" y1="0" x2="100" y2="100" stroke="url(#s)" stroke-width="1.4" vector-effect="non-scaling-stroke"/></svg>
    <div class="lock">${N_MARK(40, "#fff")}<div><b>مجموعة نصار</b><small>للاستشارات وتطوير الأعمال</small></div></div>
    ${logo ? `<div class="logo"><img src="${pub(logo)}"></div>` : ""}
    <div class="htext">
      <span class="chip">${bidi(p.categoryAr.split(/\s[-–—]\s/)[0])}</span>
      <h1>${bidi(main)}</h1>
      ${sub ? `<div class="sub">${bidi(sub)}</div>` : ""}
      <p class="desc">${bidi(clean(p.issuingBodyDetailsAr))}</p>
    </div>
  </div>
  <div class="cbody">
    <div class="kf">${coverFacts.map((f) => `<div>${icon(factIcon(f), 18)}<span>${bidi(f)}</span></div>`).join("")}</div>
    <div class="badges">${badges.map(([I, t]) => `<span>${icon(I, 18)}${bidi(t)}</span>`).join("")}</div>
  </div>
  <div class="cfoot">
    <div class="price"><small>رسوم البرنامج</small><b class="tabular">${bidi(fees.official || p.price.replace("SAR", ""))} ريال</b></div>
    <div class="wa">${icon(L.MessageCircle, 20)}<span>للتسجيل عبر واتساب: <span class="ltr tabular">${CONTACT.phoneDisplay}</span></span></div>
  </div>
</div>

<section>
  ${sectionHead(next(), "عن البرنامج")}
  <p class="body-p">${bidi(clean(p.descriptionAr))}</p>
  <div class="issuer">${logo ? `<div class="il"><img src="${pub(logo)}"></div>` : `<div class="il" style="color:var(--navy-800)">${N_MARK(34)}</div>`}
    <div><b>${bidi(p.issuingBodyAr)}</b><span class="body-p">الجهة المانحة للشهادة</span></div></div>
</section>

<section>
  ${sectionHead(next(), "شكل الدراسة")}
  <div class="list">${studyFacts.map((f) => `<div>${icon(factIcon(f), 17)}<span>${bidi(f)}</span></div>`).join("")}</div>
</section>

${specs.length ? `<section>${sectionHead(next(), "التخصصات المتاحة")}<div class="specs">${specs.map((s) => `<span>${bidi(s)}</span>`).join("")}</div></section>` : ""}

${exam.length ? `<section>${sectionHead(next(), "الاختبار الرسمي")}<div class="list one">${exam.map((f) => `<div>${icon(L.ClipboardCheck, 17)}<span>${bidi(f)}</span></div>`).join("")}</div></section>` : ""}

${p.eligibilityAr ? `<section>${sectionHead(next(), "شروط القبول")}<div class="callout">${icon(L.UserRoundCheck, 22)}<p>${bidi(clean(p.eligibilityAr))}</p></div></section>` : ""}

<section>
  ${sectionHead(next(), "الرسوم والباقة")}
  <div class="prices">
    <div class="pc ${fees.group ? "" : "hl"}"><small>${fees.group ? "السعر الرسمي" : "رسوم البرنامج"}</small><b class="tabular">${bidi(fees.official || "")} ريال</b>${!fees.group && fees.payment ? `<div class="pay">${bidi(fees.payment)}</div>` : ""}</div>
    ${fees.group ? `<div class="pc hl"><small>سعر المجموعات والعروض</small><b class="tabular">${bidi(fees.group)} ريال</b>${fees.payment ? `<div class="pay">${bidi(fees.payment)}</div>` : ""}</div>` : ""}
  </div>
  ${fees.includes.length ? `<div class="sub-h">تشمل الباقة</div><div class="list">${fees.includes.map((f) => `<div>${icon(L.Check, 16, 2.2)}<span>${bidi(f)}</span></div>`).join("")}</div>` : ""}
  ${fees.excludes ? `<div class="excl">${icon(L.Info, 15)}<span>غير مشمول: ${bidi(fees.excludes)}</span></div>` : ""}
  ${fees.note ? `<div class="excl">${icon(L.Clock3, 15)}<span>${bidi(fees.note)}</span></div>` : ""}
</section>

${guarantees.length ? `<section>${sectionHead(next(), "ضماناتنا لك")}<div class="guar">${guarantees.map(([I, t, d]) => `<div>${icon(I, 22)}<p><b>${bidi(t)}</b>${bidi(d)}</p></div>`).join("")}</div></section>` : ""}

${p.transparencyDisclaimerAr ? `<div class="disc">${icon(L.Info, 16)}<p>${bidi(p.transparencyDisclaimerAr)}</p></div>` : ""}

<div class="contact">
  <h3>احجز مقعدك أو اطلب استشارة مجانية</h3>
  <p class="lead">فريق القبول يراجع أهليتك ويقترح المسار الأنسب لك قبل التسجيل.</p>
  <div class="cgrid">
    <div>${icon(L.MessageCircle, 18)}<span>واتساب: <span class="ltr tabular">${CONTACT.phoneDisplay}</span></span></div>
    <div>${icon(L.Mail, 18)}<span class="ltr">${CONTACT.email}</span></div>
    <div>${icon(L.Globe, 18)}<span class="ltr">${CONTACT.site}</span></div>
    <div>${icon(L.MapPin, 18)}<span>${CONTACT.address}</span></div>
  </div>
  <div class="sign">إدارة البرامج والشراكات: <b>أ. محمد نصار</b></div>
</div>
</body></html>`;
}

(async () => {
  const only = process.argv.slice(2);
  const programs = loadPrograms().filter((p) => !only.length || only.includes(p.dir));
  const outDir = path.join(ROOT, "public");
  await withBrowser(async (browser) => {
    for (const p of programs) {
      const { page, cleanup } = await openHtml(browser, brochureHtml(p));
      const out = path.join(outDir, p.pdfBrochure.replace(/^\//, ""));
      await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
      if (process.env.BROCHURE_HTML) fs.writeFileSync(out.replace(/\.pdf$/, ".html"), await page.content());
      await page.close();
      cleanup();
      console.log("pdf", path.relative(ROOT, out));
    }
  });
})().catch((e) => { console.error(e); process.exit(1); });
