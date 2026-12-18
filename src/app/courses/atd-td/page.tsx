import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { coursesData } from "@/content/coursesData";
import GroupedCourseDetail from "@/components/GroupedCourseDetail";

export const metadata: Metadata = {
  title: "APTD® / CPTD® | نـصــار جــروب",
  description: "APTD® and CPTD® talent development certifications from ATD. Live interactive online via Zoom. 48-75 hours. HRDF eligible. Includes quality guarantee and flexible payment.",
  openGraph: {
    title: "APTD® / CPTD® | نـصــار جــروب",
    description: "ATD talent development certifications - live interactive, Arabic & English, HRDF eligible, quality guarantee.",
    type: "website",
    locale: "ar_SA",
  },
};

export default function ATDPage() {
  const course = coursesData.find((item) => item.slug === "atd-td");
  if (!course) notFound();
  return <GroupedCourseDetail course={course} locale="ar" />;
}