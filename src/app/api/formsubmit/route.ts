import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

declare const waitUntil: ((promise: Promise<unknown>) => void) | undefined;

const FORMSUBMIT_EMAIL =
  process.env.FORMSUBMIT_EMAIL || "groupnassar147@gmail.com";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://nassar-group-ll69.vercel.app"
).replace(/\/$/, "");

async function forwardToFormSubmit(formData: FormData) {
  const res = await fetch(
    `https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`,
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        Referer: `${SITE_URL}/`,
        Origin: SITE_URL,
      },
      body: formData,
    }
  );

  try {
    const data = await res.json();
    console.log("[FormSubmit Proxy] Response:", res.status, data);
  } catch {
    console.log("[FormSubmit Proxy] Non-JSON response:", res.status);
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const promise = forwardToFormSubmit(formData);
    if (typeof waitUntil === "function") {
      waitUntil(promise);
    } else {
      // Fallback for local dev: fire and forget (no await)
      // In production on Vercel Edge, waitUntil will be available
      promise.catch(() => {});
    }

    return NextResponse.json(
      {
        success: "accepted",
        message:
          "Form submitted successfully. Processing in background...",
      },
      { status: 202 }
    );
  } catch {
    return NextResponse.json(
      { success: "false", message: "Failed to accept submission." },
      { status: 500 }
    );
  }
}