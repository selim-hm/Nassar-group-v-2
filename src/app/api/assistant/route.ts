import { NextRequest, NextResponse } from "next/server";
import { coursesData } from "@/content/coursesData";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODELS = [
  "openai/gpt-oss-120b",
  "qwen/qwen3.8-27b",
  "openai/gpt-oss-20b",
  "allam-2-7b",
];

type Locale = "en" | "ar";
type NavType = "push" | "scroll";
type NavAction = { label: string; href: string; type: NavType };
type HistoryTurn = { role: "user" | "assistant"; content: string };

let currentKeyIndex = 0;

function getGroqApiKeys(): string[] {
  const raw = process.env.GROQ_API_KEYS || process.env.AI_ASSISTANT_API_KEY || "";
  return raw
    .split(",")
    .map((key) => key.trim())
    .filter(Boolean);
}

const BASE_KNOWLEDGE = `You are Nassar Assistant, an AI helper for Nassar Advisory Group (نصار جروب), a professional training and consultancy organization based in Riyadh, Saudi Arabia that prepares executives for international professional certifications (SHRM, PMI, ASIS, ATD) and postgraduate (MBA/DBA) support.

Training methodology: concept-based learning, regular assessments, doubt-clearing sessions, personalized attention, exam-oriented practice, and continuous instructor support until exam day.
Features: live online evening sessions, certified international instructors, 2000+ question bank, updated digital study materials, full application & exam support, lifetime recordings, quality guarantee (free retake if not passed).
Contact: Phone/WhatsApp +201061286191, Email nassar.advisory.group@gmail.com, Working hours Saturday-Thursday 9:00 AM - 10:00 PM KSA.`;

function buildRouteCatalog(): { text: string; allowed: Set<string> } {
  const allowed = new Set<string>();
  const lines: string[] = [];

  const add = (href: string, label: string) => {
    allowed.add(href);
    lines.push(`- ${label}: "${href}"`);
  };

  add("/", "Home");
  allowed.add("/#about");
  allowed.add("/#courses");
  allowed.add("/#faculty");
  allowed.add("/#contact");
  lines.push('- Home sections (scroll): "/#about", "/#courses", "/#faculty", "/#contact"');

  for (const course of coursesData) {
    add(`/courses/${course.slug}`, `Course "${course.title}"`);
    for (const cert of course.certifications ?? []) {
      add(
        `/courses/more/${course.slug}/${cert.id}`,
        `Certification "${cert.title}" (${course.title})`
      );
      add(
        `/brochures/${course.slug}-${cert.id}.pdf`,
        `Brochure PDF (preview) for ${cert.title}`
      );
    }
  }

  add("/terms", "Terms & Refund Policy");

  return { text: lines.join("\n"), allowed };
}

function buildCourseCatalog(): string {
  const lines: string[] = [];
  for (const course of coursesData) {
    const certs = (course.certifications ?? [])
      .map((c) => `${c.title} (${c.plans?.[0]?.price ?? "n/a"})`)
      .join(", ");
    lines.push(
      `- ${course.title} [${course.slug}] — ${course.description} | Certs: ${certs}`
    );
  }
  return lines.join("\n");
}

function describePage(pathname: string): string {
  const path = (pathname || "/").split("?")[0];
  if (path === "/") {
    return "Home / landing page. Sections available: about, courses, faculty (accreditations), contact.";
  }

  const moreMatch = path.match(/^\/courses\/more\/([^/]+)\/([^/]+)/);
  if (moreMatch) {
    const course = coursesData.find((c) => c.slug === moreMatch[1]);
    const cert = course?.certifications?.find((ci) => ci.id === moreMatch[2]);
    if (course && cert) {
      return `Certification detail page for "${cert.title}" inside "${course.title}". Starting price ${cert.plans?.[0]?.price ?? "n/a"}. The user can enroll from this page.`;
    }
  }

  const courseMatch = path.match(/^\/courses\/([^/]+)/);
  if (courseMatch) {
    const course = coursesData.find((c) => c.slug === courseMatch[1]);
    if (course) {
      return `Course overview page for "${course.title}". ${course.description}`;
    }
  }

  if (path === "/terms") {
    return "Terms & Refund Policy page.";
  }

  if (path.startsWith("/brochures/")) {
    return "A brochure PDF preview is open in a new tab.";
  }

  return `Generic page with path "${path}".`;
}

function buildSystemPrompt(locale: Locale, pathname: string): string {
  const isArabic = locale === "ar";
  const languageInstruction = isArabic
    ? "أجب باللغة العربية فقط، بأسلوب ودود ومهني ومختصر."
    : "Answer in English only, in a friendly, professional and concise tone.";

  const strictRules = isArabic
    ? 'التزم بالاسم الرسمي "نصار جروب" فقط (ولا تكتب "نصر" أبداً)، واكتب النص بالكامل باللغة العربية الواضحة دون خلط كلمات إنجليزية غير المصطلحات الدولية مثل SHRM و PMP و ASIS و ATD و MBA و DBA.'
    : 'Use the exact official name "Nassar Advisory Group" and write the entire response strictly in English.';

  const { text: routeCatalog } = buildRouteCatalog();

  return `${BASE_KNOWLEDGE}

${languageInstruction}
${strictRules}

CURRENT PAGE CONTEXT (adapt your answer to what the user is currently viewing):
${describePage(pathname)}

SITE COURSES & CERTIFICATIONS (ground every answer in this data; never invent):
${buildCourseCatalog()}

AVAILABLE ROUTES — use these EXACT hrefs for navigation actions:
${routeCatalog}

NAVIGATION ACTIONS:
When the user asks to go to / open / be redirected to a page or section, OR when a one-click jump button would clearly help, append navigation action block(s) at the VERY END of your reply, each on its own line, in this EXACT format:
[[NAV]]{"label":"<short button text in the user's language>","href":"<one of the AVAILABLE ROUTES above>","type":"push"}[[/NAV]]
Rules:
- Use type "scroll" only for "/#..." section hrefs; otherwise use "push".
- href MUST exactly match one of the AVAILABLE ROUTES. Never invent or guess a route.
- You may include zero or more blocks. If no navigation is helpful, omit them entirely.
- Each [[NAV]] block must contain valid JSON and must appear only after your answer text.`;
}

const NAV_BLOCK_RE = /\[\[NAV\]?\]([\s\S]*?)\[\[\/NAV\]\]/g;

function parseModelOutput(
  raw: string,
  allowed: Set<string>
): { content: string; actions: NavAction[] } {
  const actions: NavAction[] = [];

  const content = raw
    .replace(NAV_BLOCK_RE, (_match, json: string) => {
      try {
        const obj = JSON.parse(json.trim());
        if (
          obj &&
          typeof obj.href === "string" &&
          typeof obj.label === "string" &&
          allowed.has(obj.href)
        ) {
          actions.push({
            label: obj.label,
            href: obj.href,
            type: obj.type === "scroll" ? "scroll" : "push",
          });
        }
      } catch {
        // ignore malformed block
      }
      return "";
    })
    .trim();

  return { content, actions };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const message = typeof body?.message === "string" ? body.message : "";
    const locale: Locale = body?.locale === "en" ? "en" : "ar";
    const pathname =
      typeof body?.pathname === "string" && body.pathname
        ? body.pathname
        : "/";
    const history: HistoryTurn[] = Array.isArray(body?.history)
      ? body.history
          .filter(
            (h: unknown): h is HistoryTurn =>
              !!h &&
              typeof (h as HistoryTurn).content === "string" &&
              ((h as HistoryTurn).role === "user" ||
                (h as HistoryTurn).role === "assistant")
          )
          .slice(-6)
      : [];

    if (!message.trim()) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const apiKeys = getGroqApiKeys();
    if (apiKeys.length === 0) {
      console.error("GROQ_API_KEYS not configured");
      return NextResponse.json(
        { error: "AI service not configured" },
        { status: 503 }
      );
    }

    const systemPrompt = buildSystemPrompt(locale, pathname);
    const { allowed } = buildRouteCatalog();

    const messages = [
      { role: "system" as const, content: systemPrompt },
      ...history.map((turn) => ({
        role: turn.role,
        content: turn.content,
      })),
      { role: "user" as const, content: message },
    ];

    let lastStatus = 502;

    for (const model of GROQ_MODELS) {
      for (let attempt = 0; attempt < apiKeys.length; attempt++) {
        const idx = (currentKeyIndex + attempt) % apiKeys.length;
        const key = apiKeys[idx];

        const response = await fetch(GROQ_API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${key}`,
          },
          body: JSON.stringify({
            model,
            messages,
            temperature: 0.1,
            max_tokens: 600,
          }),
        });

        if (response.ok) {
          currentKeyIndex = idx;
          const data = await response.json();
          const rawText =
            data.choices?.[0]?.message?.content?.trim() || "";

          const { content, actions } = parseModelOutput(rawText, allowed);

          return NextResponse.json({
            content: content || rawText,
            actions,
          });
        }

        lastStatus = response.status;
        const errorText = await response.text().catch(() => "");
        console.error(
          `Groq API error (model: ${model}, key #${idx + 1}):`,
          response.status,
          errorText
        );

        if (response.status === 404) {
          break;
        }

        const shouldRotateKey =
          response.status === 429 ||
          response.status === 401 ||
          response.status === 403 ||
          response.status >= 500;

        if (!shouldRotateKey) {
          break;
        }
      }
    }

    return NextResponse.json(
      { error: "Failed to get AI response" },
      { status: lastStatus === 429 ? 429 : 502 }
    );
  } catch (error) {
    console.error("Assistant API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
} 