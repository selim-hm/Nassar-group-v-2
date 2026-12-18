import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { coursesData } from "@/content/coursesData";
import GroupedCourseDetail from "@/components/GroupedCourseDetail";

export const metadata: Metadata = {
  title: "CIPD Level 3 / 5 / 7 | نـصــار جــروب",
  description: "CIPD Level 3, 5, 7 HR qualifications from CIPD-UK. Fully online, assignment-based assessment. Level 3 in Arabic, Levels 5 & 7 in English. HRDF eligible. Includes membership fees.",
  openGraph: {
    title: "CIPD Level 3 / 5 / 7 | نـصــار جــروب",
    description: "CIPD HR qualifications - 3 levels, fully online, assignments only, HRDF eligible, UK approved centers.",
    type: "website",
    locale: "ar_SA",
  },
};

export default function CIPDPage() {
  const course = coursesData.find((item) => item.slug === "cipd-hr");
  if (!course) notFound();
  return <GroupedCourseDetail course={course} locale="ar" />;
}