"use client";

import { useEffect, useMemo, useState } from "react";
import { bidiSafe } from "@/lib/i18n";
import { usePrefs } from "@/lib/prefs";
import SiteFrame from "@/components/SiteFrame";
import Link from "next/link";
import { coursesData } from "@/content/coursesData";
import { headerLogoDarkUrl, headerLogoUrl } from "@/content/siteConfig";
import { Download } from "lucide-react";

type Locale = "en" | "ar";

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

function CourseSelectionFlow({
  course,
  locale,
}: {
  course: (typeof coursesData)[number];
  locale: Locale;
}) {
  const certifications = course.certifications ?? [];
  const [selectedId, setSelectedId] = useState(certifications[0]?.id ?? "");
  const [showForm, setShowForm] = useState(false);

  const [applicantType, setApplicantType] = useState<"" | "فرد" | "شركة">("");
  const [companyName, setCompanyName] = useState("");
  const [traineesCount, setTraineesCount] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isArabic = locale === "ar";
  const isCompany = applicantType === "شركة";

  const selectedCertification =
    certifications.find((item) => item.id === selectedId) ?? certifications[0];

  const selectedPlan = useMemo(() => {
    return selectedCertification?.plans?.[0];
  }, [selectedCertification]);

  const handleApplicantTypeChange = (value: string) => {
    const nextType = value === "فرد" || value === "شركة" ? value : "";
    setApplicantType(nextType);
    if (nextType !== "شركة") {
      setCompanyName("");
      setTraineesCount("");
    }
  };

  const handleSelectCertification = (cert: (typeof certifications)[number]) => {
    setSelectedId(cert.id);
    setShowForm(false);
    setErrorMsg(null);

    window.setTimeout(() => {
      document
        .getElementById("certificate-detail")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const handleEnrollNow = (cert: (typeof certifications)[number]) => {
    setSelectedId(cert.id);
    setShowForm(true);
    setErrorMsg(null);

    window.setTimeout(() => {
      document
        .getElementById("enrollmentForm")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const form = e.currentTarget;
    const rawData = new FormData(form);

    const honey = String(rawData.get("_honey") || "").trim();
    if (honey) {
      return;
    }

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
      setErrorMsg(
        isArabic
          ? "من فضلك املأ جميع الحقول المطلوبة."
          : "Please fill in all required fields."
      );
      return;
    }

    if (isCompany && (!companyName.trim() || !traineesCount.trim())) {
      setErrorMsg(
        isArabic
          ? "من فضلك أدخل اسم الشركة وعدد المتدربين."
          : "Please enter the company name and number of trainees."
      );
      return;
    }

    const subject =
      String(rawData.get("_subject") || "").trim() ||
      `تسجيل جديد - ${course.titleAr} - ${selectedCertification?.title ?? ""}`;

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

      let data: { ok?: boolean; error?: string; errors?: Array<{ message?: string }> } | null =
        null;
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

        window.setTimeout(() => {
          window.location.href = "/";
        }, 2500);
      } else {
        const apiError =
          data?.errors?.map((err) => err.message).filter(Boolean).join(" - ") ||
          data?.error;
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

  const currentLogo = headerLogoUrl;

  if (!selectedCertification) return null;

  return (
    <div className="space-y-8">
      <style>{`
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
      `}</style>

      <div className="grid gap-5 md:grid-cols-2">
        {certifications.map((cert) => {
          const isSelected = cert.id === selectedCertification.id;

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
                      alt={
                        isArabic ? `${cert.titleAr} logo` : `${cert.title} logo`
                      }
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
                    {cert.plans?.[0]?.price ?? "-"}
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
                      onClick={(event) => {
                        event.stopPropagation();
                      }}
                      className="inline-flex rounded-full bg-[var(--color-primary)] px-3 py-2 text-sm font-bold text-[var(--color-on-primary)] transition hover:opacity-90"
                    >
                      {isArabic ? "اعرف أكثر" : "Learn more"}
                    </Link>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    handleEnrollNow(cert);
                  }}
                  className="w-full rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-sm font-bold text-[var(--color-text-primary)] transition hover:border-[var(--color-primary)]/40"
                >
                  {isArabic ? "قدم الآن" : "Enroll now"}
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
                  alt={
                    isArabic
                      ? `${selectedCertification.titleAr} logo`
                      : `${selectedCertification.title} logo`
                  }
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <h3 className="text-xl font-black text-[var(--color-text-primary)]">
                  {isArabic
                    ? selectedCertification.awardingBodyAr
                    : selectedCertification.awardingBody}
                </h3>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--color-primary)]/15 bg-[var(--color-surface)] px-4 py-3 text-center shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--color-text-secondary)]">
                {isArabic ? "السعر" : "Price"}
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
                  {isArabic ? "بيانات مختصرة" : "Summary"}
                </p>
                <h4 className="mt-3 text-2xl font-black text-[var(--color-text-primary)]">
                  {isArabic
                    ? selectedCertification.titleAr
                    : selectedCertification.title}
                </h4>
                <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {isArabic
                    ? selectedCertification.descriptionAr
                    : selectedCertification.description}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--color-primary)]/10 bg-[var(--color-primary)]/5 p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-text-secondary)]">
                  {isArabic ? "المسار" : "Path"}
                </p>
                <div className="mt-4 rounded-2xl bg-[var(--color-background)] p-4 shadow-sm">
                  <p className="text-base font-black text-[var(--color-text-primary)]">
                    {isArabic ? selectedPlan?.pathAr : selectedPlan?.path}
                  </p>
                  <p className="mt-3 text-xs text-[var(--color-text-secondary)]">
                    {isArabic
                      ? selectedPlan?.priceNoteAr
                      : selectedPlan?.priceNote}
                  </p>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-[var(--color-text-secondary)]">
                  {(isArabic
                    ? selectedPlan?.featuresAr ?? []
                    : selectedPlan?.features ?? []
                  ).map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="inline-block h-2 w-2 rounded-full bg-[var(--color-primary)]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-[var(--color-text-secondary)]">
              {bidiSafe(isArabic ? course.titleAr : course.title)} •{" "}
              {isArabic
                ? selectedCertification.titleAr
                : selectedCertification.title}
            </div>
            <button
              type="button"
              onClick={() => {
                setShowForm(true);
                window.setTimeout(() => {
                  document
                    .getElementById("enrollmentForm")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 50);
              }}
              className="rounded-xl bg-[var(--color-primary)] px-5 py-3 text-sm font-bold text-[var(--color-on-primary)] shadow-lg shadow-[var(--color-primary)]/25 transition hover:opacity-90"
            >
              {isArabic ? "قدم الأن" : "Apply now"}
            </button>
          </div>
        </div>
      )}

      {showForm && (
        <div className="rounded-3xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-5 shadow-lg">
          <h2 className="mb-5 text-2xl font-bold text-[var(--color-text-primary)]">
            {isArabic ? "تسجيل الآن" : "Register now"}
          </h2>

          <form
            id="enrollmentForm"
            onSubmit={handleFormSubmit}
            className="space-y-4"
            noValidate
          >
            <input type="hidden" name="course" value={course.titleAr} />
            <input
              type="hidden"
              name="certificate"
              value={selectedCertification?.title ?? ""}
            />
            <input
              type="hidden"
              name="plan"
              value={selectedPlan?.label ?? ""}
            />
            <input
              type="hidden"
              name="_subject"
              value={`تسجيل جديد - ${course.titleAr} - ${selectedCertification?.title ?? ""}`}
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
                  {isArabic
                    ? "اختر (فرد أو شركة)"
                    : "Select (Individual or Company)"}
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
                    placeholder={
                      isArabic ? "اكتب اسم الشركة" : "Enter company name"
                    }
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
                placeholder={
                  isArabic ? "مثل: Mohammed Ali" : "e.g. Mohammed Ali"
                }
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
                <option value="">
                  {isArabic ? "اختر النوع" : "Select gender"}
                </option>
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
                <option value="">
                  {isArabic ? "اختر الدولة" : "Select country"}
                </option>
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
                <option value="">
                  {isArabic ? "اختر التخصص" : "Select specialty"}
                </option>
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
                <option value="">
                  {isArabic ? "اختر المسار" : "Select path"}
                </option>
                <option value="الماجستير المهني">
                  {isArabic ? "الماجستير المهني" : "Professional master"}
                </option>
                <option value="الدكتوراه المهنية">
                  {isArabic ? "الدكتوراه المهنية" : "Professional doctorate"}
                </option>
                <option value="تأهيل لشهادات احترافية">
                  {isArabic
                    ? "تأهيل لشهادات احترافية"
                    : "Certification preparation"}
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
              <circle
                className="checkmark-circle"
                cx="26"
                cy="26"
                r="24"
                fill="none"
              />
              <path
                className="checkmark-check"
                fill="none"
                d="M14.1 27.2l7.1 7.2 16.7-16.8"
              />
            </svg>
          </div>
          <h3>{isArabic ? "تم الإرسال بنجاح!" : "Sent Successfully!"}</h3>
          <p>
            {isArabic
              ? "شكرًا لتواصلك معنا، جاري تحويلك للصفحة الرئيسية..."
              : "Thank you for reaching out, redirecting you to the home page..."}
          </p>
        </div>
      </div>
    </div>
  );
}

export function CourseDetailClient({
  course,
}: {
  course: (typeof coursesData)[number];
}) {
  const { locale, theme, setLocale, setTheme } = usePrefs();

  const currentLogo = theme === "dark" ? headerLogoDarkUrl : headerLogoUrl;
  const isArabic = locale === "ar";

  return (
    <SiteFrame>
    <main className="px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-6 shadow-xl md:p-10">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-[var(--color-primary)]/20 px-4 py-2 text-sm font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)]"
          >
            {isArabic ? "← العودة للصفحة الرئيسية" : "← Back to home"}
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

        <CourseSelectionFlow course={course} locale={locale} />
      </div>
    </main>
    </SiteFrame>
  );
}