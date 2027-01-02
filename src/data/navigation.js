import {
  BookOpen,
  GraduationCap,
  ClipboardCheck,
  Lightbulb,
} from "lucide-react";
export const menuItems = [
  {
  title: "Home",
  path: "/",
},
  {
    title: "About Us",
    children: [
      "About School",
      "Vision & Mission",
      "Management",
      "Principal's Message",
      "Chairman'message",
    ],
  },
  {
    title: "Academics",
    children: [
     "curiculam & subjects",
     "Academics calender",
     "Examinations",
     "Learning Resources"
    ],
  },
  {
    title: "Admission",
    children: [
      
    ],
  },
  {
    title: "Campus Life",
    children: [
     "Club and Activities",
     "student & School Achievments/Award"
    ],
  },
  {
    title: "Facilities",
    children: [
      "Classrooms & Library",
      "Labs and Computer room",
      "Transport & Safety",
      "Play ground & Medical"
    ],
  },
  {
    title: "News and Events",
    children: [
      "School News",
      " Events Calender",
      "Parents Portal",
      "Photos & vedio Gallery",
    ],
  },
  {
  title: "Contact Us",
  path: "/contact",
},
  {
  title: "Why Us",
  path: "/whyUs",
},
];
// ----------------------------------------------
export const academicFeatures = [
    {
    number: "01",
    title: "Structured Curriculum",
    description: "...",
    color: "bg-blue-600",
    accent: "#2563EB",
    icon: BookOpen,
},
{
    number: "02",
    title: "Engaging Learning",
    description: "...",
    color: "bg-orange-500",
    accent: "#F97316",
    icon: GraduationCap,
},
{
    number: "03",
    title: "Continuous Assessment",
    description: "...",
    color: "bg-emerald-600",
    accent: "#4169A1",
    icon: ClipboardCheck,
},
{
    number: "04",
    title: "Confident Learners",
    description: "...",
    color: "bg-purple-600",
    accent: "#9333EA",
    icon: Lightbulb,
},]