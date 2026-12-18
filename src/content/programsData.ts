import type { Locale } from "@/lib/i18n";

export interface ProgramCard {
  slug: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  badge: string;
  category: string;
  categoryAr: string;
  route: string;
  pdfBrochure: string;
  price: string;
  priceAr: string;
  isNew?: boolean;
}

export interface ProgramCategory {
  id: string;
  name: string;
  nameAr: string;
  programs: ProgramCard[];
}

export const programsCategories: ProgramCategory[] = [
  {
    id: "project-management",
    name: "Project Management",
    nameAr: "إدارة المشاريع",
    programs: [
      {
        slug: "pmp",
        title: "PMP®",
        titleAr: "PMP®",
        description: "Project Management Professional for experienced leaders and managers.",
        descriptionAr: "إدارة مشروعات احترافية للقادة والمديرين ذوي الخبرة.",
        badge: "PMP",
        category: "Project Management",
        categoryAr: "إدارة المشاريع",
        route: "/programs/pmp",
        pdfBrochure: "/brochures/pmi-pm-pmp.pdf",
        price: "3,400 SAR",
        priceAr: "3,400 ريال",
      },
      {
        slug: "capm",
        title: "CAPM®",
        titleAr: "CAPM®",
        description: "Certified Associate in Project Management for emerging project professionals.",
        descriptionAr: "مساعد إدارة مشروعات معتمد للمهنيين الناشئين في إدارة المشروعات.",
        badge: "CAPM",
        category: "Project Management",
        categoryAr: "إدارة المشاريع",
        route: "/programs/capm",
        pdfBrochure: "/brochures/pmi-pm-capm.pdf",
        price: "2,500 SAR",
        priceAr: "2,500 ريال",
      },
    ],
  },
  {
    id: "human-resources",
    name: "Human Resources",
    nameAr: "الموارد البشرية",
    programs: [
      {
        slug: "shrm-cp",
        title: "SHRM-CP®",
        titleAr: "SHRM-CP®",
        description: "Certified Professional - HR core standards and leadership readiness.",
        descriptionAr: "محترف معتمد - معايير الموارد البشرية الأساسية والاستعداد القيادي.",
        badge: "SHRM-CP",
        category: "Human Resources",
        categoryAr: "الموارد البشرية",
        route: "/programs/shrm-cp",
        pdfBrochure: "/brochures/shrm-hr-shrm-cp.pdf",
        price: "8,900 SAR",
        priceAr: "8,900 ريال",
      },
      {
        slug: "shrm-scp",
        title: "SHRM-SCP®",
        titleAr: "SHRM-SCP®",
        description: "Senior Certified Professional - Advanced HR strategy and talent leadership.",
        descriptionAr: "محترف أول معتمد - استراتيجية موارد بشرية متقدمة وقيادة المواهب.",
        badge: "SHRM-SCP",
        category: "Human Resources",
        categoryAr: "الموارد البشرية",
        route: "/programs/shrm-scp",
        pdfBrochure: "/brochures/shrm-hr-shrm-scp.pdf",
        price: "8,900 SAR",
        priceAr: "8,900 ريال",
      },
      {
        slug: "cipd-level3",
        title: "CIPD Level 3 Foundation Certificate",
        titleAr: "CIPD المستوى 3 - الشهادة التأسيسية",
        description: "Foundation Certificate in People Practice — entry-level HR qualification.",
        descriptionAr: "الشهادة التأسيسية في ممارسات الموارد البشرية — اعتماد مبتدئ في الموارد البشرية.",
        badge: "CIPD Level 3",
        category: "Human Resources",
        categoryAr: "الموارد البشرية",
        route: "/programs/cipd-level-3",
        pdfBrochure: "/brochures/cipd-hr-cipd-level3.pdf",
        price: "12,000 SAR",
        priceAr: "12,000 ريال",
        isNew: true,
      },
      {
        slug: "cipd-level5",
        title: "CIPD Level 5 Associate Diploma",
        titleAr: "CIPD المستوى 5 - الدبلوم المساعد",
        description: "Associate Diploma in People Management / Organisational L&D — mid-level HR qualification.",
        descriptionAr: "دبلوم مساعد في إدارة الأفراد / تطوير المنظمة والتعلم — اعتماد متوسط في الموارد البشرية.",
        badge: "CIPD Level 5",
        category: "Human Resources",
        categoryAr: "الموارد البشرية",
        route: "/programs/cipd-level-5",
        pdfBrochure: "/brochures/cipd-hr-cipd-level5.pdf",
        price: "16,000 SAR",
        priceAr: "16,000 ريال",
        isNew: true,
      },
      {
        slug: "cipd-level7",
        title: "CIPD Level 7 Advanced Diploma",
        titleAr: "CIPD المستوى 7 - الدبلوم المتقدم",
        description: "Advanced Diploma in Strategic People Management / Strategic L&D — senior HR leadership qualification.",
        descriptionAr: "دبلوم متقدم في إدارة الأفراد الاستراتيجية / تطوير التعلم الاستراتيجي — اعتماد قيادي في الموارد البشرية.",
        badge: "CIPD Level 7",
        category: "Human Resources",
        categoryAr: "الموارد البشرية",
        route: "/programs/cipd-level-7",
        pdfBrochure: "/brochures/cipd-hr-cipd-level7.pdf",
        price: "28,000 SAR",
        priceAr: "28,000 ريال",
        isNew: true,
      },
    ],
  },
  {
    id: "talent-development",
    name: "Talent Development & Training",
    nameAr: "تطوير المواهب والتدريب",
    programs: [
      {
        slug: "aptd",
        title: "APTD®",
        titleAr: "APTD®",
        description: "Associate Professional in Talent Development — Foundational L&D certification.",
        descriptionAr: "محترف مساعد في تطوير المواهب — اعتماد أساسي في التدريب والتطوير.",
        badge: "APTD",
        category: "Talent Development & Training",
        categoryAr: "تطوير المواهب والتدريب",
        route: "/programs/aptd",
        pdfBrochure: "/brochures/atd-td-aptd.pdf",
        price: "6,999 SAR",
        priceAr: "6,999 ريال",
        isNew: true,
      },
      {
        slug: "cptd",
        title: "CPTD®",
        titleAr: "CPTD®",
        description: "Certified Professional in Talent Development — Advanced L&D certification for experienced professionals.",
        descriptionAr: "محترف معتمد في تطوير المواهب — اعتماد متقدم في التدريب والتطوير للمحترفين ذوي الخبرة.",
        badge: "CPTD",
        category: "Talent Development & Training",
        categoryAr: "تطوير المواهب والتدريب",
        route: "/programs/cptd",
        pdfBrochure: "/brochures/atd-td-cptd.pdf",
        price: "10,000 SAR",
        priceAr: "10,000 ريال",
        isNew: true,
      },
    ],
  },
  {
    id: "physical-security",
    name: "Physical & Industrial Security",
    nameAr: "الأمن المادي والصناعي",
    programs: [
      {
        slug: "psp",
        title: "ASIS PSP®",
        titleAr: "ASIS PSP®",
        description: "Physical Security Professional - Protection and risk reduction systems.",
        descriptionAr: "محترف الأمن المادي - أنظمة الحماية والحد من المخاطر.",
        badge: "PSP",
        category: "Physical & Industrial Security",
        categoryAr: "الأمن المادي والصناعي",
        route: "/programs/asis-psp",
        pdfBrochure: "/brochures/asis-security-psp.pdf",
        price: "5,500 SAR",
        priceAr: "5,500 ريال",
      },
      {
        slug: "cpp",
        title: "ASIS CPP®",
        titleAr: "ASIS CPP®",
        description: "Certified Protection Professional - Advanced workplace safety leadership.",
        descriptionAr: "محترف الحماية المعتمد - قيادة متقدمة في السلامة المهنية.",
        badge: "CPP",
        category: "Physical & Industrial Security",
        categoryAr: "الأمن المادي والصناعي",
        route: "/programs/asis-cpp",
        pdfBrochure: "/brochures/asis-security-cpp.pdf",
        price: "6,900 SAR",
        priceAr: "6,900 ريال",
      },
    ],
  },
  {
    id: "executive-programs",
    name: "Executive Programs",
    nameAr: "البرامج المهنية والتنفيذية",
    programs: [
      {
        slug: "professional-masters",
        title: "Professional Master's (MBA)",
        titleAr: "الماجستير المهني (MBA)",
        description: "Executive professional Master's from Edinburgh College UK. 300 hours, 20 specializations, Apostille.",
        descriptionAr: "ماجستير تنفيذي مهني من كلية إدنبرة البريطانية. 300 ساعة، 20 تخصصاً، أبوستيل.",
        badge: "Professional Master's",
        category: "Executive Programs",
        categoryAr: "البرامج المهنية والتنفيذية",
        route: "/programs/professional-masters",
        pdfBrochure: "/brochures/postgraduate-masters.pdf",
        price: "6,000 SAR",
        priceAr: "6,000 ريال",
        isNew: true,
      },
      {
        slug: "professional-doctorate",
        title: "Professional Doctorate (DBA)",
        titleAr: "الدكتوراه المهنية (DBA)",
        description: "Executive professional Doctorate from Edinburgh College UK. Flexible 6-12 months, 8 specializations, Apostille.",
        descriptionAr: "دكتوراه مهنية تنفيذية من كلية إدنبرة البريطانية. مسار مرن 6-12 شهر، 8 تخصصات، أبوستيل.",
        badge: "Professional Doctorate",
        category: "Executive Programs",
        categoryAr: "البرامج المهنية والتنفيذية",
        route: "/programs/professional-doctorate",
        pdfBrochure: "/brochures/postgraduate-postgraduate-core.pdf",
        price: "10,000 SAR",
        priceAr: "10,000 ريال",
        isNew: true,
      },
    ],
  },
];

export function getAllPrograms(): ProgramCard[] {
  return programsCategories.flatMap((cat) => cat.programs);
}

export function getProgramBySlug(slug: string): ProgramCard | undefined {
  return getAllPrograms().find((p) => p.slug === slug);
}

export function getCategoryNames(locale: Locale): string[] {
  return programsCategories.map((cat) => (locale === "ar" ? cat.nameAr : cat.name));
}

export function getCategoryIds(): string[] {
  return programsCategories.map((cat) => cat.id);
}