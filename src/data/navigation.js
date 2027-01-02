import {BookOpen,GraduationCap,ClipboardCheck,Lightbulb,} from "lucide-react";

export const menuItems = [
  {
  title: "Home",
  path: "/",
},
 {
  title: "About Us",
  children: [
    { title: "About School", path: "/about-school" },
    { title: "Vision & Mission", path: "/vision-mission" },
    { title: "Management", path: "/management" },
    { title: "Principal's Message", path: "/principal-message" },
    { title: "Chairman's Message", path: "/chairman-message" },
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
// ------------------------------------
export const events = [
    {

        title: "Kannanda Rajyotsava",
        description: "Marketing kannada formation with pride and joy.",
    },
    {

        title: "Science Exhibition",
        description: "Explore creativity, innovation and scientific ideas.",
    },
    {

        title: "Annual Day Celebration",
        description: "A memorable celebration of student talents.",
    },
    {

        title: "Cultural Fest",
        description: "Showcasing the talents and creativity of our students.",
    },
];