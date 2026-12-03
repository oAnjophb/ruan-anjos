import { Sprout, type LucideIcon } from "lucide-react";
import iconGuiaDeCampo from "../assets/icon-guiadecampo.png";

export type Achievement = {
  icon: string;
  year: string;
  title: string;
  quote: string;
};

export type Project = {
  logoProject: LucideIcon | string;
  workTime: string;
  field: string;
  description: string;
  linkProject?: string;
};

export const TYPED_STRINGS: string[] = [
  "Turning complex problems into crystal-clear code.",
  "Full Stack Developer & Clean Architecture.",
  "Building slick web solutions with solid engineering.",
  "Software Engineer | Clean Architecture | TDD.",
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    icon: "solar:cup-star-bold-duotone",
    year: "2024",
    title: "Where It All Started",
    quote:
      "I kicked off my tech journey by joining the first-ever Computer Systems batch at UESPI. That was the spark that pushed me to go all-in on Programming Logic and Object-Oriented Programming (OOP).",
  },
  {
    icon: "solar:cpu-bolt-bold-duotone",
    year: "November 2025 - November 2026",
    title: "Breaking Into the Industry",
    quote:
      "A major turning point: officially landing my gig as a Software Engineering Intern - Requirements Analyst. This is where I got my hands dirty applying BPMN & UML, tackling robust requirement breakdowns and business rules head-on.",
  },
];

export const PROJECTS: Project[] = [
  {
    logoProject: Sprout,
    workTime: "MAY/2026 - JUN/2026 ",
    field: "Software Engenieer",
    description:
      "An interactive web platform to catalog and modernize the management of Piauí's traditional and heirloom seed collections, connecting the community with the technical team to help preserve the region's agricultural heritage.",
    linkProject: "https://casas-de-sementes.vercel.app",
  },
  {
    logoProject: iconGuiaDeCampo,
    workTime: "MAR/2026 - CURRENT ",
    field: "Software Engenieer - TCC",
    description:
      "An offline-first web app that downloads the pre-cataloged plant species collection into the browser's cache, so field researchers can scan and read plant QR Codes deep in the forest even with no internet connection.",
    linkProject: "https://www.guiadecampocpbot.com/",
  },
];

export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    icon: "mdi:instagram",
    label: "Instagram",
    href: "https://www.instagram.com/oanjo_/",
  },
  {
    icon: "mdi:linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ruan-anjos-0b95712b3/",
  },
  { icon: "mdi:github", label: "GitHub", href: "https://github.com/AnjosR" },
];

export const QUOTES: string[] = [
  '"The only way to do great work is to love what you do." — Steve Jobs',
  '"You can\'t connect the dots looking forward; you can only connect them looking backward. So you have to trust that the dots will somehow connect in the future." — Steve Jobs',
];
