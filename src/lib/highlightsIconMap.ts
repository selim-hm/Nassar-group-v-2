import {
  MonitorPlay,
  Award,
  ClipboardCheck,
  BookOpen,
  FileCheck2,
  CalendarCheck,
} from "lucide-react";
import type { ElementType } from "react";

export const highlightsIconMap: Record<string, ElementType> = {
  faculty: MonitorPlay,        // Live Online Training (evening, flexible)
  students: Award,             // Internationally Accredited Instructors
  smallBatch: ClipboardCheck,  // Question Bank +2,000 Questions
  material: BookOpen,          // Digital Study Kit (keep)
  fees: FileCheck2,            // Full Application & Exam Support (was IndianRupee)
  safe: CalendarCheck,         // Ongoing Instructor Follow-up Until Exam Day
};
