import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { coursesData } from "@/content/coursesData";
import GroupedCourseDetail from "@/components/GroupedCourseDetail";

export const metadata: Metadata = {
  title: "Professional Master's & Doctorate (MBA & DBA) | نـصــار جــروب",
  description: "Professional MBA and DBA from Edinburgh College UK. Live online via Zoom. 20 MBA specializations, 8 DBA specializations. Apostille certification, free shipping. Not academic degree equivalency.",
  openGraph: {
    title: "Professional Master's & Doctorate (MBA & DBA) | نـصــار جــروب",
    description: "Edinburgh College UK executive programs - MBA 300hrs/20 specs, DBA flexible 6-12mo/8 specs, Apostille, free shipping.",
    type: "website",
    locale: "ar_SA",
  },
};

export default function PostgraduatePage() {
  const course = coursesData.find((item) => item.slug === "postgraduate");
  if (!course) notFound();
  return <GroupedCourseDetail course={course} locale="ar" />;
}