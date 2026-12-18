import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AIAssistant } from "@/components/AIAssistant";
import IntroLoader from "@/components/Intro/IntroLoader";
import { ScrollProgressBar } from "@/components/ScrollProgressBar/ScrollProgressBar";
import { prefsInitScript } from "@/lib/prefsScript";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0f274c" },
    { media: "(prefers-color-scheme: dark)", color: "#07111f" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nassaradvisory.com"),
  title: {
    default:
      "مجموعة نصار للاستشارات | Nassar Advisory Group — تدريب وشهادات دولية معتمدة",
    template: "%s | مجموعة نصار للاستشارات - Nassar Advisory Group",
  },
  description:
    "مجموعة نصار للاستشارات وتطوير الأعمال (Nassar Advisory Group) — معسكرات تدريبية وبرامج تأهيل تنفيذية مباشرة أونلاين للأفراد والشركات في السعودية والإمارات والكويت وقطر والبحرين وعمان ومصر لاجتياز الشهادات المهنية الدولية المعتمدة: شهادة شرم في الموارد البشرية (SHRM-CP, SHRM-SCP)، شهادة إدارة المشاريع الاحترافية (PMP, CAPM)، شهادات الأمن الصناعي والحماية المادية (ASIS CPP, PSP)، شهادات تطوير المواهب وتدريب المدربين (APTD, CPTD)، وبرامج الماجستير والدكتوراه المهنية (MBA, DBA) مع مدربين معتمدين وبنوك أسئلة محاكية للاختبار.",
  keywords: [
    // 1. الهوية والبراند بجميع الصيغ
    "مجموعة نصار للاستشارات",
    "نصار للاستشارات وتطوير الأعمال",
    "نصار جروب",
    "شركة نصار للاستشارات",
    "مركز نصار للتدريب",
    "Nassar Advisory Group",
    "Nassar Group",
    "Nassar Consulting",
    "nassaradvisory",

    // 2. شهادات الموارد البشرية (SHRM) بالعربي والإنجليزي وكل الصيغ
    "شهادة شرم",
    "دورة شرم",
    "كورس شرم",
    "شهادة شرم سي بي",
    "شهادة شرم إس سي بي",
    "شهادة محترف الموارد البشرية المعتمد",
    "شهادة كبير محترفي الموارد البشرية المعتمد",
    "شهادات الموارد البشرية المعتمدة دوليا",
    "دورة SHRM-CP السعودية",
    "شهادة SHRM-CP",
    "دورة SHRM-SCP",
    "شهادة SHRM-SCP",
    "التحضير لاختبار SHRM",
    "بنك أسئلة SHRM",
    "أسئلة اختبار شرم بالعربي والانجليزي",
    "SHRM-CP certification Saudi Arabia",
    "SHRM-SCP exam prep Riyadh",
    "SHRM online bootcamp GCC",
    "HR professional certification KSA",

    // 3. شهادات إدارة المشاريع (PMI - PMP & CAPM) بالعربي والإنجليزي وكل الصيغ
    "شهادة بي ام بي",
    "شهادة بي إم بي",
    "دورة بي ام بي معتمدة",
    "كورس إدارة المشاريع الاحترافية",
    "شهادة محترف إدارة المشاريع المعتمد",
    "شهادة كابم",
    "شهادة مساعد معتمد في إدارة المشاريع",
    "دورة PMP معتمدة أونلاين",
    "تحضير اختبار PMP السعودية",
    "كورس إدارة المشاريع PMP",
    "بنك أسئلة PMP محاكي",
    "دورة CAPM للمبتدئين",
    "شهادة CAPM المعتمدة",
    "PMP exam prep live online Saudi Arabia",
    "PMP certification training Riyadh Jeddah Dammam",
    "CAPM preparation course GCC",
    "PMI certified training",

    // 4. شهادات الأمن الصناعي وإدارة الحماية (ASIS) بالعربي والإنجليزي وكل الصيغ
    "شهادة أسيز",
    "شهادات أسيز الدولية",
    "شهادة سي بي بي",
    "شهادة محترف الحماية المعتمد",
    "شهادة بي إس بي",
    "شهادة محترف الأمن المادي",
    "دورة أمن المنشآت والحماية المادية",
    "دورات الأمن الصناعي السعودية",
    "شهادة ASIS CPP",
    "دورة أمن المنشآت PSP",
    "كورس ASIS International",
    "ASIS CPP certification Saudi Arabia",
    "ASIS PSP physical security course",
    "Security management certification GCC",

    // 5. شهادات التدريب وتطوير المواهب (ATD) بالعربي والإنجليزي وكل الصيغ
    "شهادة إيه تي دي",
    "شهادة إيه بي تي دي",
    "شهادة سي بي تي دي",
    "شهادة محترف تطوير المواهب المعتمد",
    "شهادة محترف مشارك في تطوير المواهب",
    "دورة تدريب المدربين المعتمدة دوليا",
    "شهادة APTD",
    "شهادة CPTD",
    "دورة تطوير المواهب ATD",
    "ATD APTD preparation course",
    "CPTD certification training GCC",
    "Talent development certification Saudi Arabia",

    // 6. برامج الدراسات التنفيذية (MBA & DBA)
    "ماجستير إدارة الأعمال التنفيذي MBA",
    "دكتوراه إدارة الأعمال المهنية DBA",
    "برامج MBA و DBA أونلاين الخليج",
    "Executive MBA DBA Saudi Arabia",

    // 7. التدريب التنفيذي ومعسكرات الشركات والمدن الخليجية
    "معسكرات تدريبية 5 أيام",
    "تدريب تنفيذي للشركات السعودية",
    "برامج تطوير القيادات التنفيذية",
    "دورات تدريبية أونلاين الرياض جدة الدمام",
    "دورات تدريبية أونلاين دبي أبوظبي الكويت الدوحة",
    "تأهيل الشهادات المهنية الدولية",
    "استشارات وتطوير الأعمال الخليج",
    "Corporate executive training Saudi Arabia",
    "5-day executive bootcamps GCC",
    "Professional certification prep Riyadh",
    "Online executive education Middle East",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: [
      { url: "/favicon.ico" },
    ],
  },
  alternates: {
    canonical: "https://www.nassaradvisory.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "مجموعة نصار للاستشارات وتطوير الأعمال | Nassar Advisory Group",
    description:
      "معسكرات وبرامج تدريبية تنفيذية مباشرة أونلاين لتأهيل المحترفين والشركات في السعودية والخليج لاجتياز شهادات شرم (SHRM) وبي إم بي (PMP/CAPM) وأسيز (ASIS CPP/PSP) وتطوير المواهب (APTD/CPTD) مع مدربين معتمدين وبنوك أسئلة محاكية.",
    type: "website",
    locale: "ar_SA",
    alternateLocale: ["en_US"],
    url: "https://www.nassaradvisory.com",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [
      {
        url: "/og/home.png",
        width: 1200,
        height: 630,
        alt: "مجموعة نصار للاستشارات وتطوير الأعمال — Nassar Advisory Group",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "مجموعة نصار للاستشارات وتطوير الأعمال | Nassar Advisory Group",
    description:
      "تأهيل تنفيذي للشهادات الدولية المعتمدة (SHRM, PMI, ASIS, ATD, MBA, DBA) في السعودية والخليج — تدريب مباشر أونلاين ودعم كامل حتى يوم الاختبار.",
    images: ["/og/home.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.nassaradvisory.com/#website",
      url: "https://www.nassaradvisory.com",
      name: "Nassar Advisory Group - مجموعة نصار للاستشارات وتطوير الأعمال",
      alternateName: ["نصار جروب", "مجموعة نصار للاستشارات", "Nassar Group"],
      inLanguage: ["ar", "en"],
      publisher: {
        "@id": "https://www.nassaradvisory.com/#organization",
      },
    },
    {
      "@type": "EducationalOrganization",
      "@id": "https://www.nassaradvisory.com/#organization",
      name: "Nassar Advisory Group - مجموعة نصار للاستشارات وتطوير الأعمال",
      alternateName: [
        "نصار جروب",
        "مجموعة نصار للاستشارات",
        "نصار للاستشارات وتطوير الأعمال",
        "Nassar Group",
        "Nassar Consulting",
      ],
      url: "https://www.nassaradvisory.com",
      logo: "https://www.nassaradvisory.com/favicon.ico",
      email: "info@nassaradvisory.com",
      contactPoint: [
        {
          "@type": "ContactPoint",
          email: "info@nassaradvisory.com",
          contactType: "customer service",
          areaServed: ["SA", "AE", "KW", "QA", "BH", "OM", "EG"],
          availableLanguage: ["Arabic", "English"],
        },
        {
          "@type": "ContactPoint",
          email: "sales@nassaradvisory.com",
          contactType: "sales",
          areaServed: ["SA", "AE", "KW", "QA", "BH", "OM", "EG"],
          availableLanguage: ["Arabic", "English"],
        },
      ],
      description:
        "مؤسسة استشارية وتدريبية متخصصة في التدريب التنفيذي وتأهيل الكفاءات المهنية والشركات في المملكة العربية السعودية ودول الخليج لاجتياز اختبارات الشهادات الدولية المعتمدة مثل شرم (SHRM) وإدارة المشاريع (PMP/CAPM) والأمن الصناعي (ASIS CPP/PSP) وتطوير المواهب (APTD/CPTD).",
      areaServed: [
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "Kuwait" },
        { "@type": "Country", name: "Qatar" },
        { "@type": "Country", name: "Bahrain" },
        { "@type": "Country", name: "Oman" },
        { "@type": "Country", name: "Egypt" },
      ],
      knowsAbout: [
        "SHRM-CP Certification Preparation",
        "SHRM-SCP Certification Preparation",
        "شهادة شرم في الموارد البشرية",
        "محترف الموارد البشرية المعتمد SHRM-CP",
        "كبير محترفي الموارد البشرية المعتمد SHRM-SCP",
        "PMP Project Management Professional",
        "CAPM Certified Associate in Project Management",
        "شهادة إدارة المشاريع الاحترافية PMP",
        "شهادة كابم CAPM",
        "ASIS CPP Certified Protection Professional",
        "ASIS PSP Physical Security Professional",
        "شهادة محترف الحماية المعتمد ASIS CPP",
        "شهادة محترف الأمن المادي ASIS PSP",
        "ATD APTD Associate Professional in Talent Development",
        "ATD CPTD Certified Professional in Talent Development",
        "شهادة تطوير المواهب وتدريب المدربين APTD و CPTD",
        "Executive MBA and DBA Programs",
        "5-Day Executive Corporate Bootcamps",
        "معسكرات التدريب التنفيذي للشركات",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "برامج التأهيل للشهادات الدولية المعتمدة والمعسكرات التنفيذية",
        itemListElement: [
          {
            "@type": "Course",
            name: "برنامج التحضير لشهادتي شرم (SHRM-CP و SHRM-SCP) في الموارد البشرية",
            description:
              "تدريب مباشر أونلاين وبنوك أسئلة محاكية ودعم التسجيل لاجتياز اختبارات جمعية إدارة الموارد البشرية الأمريكية SHRM.",
            provider: {
              "@id": "https://www.nassaradvisory.com/#organization",
            },
          },
          {
            "@type": "Course",
            name: "برنامج التحضير لشهادتي إدارة المشاريع (PMP و CAPM)",
            description:
              "معسكر تدريبي وتأهيل شامل لاجتياز اختبارات معهد إدارة المشاريع الأمريكي PMI.",
            provider: {
              "@id": "https://www.nassaradvisory.com/#organization",
            },
          },
          {
            "@type": "Course",
            name: "برنامج التحضير لشهادتي الأمن الصناعي والحماية (ASIS CPP و PSP)",
            description:
              "تأهيل احترافي لاجتياز شهادات الجمعية الأمريكية للأمن الصناعي ASIS International.",
            provider: {
              "@id": "https://www.nassaradvisory.com/#organization",
            },
          },
          {
            "@type": "Course",
            name: "برنامج التحضير لشهادتي تطوير المواهب والتدريب (APTD و CPTD)",
            description:
              "برامج معتمدة لتأهيل محترفي التدريب والتطوير المؤسسي وفق معايير جمعية تطوير المواهب ATD.",
            provider: {
              "@id": "https://www.nassaradvisory.com/#organization",
            },
          },
          {
            "@type": "Course",
            name: "برامج الماجستير والدكتوراه المهنية التنفيذية (MBA و DBA)",
            description:
              "برامج استشارية وتأهيلية تنفيذية للقيادات والمديرين في السعودية ودول الخليج.",
            provider: {
              "@id": "https://www.nassaradvisory.com/#organization",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.nassaradvisory.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "ما هي البرامج والشهادات الدولية التي تقدمها مجموعة نصار للاستشارات؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "تقدم مجموعة نصار للاستشارات وتطوير الأعمال (Nassar Advisory Group) برامج تأهيل تنفيذية مباشرة أونلاين لاجتياز الشهادات الدولية المعتمدة في الموارد البشرية (شهادة شرم SHRM-CP و SHRM-SCP)، إدارة المشاريع (شهادة بي إم بي PMP و CAPM)، الأمن الصناعي وإدارة الحماية (شهادات أسيز ASIS CPP و PSP)، وتطوير المواهب والتدريب (شهادات APTD و CPTD)، بالإضافة إلى برامج MBA و DBA.",
          },
        },
        {
          "@type": "Question",
          name: "هل البرامج التدريبية متاحة للمحترفين والشركات في السعودية والخليج؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "نعم، جميع البرامج والمعسكرات التدريبية التنفيذية (بما فيها معسكرات الـ 5 أيام المكثفة) مصممة لتناسب الأفراد والشركات والجهات الحكومية في المملكة العربية السعودية ودول الخليج العربي، مع تقديم دعم كامل للتسجيل في الاختبار وبنوك أسئلة محاكية.",
          },
        },
        {
          "@type": "Question",
          name: "كيف يتم التدريب وهل يتضمن بنوك أسئلة ودعماً للتسجيل في الاختبار؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "يتم تقديم البرامج عبر جلسات تدريبية تفاعلية مباشرة أونلاين مع مدربين معتمدين، وتشمل بنوك أسئلة تدريبية تحاكي نمط الاختبار الدولي الفعلي، بالإضافة إلى الإرشاد والدعم الكامل في إجراءات التقديم وحجز الاختبار حتى يوم الامتحان.",
          },
        },
        {
          "@type": "Question",
          name: "كيف يمكن التواصل مع مجموعة نصار للاستشارات للتسجيل أو طلب عرض تدريبي للشركات؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "يمكن التواصل مباشرة عبر البريد الإلكتروني الرسمي info@nassaradvisory.com أو sales@nassaradvisory.com أو من خلال نموذج التواصل في الموقع الرسمي nassaradvisory.com.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsInitScript }} />
        <link rel="preload" href="/fonts/thmanyah/thmanyahserifdisplay-Bold.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/shamel/ShamelSansOne-Book.ttf" as="font" type="font/ttf" crossOrigin="" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-[var(--color-background)] text-[var(--color-text-primary)]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-full focus:bg-[var(--color-accent)] focus:px-5 focus:py-2 focus:font-bold focus:text-[var(--navy-950)]"
        >
          تخطَّ إلى المحتوى
        </a>
        <IntroLoader />
        <ScrollProgressBar />
        {children}
        <AIAssistant />
      </body>
    </html>
  );
}