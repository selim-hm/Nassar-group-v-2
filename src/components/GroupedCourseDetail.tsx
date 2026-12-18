"use client";

import { useEffect, useMemo, useState } from "react";
import { usePrefs } from "@/lib/prefs";
import SiteFrame from "@/components/SiteFrame";
import Link from "next/link";
import { Download, MessageSquare, Check, Shield, Users, Clock, Globe, Award, BookOpen } from "lucide-react";
import { bidiSafe, type Locale } from "@/lib/i18n";


interface GroupedCourseDetailProps {
  course: {
    slug: string;
    title: string;
    titleAr: string;
    description: string;
    descriptionAr: string;
    price: string;
    badge: string;
    certifications: Array<{
      id: string;
      title: string;
      titleAr: string;
      description: string;
      descriptionAr: string;
      badge: string;
      awardingBody: string;
      awardingBodyAr: string;
      logo?: string;
      plans: Array<{
        id: string;
        label: string;
        labelAr: string;
        price: string;
        priceNote: string;
        priceNoteAr: string;
        description: string;
        descriptionAr: string;
        path: string;
        pathAr: string;
        features: string[];
        featuresAr: string[];
      }>;
    }>;
  };
  locale: Locale;
}

const QUALITY_GUARANTEE_AR = "ضمان الجودة والمتابعة: إعادة حضور البرنامج التدريبي بالكامل مجاناً + تمديد الوصول لبنك الأسئلة والمتابعة مع المحاضر مجاناً في حال عدم التوفيق من المحاولة الأولى (بشرط الالتزام بحضور 80% على الأقل من المحاضرات وحل الاختبارات التجريبية المطلوبة).";
const QUALITY_GUARANTEE_EN = "Quality Guarantee & Follow-up: Free full program retake + extended question bank access and instructor follow-up at no extra cost if not successful on first attempt (subject to minimum 80% attendance and completion of required mock exams).";

const HAFIZ_CLAUSE_AR = "أهلية دعم «هدف»: الشهادة مدرجة ضمن قائمة الشهادات المهنية الاحترافية المدعومة من صندوق تنمية الموارد البشرية (هدف) للمواطنين السعوديين، ويُسترد التعويض بعد اجتياز الاختبار الرسمي وفق الضوابط والسقف المالي المعتمد لدى الصندوق (تُصدر الفواتير المحلية المعتمدة للتدريب داخل المملكة عبر شركائنا المرخصين).";
const HAFIZ_CLAUSE_EN = "Hadaf (HRDF) Eligibility: This certification is listed among the professional certifications supported by the Human Resources Development Fund (HRDF) for Saudi nationals. Reimbursement is granted after passing the official exam per the fund's approved controls and financial ceiling (approved local invoices for in-Kingdom training are issued via our licensed partners).";

const FLEXIBLE_PAYMENT_AR = "سداد نقدي أو تقسيط ميسّر حتى 4 دفعات بدون رسوم إضافية (تُفعَّل آلية السداد أو بوابات التقسيط المتاحة عند تأكيد التسجيل مع فريق القبول).";
const FLEXIBLE_PAYMENT_EN = "Cash payment or convenient installment plans up to 4 installments with no additional fees (payment mechanism or available installment gateways activated upon registration confirmation with admissions team).";

const ASIS_LANGUAGE_NOTE_AR = "اللغة الإنجليزية بالكامل (100% English) شرحاً ومادةً واختباراً";
const ASIS_LANGUAGE_NOTE_EN = "English only (100% English) for instruction, materials, and examination";

const EDINBURGH_DISCLAIMER_AR = "برنامج مهني وتنفيذي يهدف إلى التطوير القيادي والعملي التطبيقي، ولا يمنح درجة أكاديمية جامعية خاضعة للمعادلة الأكاديمية لدى وزارات التعليم العالي. (غير مشمول بدعم هدف).";
const EDINBURGH_DISCLAIMER_EN = "Professional executive program aimed at leadership and practical applied development; does not grant an academic university degree subject to equivalency by higher education ministries. (Not eligible for HRDF support).";

const CIPD_DISCLAIMER_AR = "تُنفَّذ برامج CIPD وتُسجَّل العضوية وتُقيَّم الأبحاث بالتعاون مع مراكز دراسة معتمدة رسمياً من CIPD-UK، وتتولى مجموعة نصار الإشراف والتوجيه الأكاديمي الكامل للمرشح. يستغرق إصدار الشهادة الرسمية من CIPD-UK من 6 إلى 8 أسابيع بعد اعتماد آخر بحث.";
const CIPD_DISCLAIMER_EN = "CIPD programs are delivered, membership registered, and assignments assessed in collaboration with officially CIPD-UK approved study centers. Nassar Advisory Group provides full academic supervision and guidance for candidates. Official certificate issuance from CIPD-UK takes 6-8 weeks after final assignment approval.";

function GroupedCourseDetail({ course, locale }: GroupedCourseDetailProps) {
  const { theme, setTheme } = usePrefs();
  const isArabic = locale === "ar";

  const certifications = course.certifications ?? [];
  const [selectedId, setSelectedId] = useState(certifications[0]?.id ?? "");

  const selectedCertification = certifications.find((item) => item.id === selectedId) ?? certifications[0];
  const selectedPlan = selectedCertification?.plans?.[0];

  const handleSelectCertification = (cert: typeof certifications[number]) => {
    setSelectedId(cert.id);
    window.setTimeout(() => {
      document.getElementById("certificate-detail")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const handleWhatsAppClick = (programTitle: string) => {
    const text = isArabic
      ? `أريد حجز مقعد في ${programTitle}`
      : `I want to book a seat in ${programTitle}`;
    window.open(`https://wa.me/201061286191?text=${encodeURIComponent(text)}`, "_blank");
  };

  const currentLogo = theme === "dark" ? "/logo/header-logo-dark.png" : "/logo/header-logo.png";

  const t = {
    backToHome: isArabic ? "← العودة للصفحة الرئيسية" : "← Back to home",
    price: isArabic ? "الرسوم" : "Price",
    summary: isArabic ? "ملخص البرنامج" : "Program Summary",
    track: isArabic ? "المسار" : "Track",
    inclusions: isArabic ? "ما يشمله البرنامج" : "What's Included",
    importantNotes: isArabic ? "ملاحظات هامة" : "Important Notes",
    learnMore: isArabic ? "اعرف أكثر" : "Learn More",
    applyNow: isArabic ? "قدّم الآن" : "Apply Now",
    applyNowDetail: isArabic ? "قدم الآن" : "Apply Now",
  };

  return (
    <SiteFrame>
    <main className="px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-6 md:p-10 shadow-xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-[var(--color-primary)]/20 px-4 py-2 text-sm font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)] transition-colors"
          >
            {t.backToHome}
          </Link>
        </div>

        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
            {course.badge}
          </p>
          <h1 className="text-3xl font-black md:text-5xl">
            {bidiSafe(isArabic ? course.titleAr : course.title)}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--color-text-secondary)]">
            {isArabic ? course.descriptionAr : course.description}
          </p>
        </div>

        <div className="space-y-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => {
              const isSelected = cert.id === selectedCertification.id;
              const plan = cert.plans?.[0];

              return (
                <div
                  key={cert.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectCertification(cert)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      handleSelectCertification(cert);
                    }
                  }}
                  className={`cursor-pointer rounded-3xl border p-5 text-right transition-all duration-200 ${
                    isSelected
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5 shadow-lg shadow-[var(--color-primary)]/10"
                      : "border-[var(--color-primary)]/15 bg-[var(--color-background)] hover:border-[var(--color-primary)]/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-primary)]/15 bg-[var(--color-background)] shadow-sm">
                        <img
                          src={cert.logo ?? currentLogo}
                          alt={isArabic ? `${cert.titleAr} logo` : `${cert.title} logo`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="rounded-xl bg-[var(--color-primary)]/10 px-3 py-2 text-sm font-black text-[var(--color-primary)]">
                        {cert.badge}
                      </div>
                    </div>
                    <div className="rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--color-primary)]">
                      {isArabic ? cert.awardingBodyAr : cert.awardingBody}
                    </div>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-2xl font-black text-[var(--color-text-primary)]">
                      {bidiSafe(isArabic ? cert.titleAr : cert.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[var(--color-text-secondary)]">
                      {isArabic ? cert.descriptionAr : cert.description}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-[var(--color-primary)]/10 pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-[var(--color-text-secondary)]">
                        {plan?.price ?? "-"}
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={`/brochures/${course.slug}-${cert.id}.pdf`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-full bg-[var(--color-primary)]/10 p-2 text-[var(--color-primary)] transition hover:bg-[var(--color-primary)]/20"
                          title={isArabic ? "معاينة البروشور" : "Preview Brochure"}
                        >
                          <Download className="h-5 w-5" />
                        </a>
                        <Link
                          href={`/courses/more/${course.slug}/${cert.id}`}
                          onClick={(event) => event.stopPropagation()}
                          className="inline-flex rounded-full bg-[var(--color-primary)] px-3 py-2 text-sm font-bold text-[var(--color-on-primary)] transition hover:opacity-90"
                        >
                          {t.learnMore}
                        </Link>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleWhatsAppClick(isArabic ? cert.titleAr : cert.title);
                      }}
                      className="w-full rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-sm font-bold text-[var(--color-text-primary)] transition hover:border-[var(--color-primary)]/40"
                    >
                      {t.applyNow}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {selectedCertification && (
            <div
              id="certificate-detail"
              className="rounded-[30px] border border-[var(--color-primary)]/15 bg-[var(--color-background)] p-6 shadow-[0_18px_42px_rgba(31,60,85,0.08)]"
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-primary)]/15 bg-[var(--color-surface)]">
                    <img
                      src={selectedCertification.logo ?? currentLogo}
                      alt={isArabic ? `${selectedCertification.titleAr} logo` : `${selectedCertification.title} logo`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-[var(--color-text-primary)]">
                      {isArabic ? selectedCertification.awardingBodyAr : selectedCertification.awardingBody}
                    </h3>
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--color-primary)]/15 bg-[var(--color-surface)] px-4 py-3 text-center shadow-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--color-text-secondary)]">
                    {t.price}
                  </p>
                  <p className="mt-1 text-xl font-black text-[var(--color-primary)]">
                    {selectedPlan?.price ?? "-"}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
                  <div className="rounded-2xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-text-secondary)]">
                      {t.summary}
                    </p>
                    <h4 className="mt-3 text-2xl font-black text-[var(--color-text-primary)]">
                      {bidiSafe(isArabic ? selectedCertification.titleAr : selectedCertification.title)}
                    </h4>
                    <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                      {isArabic ? selectedCertification.descriptionAr : selectedCertification.description}
                    </p>
                    <p className="mt-3 text-xs text-[var(--color-text-secondary)]">
                      {isArabic ? selectedPlan?.priceNoteAr : selectedPlan?.priceNote}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[var(--color-primary)]/10 bg-[var(--color-primary)]/5 p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-text-secondary)]">
                      {t.track}
                    </p>
                    <div className="mt-4 rounded-2xl bg-[var(--color-background)] p-4 shadow-sm">
                      <p className="text-base font-black text-[var(--color-text-primary)]">
                        {isArabic ? selectedPlan?.pathAr : selectedPlan?.path}
                      </p>
                      <p className="mt-3 text-xs text-[var(--color-text-secondary)]">
                        {isArabic ? selectedPlan?.priceNoteAr : selectedPlan?.priceNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-text-secondary)]">
                  {t.inclusions}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[var(--color-text-secondary)]">
                  {(isArabic ? selectedPlan?.featuresAr ?? [] : selectedPlan?.features ?? []).map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="inline-block h-2 w-2 rounded-full bg-[var(--color-primary)]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-text-secondary)]">
                  {t.importantNotes}
                </p>
                <ul className="mt-4 space-y-3 text-sm">
                  {selectedCertification.id.includes("aptd") || selectedCertification.id.includes("cptd") || selectedCertification.id.includes("pmp") || selectedCertification.id.includes("capm") || selectedCertification.id.includes("shrm") || selectedCertification.id.includes("psp") || selectedCertification.id.includes("cpp") || selectedCertification.id.includes("cipd") ? (
                    <>
                      <li className="flex items-start gap-3">
                        <Shield className="h-5 w-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                        <span className="text-[var(--color-text-secondary)]">
                          {isArabic ? QUALITY_GUARANTEE_AR : QUALITY_GUARANTEE_EN}
                        </span>
                      </li>
                      {(selectedCertification.id.includes("aptd") || selectedCertification.id.includes("cptd") || selectedCertification.id.includes("pmp") || selectedCertification.id.includes("capm") || selectedCertification.id.includes("shrm") || selectedCertification.id.includes("cipd")) && (
                        <li className="flex items-start gap-3">
                          <Users className="h-5 w-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                          <span className="text-[var(--color-text-secondary)]">
                            {isArabic ? HAFIZ_CLAUSE_AR : HAFIZ_CLAUSE_EN}
                          </span>
                        </li>
                      )}
                      <li className="flex items-start gap-3">
                        <Clock className="h-5 w-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                        <span className="text-[var(--color-text-secondary)]">
                          {isArabic ? FLEXIBLE_PAYMENT_AR : FLEXIBLE_PAYMENT_EN}
                        </span>
                      </li>
                      {(selectedCertification.id.includes("psp") || selectedCertification.id.includes("cpp")) && (
                        <li className="flex items-start gap-3 border-t border-[var(--color-primary)]/10 pt-3">
                          <Globe className="h-5 w-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                          <span className="text-[var(--color-text-secondary)] font-medium">
                            {isArabic ? ASIS_LANGUAGE_NOTE_AR : ASIS_LANGUAGE_NOTE_EN}
                          </span>
                        </li>
                      )}
                      {(selectedCertification.id.includes("mba") || selectedCertification.id.includes("dba")) && (
                        <li className="flex items-start gap-3 border-t border-[var(--color-primary)]/10 pt-3">
                          <Award className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span className="text-amber-700 dark:text-amber-300 font-medium">
                            {isArabic ? EDINBURGH_DISCLAIMER_AR : EDINBURGH_DISCLAIMER_EN}
                          </span>
                        </li>
                      )}
                      {selectedCertification.id.includes("cipd") && (
                        <li className="flex items-start gap-3 border-t border-[var(--color-primary)]/10 pt-3">
                          <BookOpen className="h-5 w-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                          <span className="text-[var(--color-text-secondary)]">
                            {isArabic ? CIPD_DISCLAIMER_AR : CIPD_DISCLAIMER_EN}
                          </span>
                        </li>
                      )}
                    </>
                  ) : (
                    <li className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                      <span className="text-[var(--color-text-secondary)]">
                        {isArabic ? FLEXIBLE_PAYMENT_AR : FLEXIBLE_PAYMENT_EN}
                      </span>
                    </li>
                  )}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm text-[var(--color-text-secondary)]">
                  {bidiSafe(isArabic ? course.titleAr : course.title)} •{" "}
                  {bidiSafe(isArabic ? selectedCertification.titleAr : selectedCertification.title)}
                </div>
                <button
                  type="button"
                  onClick={() => handleWhatsAppClick(isArabic ? selectedCertification.titleAr : selectedCertification.title)}
                  className="rounded-xl bg-[var(--color-primary)] px-5 py-3 text-sm font-bold text-[var(--color-on-primary)] shadow-lg shadow-[var(--color-primary)]/25 transition hover:opacity-90"
                >
                  {t.applyNowDetail}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
    </SiteFrame>
  );
}

export default GroupedCourseDetail;