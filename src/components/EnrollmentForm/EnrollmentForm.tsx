"use client";

import { useState, FormEvent } from "react";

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

interface EnrollmentFormProps {
  courseTitleAr: string;
  courseTitleEn: string;
  certificateTitleAr: string;
  certificateTitleEn: string;
  planLabelAr: string;
  planLabelEn: string;
  locale: "ar" | "en";
}

export function EnrollmentForm({
  courseTitleAr,
  courseTitleEn,
  certificateTitleAr,
  certificateTitleEn,
  planLabelAr,
  planLabelEn,
  locale,
}: EnrollmentFormProps) {
  const isArabic = locale === "ar";

  const [applicantType, setApplicantType] = useState<"" | "فرد" | "شركة">("");
  const [companyName, setCompanyName] = useState("");
  const [traineesCount, setTraineesCount] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const isCompany = applicantType === "شركة";

  const handleApplicantTypeChange = (value: string) => {
    const nextType = value === "فرد" || value === "شركة" ? value : "";
    setApplicantType(nextType);
    if (nextType !== "شركة") {
      setCompanyName("");
      setTraineesCount("");
    }
  };

  const handleOpenForm = () => {
    setShowForm(true);
    setErrorMsg(null);
    window.setTimeout(() => {
      document.getElementById("enrollmentForm")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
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
      `تسجيل جديد - ${courseTitleAr} - ${certificateTitleAr}`;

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

        window.setTimeout(() => {
          window.location.href = "/";
        }, 2500);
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

  if (!showForm) return null;

  return (
    <>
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

      <div className="rounded-3xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-5 shadow-lg" id="enrollmentForm">
        <h2 className="mb-5 text-2xl font-bold text-[var(--color-text-primary)]">
          {isArabic ? "تسجيل الآن" : "Register now"}
        </h2>

        <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
          <input type="hidden" name="course" value={courseTitleAr} />
          <input type="hidden" name="certificate" value={certificateTitleAr} />
          <input type="hidden" name="plan" value={planLabelAr} />
          <input
            type="hidden"
            name="_subject"
            value={`تسجيل جديد - ${courseTitleAr} - ${certificateTitleAr}`}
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
              ? "شكرًا لتواصلك معنا، جاري تحويلك للصفحة الرئيسية..."
              : "Thank you for reaching out, redirecting you to the home page..."}
          </p>
        </div>
      </div>
    </>
  );
}

export function ApplyNowButton({ onClick, locale }: { onClick: () => void; locale: "ar" | "en" }) {
  const isArabic = locale === "ar";
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-xl bg-[var(--color-primary)] px-5 py-3 text-sm font-bold text-[var(--color-on-primary)] shadow-lg shadow-[var(--color-primary)]/25 transition hover:opacity-90"
    >
      {isArabic ? "قدم الأن" : "Apply now"}
    </button>
  );
}