"use client";

import { FC, useEffect, useState } from "react";
import { usePrefs } from "@/lib/prefs";
import SiteFrame from "@/components/SiteFrame";
import Link from "next/link";
import { translations, type Locale } from "@/lib/i18n";


export default function TermsPage() {
  const { locale, theme, setLocale, setTheme } = usePrefs();

  const isArabic = locale === "ar";
  const t = translations[locale];

  return (
    <SiteFrame>
    <main className="px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-[var(--color-primary)]/20 px-4 py-2 text-sm font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)]"
          >
            {isArabic ? "← العودة للصفحة الرئيسية" : "← Back to home"}
          </Link>
        </div>

        <div className="rounded-3xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-6 md:p-10">
          <div className="mb-8 text-center">
            <h1 className="font-display text-3xl font-black text-[var(--color-text-primary)] md:text-4xl">
              {isArabic ? "شروط التسجيل وسياسة الاسترداد" : "Registration Terms & Refund Policy"}
            </h1>
          </div>

          <div className="max-w-none text-[var(--color-text-secondary)] space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4">
                {isArabic ? "1. شمولية الرسوم" : "1. Fee Coverage"}
              </h2>
              <p className="leading-relaxed">
                {isArabic
                  ? "تشمل الرسوم المعلنة للبرامج التدريبية: المحاضرات المباشرة، المادة الدراسية الرقمية، بنك الأسئلة، التسجيلات، دعم التقديم للاختبار، والمتابعة مع المحاضر حتى يوم الاختبار. لا تشمل الرسوم: رسوم الاختبار الرسمي، رسوم العضوية في الجهة المانحة، وأي رسوم إضافية تفرضها الهيئة المانحة للشهادة."
                  : "The announced program fees cover: live lectures, digital study materials, question bank, recordings, application support for the exam, and instructor follow-up until exam day. Fees do NOT include: official exam fees, awarding body membership dues, or any additional fees imposed by the certification awarding body."
                }
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4">
                {isArabic ? "2. انطلاق الدفعات (الحد الأدنى للمتدربين)" : "2. Cohort Launch (Minimum Trainees)"}
              </h2>
              <p className="leading-relaxed">
                {isArabic
                  ? "تشترط مجموعة نصار للاستشارات وجود حد أدنى 8 متدربين لانطلاق أي دفعة تدريبية. في حال عدم اكتمال الحد الأدنى قبل موعد الانطلاق المحدد، يحق للمجموعة تأجيل انطلاق الدفعة لإشعار آخر مع الحفاظ على حق المتدرب في استرداد كامل المبلغ المدفوع أو تحويله لدفعة لاحقة حسب رغبته."
                  : "Nassar Advisory Group requires a minimum of 8 trainees to launch any training cohort. If the minimum is not met before the scheduled launch date, the group reserves the right to postpone the cohort launch to a later date, while preserving the trainee's right to a full refund of the amount paid or transfer to a subsequent cohort at their discretion."
                }
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4">
                {isArabic ? "3. سياسة الإلغاء والاسترداد" : "3. Cancellation & Refund Policy"}
              </h2>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[var(--color-background)] border border-[var(--color-primary)]/10">
                  <h3 className="font-bold text-[var(--color-text-primary)] mb-2">
                    {isArabic ? "أ. قبل انطلاق الدفعة بـ 5 أيام عمل على الأقل:" : "A. At least 5 business days before cohort launch:"}
                  </h3>
                  <p className="leading-relaxed">
                    {isArabic
                      ? "يستحق المتدرب استرداد كامل المبلغ المدفوع (100%) دون أي خصومات، على أن يتم طلب الإلغاء كتابياً عبر البريد الإلكتروني أو واتساب قبل موعد الانطلاق بخمسة أيام عمل كاملة على الأقل."
                      : "The trainee is entitled to a full refund (100%) with no deductions, provided the cancellation request is submitted in writing via email or WhatsApp at least 5 full business days before the scheduled launch date."
                    }
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[var(--color-background)] border border-[var(--color-primary)]/10">
                  <h3 className="font-bold text-[var(--color-text-primary)] mb-2">
                    {isArabic ? "ب. بعد بدء المحاضرة الأولى:" : "B. After the first lecture has started:"}
                  </h3>
                  <p className="leading-relaxed">
                    {isArabic
                      ? "لا يتم استرداد أي مبلغ من الرسوم المدفوعة بعد بدء المحاضرة الأولى. ومع ذلك، يحق للمتدرب تأجيل دراسته للدفعة التالية مرة واحدة فقط مجاناً، بالتنسيق مع الإدارة وفي ضوء توفر المقاعد، على أن يتم ذلك خلال فترة لا تتجاوز 3 أشهر من تاريخ انطلاق الدفعة الأصلية."
                      : "No refund of fees paid is available after the first lecture has started. However, the trainee may defer their studies to the next cohort one time only, free of charge, subject to coordination with management and seat availability, provided this is done within 3 months of the original cohort launch date."
                    }
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4">
                {isArabic ? "4. سياسة ضمان إعادة التدريب (Quality Guarantee)" : "4. Quality Guarantee (Retraining Policy)"}
              </h2>
              <p className="leading-relaxed mb-4">
                {isArabic
                  ? "في حال عدم توفيق المتدرب في المحاولة الأولى للاختبار الرسمي، تقدم مجموعة نصار للاستشارات المزايا التالية مجاناً، بشرط استيفاء الشروط أدناه:"
                  : "If the trainee does not pass the official exam on the first attempt, Nassar Advisory Group provides the following benefits free of charge, subject to the conditions below:"
                }
              </p>
              <ul className="space-y-3 list-disc list-inside">
                <li>{isArabic ? "إعادة حضور البرنامج التدريبي كاملاً في الدفعة التالية المتاحة." : "Full re-attendance of the training program in the next available cohort."}</li>
                <li>{isArabic ? "تمديد صلاحية بنك الأسئلة والاختبارات المحاكية." : "Extended access to the question bank and simulated exams."}</li>
                <li>{isArabic ? "استمرار المتابعة مع المحاضر حتى تاريخ إعادة الاختبار." : "Continued instructor follow-up until the retake exam date."}</li>
              </ul>
              <div className="mt-4 p-4 rounded-xl bg-[var(--color-background)] border border-[var(--color-primary)]/10">
                <h3 className="font-bold text-[var(--color-text-primary)] mb-2">
                  {isArabic ? "الشروط اللازمة للاستفادة من الضمان:" : "Conditions for Quality Guarantee eligibility:"}
                </h3>
                <ul className="space-y-2 list-disc list-inside">
                  <li>{isArabic ? "حضور 80% على الأقل من المحاضرات المباشرة." : "Attendance of at least 80% of live lectures."}</li>
                  <li>{isArabic ? "حل جميع الاختبارات التجريبية والواجبات المطلوبة خلال البرنامج." : "Completion of all required mock exams and assignments during the program."}</li>
                  <li>{isArabic ? "تقديم طلب تفعيل الضمان خلال 30 يوماً من إعلان نتيجة المحاولة الأولى." : "Submission of guarantee activation request within 30 days of the first attempt result announcement."}</li>
                  <li>{isArabic ? "سداد أي رسوم اختبار رسمي جديدة للهيئة المانحة (رسوم الاختبار غير مشمولة بالضمان)." : "Payment of any new official exam fees to the awarding body (exam fees are not covered by the guarantee)."}</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4">
                {isArabic ? "5. أحكام عامة" : "5. General Provisions"}
              </h2>
              <ul className="space-y-3 list-disc list-inside">
                <li>{isArabic ? "تخضع جميع النزاعات لقوانين المملكة العربية السعودية، وتكون محاكم الرياض هي الجهة المختصة بنظر أي نزاع." : "All disputes are subject to the laws of the Kingdom of Saudi Arabia, and the courts of Riyadh shall have exclusive jurisdiction over any dispute."}</li>
                <li>{isArabic ? "يحق لمجموعة نصار للاستشارات تعديل هذه السياسة مع إشعار المسجلين مسبقاً بأي تغييرات جوهرية." : "Nassar Advisory Group reserves the right to amend this policy with prior notice to registrants of any material changes."}</li>
                <li>{isArabic ? "تعتبر هذه السياسة جزءاً لا يتجزأ من عقد التسجيل بين المتدرب والمجموعة." : "This policy forms an integral part of the registration agreement between the trainee and the group."}</li>
              </ul>
            </section>

            <div className="mt-8 pt-6 border-t border-[var(--color-primary)]/10 text-center text-sm text-[var(--color-text-secondary)]">
              <p>{isArabic ? "آخر تحديث: نوفمبر 2026" : "Last Updated: November 2026"}</p>
              <p className="mt-2">{isArabic ? "مجموعة نصار للاستشارات | Nassar Advisory Group" : "Nassar Advisory Group"}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
    </SiteFrame>
  );
}