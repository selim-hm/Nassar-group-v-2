"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";
import { type Locale } from "@/lib/i18n";

type Props = { locale: Locale };

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xjywndgv";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "peer w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-background)] px-4 pb-2.5 pt-6 text-[var(--color-text-primary)] outline-none transition-colors duration-300 placeholder-transparent focus:border-[var(--gold-500)] aria-[invalid=true]:border-red-500";
const labelClass =
  "pointer-events-none absolute start-4 top-2 text-xs text-[var(--color-text-secondary)] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-[var(--color-accent-text)]";

export const ContactForm: React.FC<Props> = ({ locale }) => {
  const isAr = locale === "ar";
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    const form = e.currentTarget;
    const raw = new FormData(form);
    if (String(raw.get("_honey") || "").trim()) return;

    const name = String(raw.get("name") || "").trim();
    const email = String(raw.get("email") || "").trim();
    const phone = String(raw.get("phone") || "").trim();
    const message = String(raw.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      setErrorMsg(isAr ? "اكتب اسمك وبريدك ورسالتك ثم أعد الإرسال." : "Add your name, email and message, then send again.");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          message,
          _replyto: email,
          _subject: "رسالة جديدة من موقع Nassar Advisory Group",
        }),
      });
      let data: { error?: string; errors?: Array<{ message?: string }> } | null = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }
      if (res.ok) {
        form.reset();
        setStatus("sent");
      } else {
        const apiError = data?.errors?.map((err) => err.message).filter(Boolean).join(" - ") || data?.error;
        setStatus("error");
        setErrorMsg(apiError || (isAr ? "لم تُرسل الرسالة. حاول مرة أخرى أو راسلنا على واتساب." : "The message wasn't sent. Try again or message us on WhatsApp."));
      }
    } catch {
      setStatus("error");
      setErrorMsg(isAr ? "تعذّر الاتصال. تأكد من الإنترنت ثم أعد المحاولة." : "Couldn't connect. Check your internet and try again.");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-center rounded-[22px] border border-[var(--color-line)] bg-[var(--color-background)] px-6 py-12 text-center">
        <CheckCircle2 className="h-14 w-14 text-emerald-600 dark:text-emerald-400" strokeWidth={1.6} />
        <h3 className="mt-4 font-display text-2xl font-bold text-[var(--color-text-primary)]">{isAr ? "وصلتنا رسالتك" : "Message received"}</h3>
        <p className="mt-2 max-w-sm text-[var(--color-text-secondary)]">
          {isAr ? "سيتواصل معك فريق القبول خلال ساعات العمل." : "Our admissions team will reply during working hours."}
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-bold text-[var(--color-accent-text)] underline underline-offset-4">
          {isAr ? "إرسال رسالة أخرى" : "Send another message"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-3" aria-describedby={errorMsg ? "contact-error" : undefined}>
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="relative">
          <input id="cf-name" type="text" name="name" placeholder=" " required autoComplete="name" className={fieldClass} />
          <label htmlFor="cf-name" className={labelClass}>{isAr ? "الاسم" : "Name"}</label>
        </div>
        <div className="relative">
          <input id="cf-phone" type="tel" name="phone" placeholder=" " autoComplete="tel" dir="ltr" className={`${fieldClass} text-start`} />
          <label htmlFor="cf-phone" className={labelClass}>{isAr ? "رقم الجوال / واتساب (اختياري)" : "Mobile / WhatsApp (optional)"}</label>
        </div>
      </div>
      <div className="relative">
        <input id="cf-email" type="email" name="email" placeholder=" " required autoComplete="email" dir="ltr" className={`${fieldClass} text-start`} />
        <label htmlFor="cf-email" className={labelClass}>{isAr ? "البريد الإلكتروني" : "Email"}</label>
      </div>
      <div className="relative">
        <textarea id="cf-message" name="message" placeholder=" " required rows={4} className={`${fieldClass} resize-none`} />
        <label htmlFor="cf-message" className={labelClass}>{isAr ? "رسالتك — مثلاً: أي برنامج يناسبني؟" : "Your message — e.g. which program fits me?"}</label>
      </div>

      {errorMsg && (
        <p id="contact-error" role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 dark:bg-red-950/50 dark:text-red-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[var(--navy-800)] px-6 py-3.5 font-bold text-white transition-colors duration-300 hover:bg-[var(--navy-700)] disabled:cursor-wait disabled:opacity-70 dark:bg-[var(--gold-400)] dark:text-[var(--navy-950)] dark:hover:bg-[var(--gold-300)]"
      >
        {status === "sending" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5 rtl:-scale-x-100" />}
        {status === "sending" ? (isAr ? "جاري الإرسال…" : "Sending…") : isAr ? "إرسال الرسالة" : "Send message"}
      </button>
    </form>
  );
};
