"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { MessageSquare, Download, Check, Star, Clock, Shield, Users, Award, BookOpen, Globe, Wallet } from "lucide-react";
import { bidiSafe, type Locale } from "@/lib/i18n";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import SlashMotif from "@/components/Brand/SlashMotif";
import { usePrefs } from "@/lib/prefs";

const SUCCESS_STYLES = `
        .success-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.3s ease, visibility 0.3s ease;
          z-index: 9999;
        }

        .success-overlay.active {
          opacity: 1;
          visibility: visible;
        }

        .success-card {
          background: #ffffff;
          padding: 32px 28px;
          border-radius: 16px;
          text-align: center;
          max-width: 360px;
          width: 90%;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.18);
          transform: scale(0.85);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .success-overlay.active .success-card {
          transform: scale(1);
        }

        .success-card h3 {
          margin: 16px 0 8px;
          font-size: 20px;
          color: #111827;
        }

        .success-card p {
          margin: 0;
          font-size: 14px;
          color: #6b7280;
        }

        .checkmark-wrapper {
          width: 72px;
          height: 72px;
          margin: 0 auto;
        }

        .checkmark {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          display: block;
          stroke-width: 3.5;
          stroke: #22c55e;
          stroke-miterlimit: 10;
        }

        .checkmark-circle {
          stroke-dasharray: 166;
          stroke-dashoffset: 166;
          stroke: #22c55e;
        }

        .checkmark-check {
          stroke-dasharray: 48;
          stroke-dashoffset: 48;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke: #22c55e;
        }

        .success-overlay.active .checkmark-circle {
          animation: strokeCircle 0.55s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }

        .success-overlay.active .checkmark-check {
          animation: strokeCheck 0.35s cubic-bezier(0.65, 0, 0.45, 1) 0.45s forwards;
        }

        .success-overlay.active .checkmark {
          animation: pulseScale 0.35s ease-in-out 0.75s both;
        }

        @keyframes strokeCircle {
          100% {
            stroke-dashoffset: 0;
          }
        }

        @keyframes strokeCheck {
          100% {
            stroke-dashoffset: 0;
          }
        }

        @keyframes pulseScale {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.08);
          }
        }
      `;

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xjywndgv";

const arabicCountries = [
  "السعودية",
  "الإمارات",
  "مصر",
  "الأردن",
  "قطر",
  "الكويت",
  "البحرين",
  "عمان",
  "لبنان",
  "سوريا",
  "العراق",
  "اليمن",
  "موريتانيا",
  "تونس",
  "المغرب",
  "الجزائر",
  "ليبيا",
  "فلسطين",
];

const specialties = [
  "إدارة الموارد البشرية",
  "إدارة المشاريع",
  "الأمن الصناعي",
  "المحاسبة والمراجعة",
  "اللغة الإنجليزية",
  "اللغة العربية",
  "التدريب والتطوير",
  "القيادة والأداء",
  "الاستشارات الإدارية",
];

const QUALITY_GUARANTEE_AR = "ضمان الجودة والمتابعة: إعادة حضور البرنامج التدريبي بالكامل مجاناً + تمديد الوصول لبنك الأسئلة والمتابعة مع المحاضر مجاناً في حال عدم التوفيق من المحاولة الأولى (بشرط الالتزام بحضور 80% على الأقل من المحاضرات وحل الاختبارات التجريبية المطلوبة).";

const QUALITY_GUARANTEE_EN = "Quality Guarantee & Follow-up: Free full program retake + extended question bank access and instructor follow-up at no extra cost if not successful on first attempt (subject to minimum 80% attendance and completion of required mock exams).";

const HAFIZ_CLAUSE_AR = "أهلية دعم «هدف»: الشهادة مدرجة ضمن قائمة الشهادات المهنية الاحترافية المدعومة من صندوق تنمية الموارد البشرية (هدف) للمواطنين السعوديين، ويُسترد التعويض بعد اجتياز الاختبار الرسمي وفق الضوابط والسقف المالي المعتمد لدى الصندوق (تُصدر الفواتير المحلية المعتمدة للتدريب داخل المملكة عبر شركائنا المرخصين).";

const HAFIZ_CLAUSE_EN = "Hadaf (HRDF) Eligibility: This certification is listed among the professional certifications supported by the Human Resources Development Fund (HRDF) for Saudi nationals. Reimbursement is granted after passing the official exam per the fund's approved controls and financial ceiling (approved local invoices for in-Kingdom training are issued via our licensed partners).";

const FLEXIBLE_PAYMENT_AR = "سداد نقدي أو تقسيط ميسّر حتى 4 دفعات بدون رسوم إضافية (تُفعَّل آلية السداد أو بوابات التقسيط المتاحة عند تأكيد التسجيل مع فريق القبول).";

const FLEXIBLE_PAYMENT_EN = "Cash payment or convenient installment plans up to 4 installments with no additional fees (payment mechanism or available installment gateways activated upon registration confirmation with admissions team).";

const ASIS_LANGUAGE_NOTE_AR = "اللغة الإنجليزية بالكامل (100% English) شرحاً ومادةً واختباراً";
const ASIS_LANGUAGE_NOTE_EN = "English only (100% English) for instruction, materials, and examination";

interface ProgramData {
  slug: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  price: string;
  badge: string;
  category: string;
  categoryAr: string;
  issuingBody: string;
  issuingBodyAr: string;
  issuingBodyDetails: string;
  issuingBodyDetailsAr: string;
  studyFormat: string;
  studyFormatAr: string;
  specializations?: string[];
  specializationsAr?: string[];
  officialExam?: string;
  officialExamAr?: string;
  eligibility?: string;
  eligibilityAr?: string;
  fees: string;
  feesAr: string;
  includesHafiz: boolean;
  includesQualityGuarantee: boolean;
  includesFlexiblePayment: boolean;
  transparencyDisclaimer?: string;
  transparencyDisclaimerAr?: string;
  pdfBrochure: string;
  whatsappMessage: string;
  whatsappMessageAr: string;
  jsonLdCourse: object;
  jsonLdFaq: object;
}

interface Props {
  program: ProgramData;
  locale: Locale;
}

export function ProgramDetailClient({ program }: Props) {
  const { locale, theme, setLocale, setTheme } = usePrefs();
  const isArabic = locale === "ar";

  const [applicantType, setApplicantType] = useState<"" | "فرد" | "شركة">("");
  const [companyName, setCompanyName] = useState("");
  const [traineesCount, setTraineesCount] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const isCompany = applicantType === "شركة";

  const handleWhatsAppClick = () => {
    const text = isArabic ? program.whatsappMessageAr : program.whatsappMessage;
    window.open(`https://wa.me/201061286191?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handlePdfDownload = () => {
    window.open(program.pdfBrochure, "_blank");
  };

  const handleApplicantTypeChange = (value: string) => {
    const nextType = value === "فرد" || value === "شركة" ? value : "";
    setApplicantType(nextType);
    if (nextType !== "شركة") {
      setCompanyName("");
      setTraineesCount("");
    }
  };

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const form = e.currentTarget;
    const rawData = new FormData(form);

    const honey = String(rawData.get("_honey") || "").trim();
    if (honey) return;

    const fullNameAr = String(rawData.get("fullNameAr") || "").trim();
    const fullNameEn = String(rawData.get("fullNameEn") || "").trim();
    const phone = String(rawData.get("phone") || "").trim();
    const gender = String(rawData.get("gender") || "").trim();
    const email = String(rawData.get("email") || "").trim();
    const country = String(rawData.get("country") || "").trim();
    const specialty = String(rawData.get("specialty") || "").trim();
    const path = String(rawData.get("path") || "").trim();

    if (
      !applicantType ||
      !fullNameAr ||
      !fullNameEn ||
      !phone ||
      !gender ||
      !email ||
      !country ||
      !specialty ||
      !path
    ) {
      setErrorMsg(isArabic ? "من فضلك املأ جميع الحقول المطلوبة." : "Please fill in all required fields.");
      return;
    }

    if (isCompany && (!companyName.trim() || !traineesCount.trim())) {
      setErrorMsg(
        isArabic ? "من فضلك أدخل اسم الشركة وعدد المتدربين." : "Please enter the company name and number of trainees."
      );
      return;
    }

    const subject =
      String(rawData.get("_subject") || "").trim() ||
      `تسجيل جديد - ${program.titleAr} - ${program.titleAr}`;

    const bodyPayload: Record<string, string> = {
      course: String(rawData.get("course") || ""),
      certificate: String(rawData.get("certificate") || ""),
      plan: String(rawData.get("plan") || ""),
      applicantType,
      fullNameAr,
      fullNameEn,
      phone,
      gender,
      email,
      country,
      specialty,
      path,
      _replyto: email,
      _subject: subject,
    };

    if (isCompany) {
      bodyPayload.companyName = companyName.trim();
      bodyPayload.traineesCount = traineesCount.trim();
    }

    setIsSubmitting(true);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(bodyPayload),
      });

      let data: { ok?: boolean; error?: string; errors?: Array<{ message?: string }> } | null = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (res.ok) {
        form.reset();
        setApplicantType("");
        setCompanyName("");
        setTraineesCount("");
        setShowSuccess(true);
        setShowForm(false);
        window.setTimeout(() => setShowSuccess(false), 4000);
      } else {
        const apiError =
          data?.errors?.map((err) => err.message).filter(Boolean).join(" - ") || data?.error;
        setErrorMsg(
          apiError ||
            (isArabic
              ? "حصلت مشكلة أثناء الإرسال، حاول مرة أخرى."
              : "Something went wrong while sending. Please try again.")
        );
      }
    } catch {
      setErrorMsg(
        isArabic
          ? "تعذر الاتصال بالخادم، تأكد من اتصال الإنترنت."
          : "Could not connect to server. Please check your internet connection."
      );
    } finally {
      setIsSubmitting(false);
    }
  };


  const currentLocale = isArabic ? "ar" : "en";
  const t = {
    backToHome: isArabic ? "← العودة للصفحة الرئيسية" : "← Back to home",
    programDetails: isArabic ? "تفاصيل البرنامج" : "Program Details",
    category: isArabic ? "التصنيف" : "Category",
    issuingBody: isArabic ? "الجهة المانحة" : "Awarding Body",
    studyFormat: isArabic ? "شكل الدراسة" : "Study Format",
    specializations: isArabic ? "التخصصات" : "Specializations",
    officialExam: isArabic ? "الاختبار الرسمي" : "Official Exam",
    eligibility: isArabic ? "شروط القبول" : "Eligibility",
    fees: isArabic ? "الرسوم" : "Fees",
    whatYouGet: isArabic ? "ما ستحصل عليه" : "What You Get",
    qualityGuarantee: isArabic ? "ضمان الجودة" : "Quality Guarantee",
    hafizSupport: isArabic ? "دعم هدف" : "HRDF Support",
    flexiblePayment: isArabic ? "سداد مرن" : "Flexible Payment",
    transparencyNotice: isArabic ? "تنبيه هام" : "Important Notice",
    bookViaWhatsApp: isArabic ? "احجز مقعدك عبر واتساب" : "Book Your Seat via WhatsApp",
    downloadBrochure: isArabic ? "تحميل البروشور التفصيلي PDF" : "Download Detailed Brochure PDF",
    registerNow: isArabic ? "سجل الآن" : "Register Now",
    priceFrom: isArabic ? "ابتداءً من" : "Starting from",
  };

  const priceLabel = isArabic ? program.price.replace("SAR", "ريال") : program.price;
  const openForm = () => {
    setShowForm(true);
    window.setTimeout(() => {
      document.getElementById("enrollmentForm")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return (
    <>
      <Header locale={locale} setLocale={setLocale} theme={theme} setTheme={setTheme} />
      <main id="main" className="bg-[var(--color-background)] pb-28 text-[var(--color-text-primary)] lg:pb-0">
      <style>{SUCCESS_STYLES}</style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(program.jsonLdCourse) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(program.jsonLdFaq) }}
      />

      {/* Program hero */}
      <section className="relative isolate overflow-hidden bg-[var(--navy-900)] pb-14 pt-[calc(var(--header-h)+2.5rem)] text-white sm:pb-20">
        <div aria-hidden className="absolute -top-[10%] end-[-10%] -z-10 h-[130%] w-[46%] opacity-70 lg:end-[8%] lg:w-[24%]">
          <SlashMotif strength="strong" className="h-full w-full" />
        </div>
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <nav aria-label={isArabic ? "مسار التنقل" : "Breadcrumb"} className="text-sm text-white/65">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-[var(--gold-300)]">{isArabic ? "الرئيسية" : "Home"}</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/#courses" className="hover:text-[var(--gold-300)]">{isArabic ? "البرامج" : "Programs"}</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white/90">{bidiSafe(program.badge)}</li>
            </ol>
          </nav>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[var(--gold-400)]/40 bg-[var(--gold-400)]/10 px-3 py-1 text-xs font-bold text-[var(--gold-300)]">
              {isArabic ? program.categoryAr : program.category}
            </span>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-[2.1rem] font-black leading-[1.2] sm:text-5xl lg:text-[3.4rem]">
            {bidiSafe(isArabic ? program.titleAr : program.title)}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/80 sm:text-lg">
            {bidiSafe(isArabic ? program.descriptionAr : program.description)}
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {[
              { icon: Globe, label: isArabic ? "أونلاين لايف" : "Live online" },
              program.includesQualityGuarantee && { icon: Shield, label: t.qualityGuarantee },
              program.includesHafiz && { icon: Award, label: isArabic ? "أهلية دعم «هدف»" : "HRDF (Hadaf) eligible" },
              program.includesFlexiblePayment && { icon: Clock, label: isArabic ? "تقسيط حتى 4 دفعات" : "Up to 4 installments" },
            ]
              .filter(Boolean)
              .map((chip) => {
                const c = chip as { icon: typeof Globe; label: string };
                return (
                  <li key={c.label} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/90">
                    <c.icon className="h-4 w-4 text-[var(--gold-400)]" />
                    {c.label}
                  </li>
                );
              })}
          </ul>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12 lg:py-16">
        <div className="min-w-0 space-y-5">
          <DetailBlock icon={Award} title={t.issuingBody}>
            <p className="font-bold text-[var(--color-text-primary)]">{isArabic ? program.issuingBodyAr : program.issuingBody}</p>
            <p className="mt-2">{bidiSafe(isArabic ? program.issuingBodyDetailsAr : program.issuingBodyDetails)}</p>
          </DetailBlock>

          <DetailBlock icon={BookOpen} title={t.studyFormat}>
            <FactList text={isArabic ? program.studyFormatAr : program.studyFormat} />
            {program.specializations && program.specializations.length > 0 && (
              <div className="mt-5">
                <h3 className="font-bold text-[var(--color-text-primary)]">{t.specializations}</h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {program.specializations.map((spec, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-text)]" />
                      <span>{isArabic ? program.specializationsAr?.[i] || spec : spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </DetailBlock>

          {program.officialExam && (
            <DetailBlock icon={Shield} title={t.officialExam}>
              <FactList text={(isArabic ? program.officialExamAr : program.officialExam) ?? ""} />
            </DetailBlock>
          )}

          {program.eligibility && (
            <DetailBlock icon={Users} title={t.eligibility}>
              <p>{bidiSafe((isArabic ? program.eligibilityAr : program.eligibility) ?? "")}</p>
            </DetailBlock>
          )}

          <DetailBlock icon={Wallet} title={t.fees}>
            <FactList text={isArabic ? program.feesAr : program.fees} />
          </DetailBlock>

          <DetailBlock icon={Star} title={t.whatYouGet} tone="navy">
            <ul className="space-y-4">
              {program.includesQualityGuarantee && (
                <li className="flex items-start gap-3">
                  <Shield className="mt-1 h-5 w-5 shrink-0 text-[var(--gold-400)]" />
                  <span>{isArabic ? QUALITY_GUARANTEE_AR : QUALITY_GUARANTEE_EN}</span>
                </li>
              )}
              {program.includesHafiz && (
                <li className="flex items-start gap-3">
                  <Award className="mt-1 h-5 w-5 shrink-0 text-[var(--gold-400)]" />
                  <span>{isArabic ? HAFIZ_CLAUSE_AR : HAFIZ_CLAUSE_EN}</span>
                </li>
              )}
              {program.includesFlexiblePayment && (
                <li className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[var(--gold-400)]" />
                  <span>{isArabic ? FLEXIBLE_PAYMENT_AR : FLEXIBLE_PAYMENT_EN}</span>
                </li>
              )}
            </ul>
          </DetailBlock>

          {program.transparencyDisclaimer && (
            <div className="rounded-[22px] border border-amber-300/60 bg-amber-50 p-5 dark:border-amber-400/30 dark:bg-amber-950/30">
              <div className="flex items-start gap-3">
                <Shield className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300" />
                <div>
                  <h3 className="font-bold text-amber-900 dark:text-amber-100">{t.transparencyNotice}</h3>
                  <p className="mt-1 text-sm leading-7 text-amber-900/90 dark:text-amber-100/90">
                    {isArabic ? program.transparencyDisclaimerAr : program.transparencyDisclaimer}
                  </p>
                </div>
              </div>
            </div>
          )}

        {showForm && (
          <div className="mt-6 rounded-3xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-5 shadow-lg" id="enrollmentForm">
            <h2 className="mb-5 text-2xl font-bold text-[var(--color-text-primary)]">
              {isArabic ? "تسجيل الآن" : "Register now"}
            </h2>

            <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
              <input type="hidden" name="course" value={program.titleAr} />
              <input type="hidden" name="certificate" value={program.titleAr} />
              <input type="hidden" name="plan" value={isArabic ? "فرد / لايف أونلاين" : "Individual / Live Online"} />
              <input
                type="hidden"
                name="_subject"
                value={`تسجيل جديد - ${program.titleAr} - ${program.titleAr}`}
              />
              <input
                type="text"
                name="_honey"
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "نوع المتقدم" : "Applicant type"}
                </label>
                <select
                  name="applicantType"
                  value={applicantType}
                  onChange={(e) => handleApplicantTypeChange(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                >
                  <option value="">
                    {isArabic ? "اختر (فرد أو شركة)" : "Select (Individual or Company)"}
                  </option>
                  <option value="فرد">{isArabic ? "فرد" : "Individual"}</option>
                  <option value="شركة">{isArabic ? "شركة" : "Company"}</option>
                </select>
              </div>

              {isCompany && (
                <div className="grid gap-4 rounded-2xl border border-[var(--color-primary)]/20 bg-[var(--color-background)]/70 p-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                      {isArabic ? "اسم الشركة" : "Company name"}
                    </label>
                    <input
                      name="companyName"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      required={isCompany}
                      className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                      placeholder={isArabic ? "اكتب اسم الشركة" : "Enter company name"}
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                      {isArabic ? "عدد المتدربين" : "Number of trainees"}
                    </label>
                    <input
                      name="traineesCount"
                      type="number"
                      min={1}
                      value={traineesCount}
                      onChange={(e) => setTraineesCount(e.target.value)}
                      required={isCompany}
                      className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                      placeholder={isArabic ? "مثال: 10" : "e.g. 10"}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "الاسم بالعربية" : "Name in Arabic"}
                </label>
                <input
                  name="fullNameAr"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                  placeholder={isArabic ? "مثل: محمد علي" : "e.g. Mohammed Ali"}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "الاسم بالإنجليزية" : "Name in English"}
                </label>
                <input
                  name="fullNameEn"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                  placeholder={isArabic ? "مثل: Mohammed Ali" : "e.g. Mohammed Ali"}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "رقم الهاتف (واتساب)" : "Phone number (WhatsApp)"}
                </label>
                <input
                  name="phone"
                  type="tel"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                  placeholder="+966 5xxxxxxxx"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "النوع" : "Gender"}
                </label>
                <select
                  name="gender"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                >
                  <option value="">{isArabic ? "اختر النوع" : "Select gender"}</option>
                  <option value="ذكر">{isArabic ? "ذكر" : "Male"}</option>
                  <option value="أنثى">{isArabic ? "أنثى" : "Female"}</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "البريد الإلكتروني" : "Email"}
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                  placeholder="name@example.com"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "الدولة" : "Country"}
                </label>
                <select
                  name="country"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                >
                  <option value="">{isArabic ? "اختر الدولة" : "Select country"}</option>
                  {arabicCountries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "التخصص" : "Specialty"}
                </label>
                <select
                  name="specialty"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                >
                  <option value="">{isArabic ? "اختر التخصص" : "Select specialty"}</option>
                  {specialties.map((specialty) => (
                    <option key={specialty} value={specialty}>
                      {specialty}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "المسار التدريبي" : "Training path"}
                </label>
                <select
                  name="path"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                >
                  <option value="">{isArabic ? "اختر المسار" : "Select path"}</option>
                  <option value="الماجستير المهني">
                    {isArabic ? "الماجستير المهني" : "Professional master"}
                  </option>
                  <option value="الدكتوراه المهنية">
                    {isArabic ? "الدكتوراه المهنية" : "Professional doctorate"}
                  </option>
                  <option value="تأهيل لشهادات احترافية">
                    {isArabic ? "تأهيل لشهادات احترافية" : "Certification preparation"}
                  </option>
                  <option value="دورات">
                    {isArabic ? "دورات" : "Courses"}
                  </option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-[var(--color-primary)] px-4 py-3 font-bold text-[var(--color-on-primary)] shadow-lg shadow-[var(--color-primary)]/30 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting
                  ? isArabic
                    ? "جاري الإرسال..."
                    : "Submitting..."
                  : isArabic
                  ? "إرسال التسجيل"
                  : "Submit registration"}
              </button>

              {errorMsg && (
                <div
                  style={{
                    color: "#991b1b",
                    background: "#fee2e2",
                    padding: "10px 14px",
                    borderRadius: "8px",
                    marginTop: "10px",
                    fontSize: "14px",
                  }}
                  role="alert"
                >
                  {errorMsg}
                </div>
              )}
            </form>
          </div>
        )}

        <div
          id="successModal"
          className={`success-overlay ${showSuccess ? "active" : ""}`}
          aria-live="polite"
        >
          <div className="success-card" dir={isArabic ? "rtl" : "ltr"}>
            <div className="checkmark-wrapper">
              <svg className="checkmark" viewBox="0 0 52 52">
                <circle className="checkmark-circle" cx="26" cy="26" r="24" fill="none" />
                <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
              </svg>
            </div>
            <h3>{isArabic ? "تم الإرسال بنجاح!" : "Sent Successfully!"}</h3>
            <p>
              {isArabic
                ? "شكراً لك، سيتواصل معك فريق القبول قريباً."
                : "Thank you — our admissions team will contact you shortly."}
            </p>
          </div>
        </div>
        </div>

        <aside className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
          <div className="overflow-hidden rounded-[26px] border border-[var(--color-line)] bg-[var(--color-background)] shadow-[var(--shadow-lift)]">
            <div className="bg-[var(--navy-800)] px-6 py-5 text-white dark:bg-[var(--color-surface-2)]">
              <p className="text-sm text-white/70">{isArabic ? "رسوم البرنامج" : "Program fee"}</p>
              <p className="tabular mt-1 font-display text-4xl font-black">{priceLabel}</p>
              <p className="mt-2 text-xs leading-6 text-white/65">
                {isArabic ? "غير شاملة رسوم الاختبار الرسمي والعضوية لدى الجهة المانحة." : "Excludes official exam and membership fees."}
              </p>
            </div>
            <div className="grid gap-3 p-5">
              <button
                type="button"
                onClick={handleWhatsAppClick}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--gold-400)] font-bold text-[var(--navy-950)] transition-colors duration-300 hover:bg-[var(--gold-300)]"
              >
                <MessageSquare className="h-5 w-5" />
                {t.bookViaWhatsApp}
              </button>
              <button
                type="button"
                onClick={openForm}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--navy-800)] font-bold text-white transition-colors duration-300 hover:bg-[var(--navy-700)] dark:bg-transparent dark:ring-1 dark:ring-[var(--color-line)]"
              >
                {t.registerNow}
              </button>
              <a
                href={program.pdfBrochure}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[var(--color-line)] font-bold text-[var(--color-text-primary)] transition-colors duration-300 hover:border-[var(--gold-400)]"
              >
                <Download className="h-5 w-5" />
                {isArabic ? "البروشور التفصيلي PDF" : "Detailed brochure PDF"}
              </a>
              <p className="text-center text-xs leading-6 text-[var(--color-text-secondary)]">
                {isArabic ? "زر واتساب يفتح محادثة برسالة جاهزة باسم البرنامج." : "WhatsApp opens a chat with the program name prefilled."}
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile booking bar */}
      <div data-booking-bar className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-line)] bg-[var(--color-background)]/92 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs text-[var(--color-text-secondary)]">{bidiSafe(isArabic ? program.titleAr : program.title)}</p>
            <p className="tabular font-display text-lg font-black leading-tight">{priceLabel}</p>
          </div>
          <button
            type="button"
            onClick={handleWhatsAppClick}
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[var(--gold-400)] px-5 font-bold text-[var(--navy-950)]"
          >
            <MessageSquare className="h-5 w-5" />
            {isArabic ? "احجز مقعدك" : "Book a seat"}
          </button>
        </div>
      </div>
      </main>
      <Footer locale={locale} theme={theme} />
    </>
  );
}

function DetailBlock({
  icon: Icon,
  title,
  children,
  tone = "default",
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  tone?: "default" | "navy";
}) {
  const navy = tone === "navy";
  return (
    <section
      className={`rounded-[22px] border p-6 sm:p-7 ${
        navy
          ? "border-transparent bg-[var(--navy-900)] text-white/85"
          : "border-[var(--color-line)] bg-[var(--color-background)] text-[var(--color-text-secondary)]"
      }`}
    >
      <h2 className={`flex items-center gap-3 font-display text-xl font-bold sm:text-2xl ${navy ? "text-white" : "text-[var(--color-text-primary)]"}`}>
        <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${navy ? "bg-[var(--gold-400)]/15 text-[var(--gold-300)]" : "bg-[var(--gold-100)] text-[var(--gold-600)] dark:bg-[var(--gold-400)]/15 dark:text-[var(--gold-300)]"}`}>
          <Icon className="h-5 w-5" />
        </span>
        {title}
      </h2>
      <div className="mt-4 leading-8">{children}</div>
    </section>
  );
}

/** Splits the "a | b | c" fact strings used in program data into a readable list. */
function FactList({ text }: { text: string }) {
  const parts = text
    .split(/\s*\|\s*|\s+—\s+/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length <= 1) return <p>{bidiSafe(text)}</p>;
  return (
    <ul className="grid gap-2.5">
      {parts.map((p, i) => (
        <li key={i} className="flex items-start gap-3">
          <Check className="mt-1.5 h-4 w-4 shrink-0 text-[var(--color-accent-text)]" />
          <span>{bidiSafe(p)}</span>
        </li>
      ))}
    </ul>
  );
}
