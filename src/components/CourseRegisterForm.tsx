"use client";

import { useEffect } from "react";
import { translations, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  courseTitleAr: string;
  certTitle: string;
  planLabel: string;
  registrationType: "individual" | "company";
  isArabic: boolean;
  onClose: () => void;
};

export const CourseRegisterForm: React.FC<Props> = ({
  locale,
  courseTitleAr,
  certTitle,
  planLabel,
  registrationType,
  isArabic,
  onClose,
}) => {
  useEffect(() => {
    const form = document.getElementById("courseRegisterForm") as HTMLFormElement;
    const submitBtn = document.getElementById("submitBtn") as HTMLButtonElement;
    const successModal = document.getElementById("successModal") as HTMLDivElement;
    const errorMsg = document.getElementById("errorMsg") as HTMLDivElement;

    if (!form || !submitBtn || !successModal || !errorMsg) return;

    const handleSubmit = async (e: Event) => {
      e.preventDefault();

      errorMsg.style.display = "none";
      submitBtn.disabled = true;
      submitBtn.textContent = isArabic ? "جاري الإرسال..." : "Sending...";

      try {
        const res = await fetch(form.action, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form),
        });

        const data = await res.json();

        if (res.ok && data.success === "true") {
          form.reset();
          successModal.classList.add("active");

          setTimeout(() => {
            window.location.href = "/";
          }, 2500);
        } else {
          errorMsg.style.display = "block";
          errorMsg.textContent =
            isArabic
              ? "حصلت مشكلة أثناء الإرسال، تأكد من تفعيل الإيميل أو جرّب مرة أخرى."
              : "Something went wrong. Please check the email is active or try again.";
        }
      } catch {
        errorMsg.style.display = "block";
        errorMsg.textContent =
          isArabic
            ? "تعذر الاتصال بالخادم، تأكد من اتصال الإنترنت."
            : "Could not connect to server. Please check your internet.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = isArabic ? "إرسال التسجيل" : "Submit registration";
      }
    };

    form.addEventListener("submit", handleSubmit);
    return () => form.removeEventListener("submit", handleSubmit);
  }, [isArabic]);

  return (
    <>
      <style jsx>{`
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

      <form
        id="courseRegisterForm"
        action="https://formsubmit.co/ajax/nassar.advisory.group@gmail.com"
        method="POST"
        className="space-y-4"
        noValidate
      >
        <input type="hidden" name="course" value={courseTitleAr} />
        <input type="hidden" name="certificate" value={certTitle} />
        <input
          type="hidden"
          name="plan"
          value={`${planLabel} - ${registrationType === "individual" ? (isArabic ? "فرد" : "Individual") : (isArabic ? "شركة" : "Company")}`}
        />
        <input
          type="hidden"
          name="_subject"
          value={`تسجيل جديد - ${courseTitleAr} - ${certTitle}`}
        />
        <input type="hidden" name="_next" value="/" />
        <input type="hidden" name="_template" value="table" />
        <input type="text" name="_honey" style={{ display: "none" }} />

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
            {isArabic ? "نوع التسجيل" : "Registration Type"}
          </label>
          <select
            name="registrationType"
            defaultValue={registrationType}
            required
            className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
          >
            <option value="individual">
              {isArabic ? "فرد" : "Individual"}
            </option>
            <option value="company">
              {isArabic ? "شركة" : "Company"}
            </option>
          </select>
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
            {[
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
            ].map((country) => (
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
            {[
              "إدارة الموارد البشرية",
              "تنمية الموارد البشرية",
              "إدارة المشاريع",
              "الأمن الصناعي",
              "الدراسات العليا",
            ].map((specialty) => (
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
            <option value="">
              {isArabic ? "" : ""}
            </option>
            <option value="الماجستير المهني">
              {isArabic ? "الماجستير المهني" : "Professional master"}
            </option>
            <option value="الدكتوراه المهنية">
              {isArabic ? "الدكتوراه المهنية" : "Professional doctorate"}
            </option>
            <option value="تأهيل لشهادات احترافية">
              {isArabic ? "تأهيل لشهادات احترافية" : "Certification preparation"}
            </option>
          </select>
        </div>

        <button
          type="submit"
          id="submitBtn"
          className="w-full rounded-xl bg-[var(--color-primary)] px-4 py-3 font-bold text-[var(--color-on-primary)] shadow-lg shadow-[var(--color-primary)]/30 transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isArabic ? "إرسال التسجيل" : "Submit registration"}
        </button>
      </form>

      <div
        id="errorMsg"
        style={{
          display: "none",
          color: "#991b1b",
          background: "#fee2e2",
          padding: "10px 14px",
          borderRadius: "8px",
          marginTop: "10px",
          fontSize: "14px",
        }}
        role="alert"
      ></div>

      <div id="successModal" className="success-overlay">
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
              : "Thank you for contacting us, redirecting to home..."}
          </p>
        </div>
      </div>
    </>
  );
};