import skaleAppIcon from "../../skale-logo/skale-app-icon.png";

export const EMAIL = "joshualara9087@gmail.com";

export interface Project {
  title: string;
  description: string;
  image: { src: string; width: number; height: number };
  url: string;
}

export const PROJECTS: Project[] = [
  {
    title: "Havana Heating and Air",
    description: "A lead-generation website for a San Diego HVAC company.",
    image: { src: "/havana-heating-air.webp", width: 1600, height: 900 },
    url: "https://www.havanaheatingandair.com/",
  },
  {
    title: "SKALE",
    description: "A community platform for engineering students at California State University San Marcos.",
    image: { src: "/skalev2.webp", width: 1600, height: 828 },
    url: "https://skale-csusm.netlify.app/",
  },
  {
    title: "Project Xplain",
    description: "An AI-powered app that makes X-ray images easier to understand.",
    image: { src: "/project-xplain.webp", width: 1600, height: 1000 },
    url: "https://github.com/creativeelectron",
  },
  {
    title: "JL Auto Detail",
    description: "A service and lead-generation website for a local auto detailer.",
    image: { src: "/jlautodetail.webp", width: 1600, height: 889 },
    url: "https://www.jlautodetail.com/",
  },
  {
    title: "Google Developer Student Club",
    description: "A software community for students at California State University San Marcos.",
    image: { src: "/gdsc.webp", width: 1600, height: 906 },
    url: "https://github.com/csusmGDSC",
  },
  {
    title: "Melo Music Streaming",
    description: "A music streaming app for discovering and playing music.",
    image: { src: "/melo.webp", width: 1600, height: 881 },
    url: "https://github.com/melosong-music/frontend",
  },
];

export interface TimelineEntry {
  title: string;
  org: string;
  period: string;
  location?: string;
  logo?: string;
  logoAppearance?: "brand" | "monochrome";
}

export const EXPERIENCE: TimelineEntry[] = [
  {
    title: "Software Engineer I",
    org: "Honeywell Aerospace",
    logo: "/honeywell-logo.png",
    location: "Phoenix, AZ",
    period: "July 2026 — Present",
  },
  {
    title: "Software Engineer Intern",
    org: "Honeywell Aerospace",
    logo: "/honeywell-logo.png",
    location: "Clearwater, FL",
    period: "June 2025 — August 2025",
  },
  {
    title: "Software Engineer Intern",
    org: "Millennium Health",
    logo:
      "https://www.millenniumhealth.com/wp-content/uploads/2026/12/LC-MH-website-logo-300x40.png",
    location: "San Diego, CA",
    period: "June 2024 — August 2024",
  },
];

export const LEADERSHIP: TimelineEntry[] = [
  {
    title: "Founder",
    org: "Student Knowledge and Applied Learning in Engineering",
    logo: skaleAppIcon,
    period: "2024 — 2026",
  },
  {
    title: "Vice President",
    org: "Society of Hispanic Professional Engineers",
    logo: "/shpe-mark.png",
    logoAppearance: "brand",
    period: "2023 — 2026",
  },
];

// The status board under the hero cards, by Phoenix time. `until` is the hour the line stops showing.
// Each line fits 16 characters.
export const WEEKDAY_STATUS = [
  { until: 6, text: "ASLEEP" },
  { until: 7, text: "WAKING UP" },
  { until: 8, text: "DAILY OATMEAL" },
  { until: 12, text: "DEEP IN A PR" },
  { until: 13, text: "CHICKEN AND RICE" },
  { until: 15, text: "DEEP IN A PR" },
  { until: 16, text: "OFF THE CLOCK" },
  { until: 17, text: "AT THE GYM" },
  { until: 18, text: "DINNER TIME" },
  { until: 20, text: "VIBE CODING" },
  { until: 22, text: "BED TIME SOON" },
  { until: 24, text: "ASLEEP" },
];

export const WEEKEND_STATUS = [
  { until: 9, text: "ASLEEP" },
  { until: 10, text: "WAKING UP" },
  { until: 13, text: "VIBE CODING" },
  { until: 16, text: "PLAYING WARZONE" },
  { until: 19, text: "VIBE CODING" },
  { until: 22, text: "PLAYING WARZONE" },
  { until: 24, text: "ASLEEP" },
];

export const SKILLS = [
  "React",
  "TypeScript",
  "Next.js",
  "Python",
  "Go",
  "AWS",
];

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export const SOCIALS: SocialLink[] = [
  {
    label: "LinkedIn",
    handle: "@joshlaraa",
    url: "https://www.linkedin.com/in/josh-laraa/",
  },
  {
    label: "GitHub",
    handle: "@joshlaraa",
    url: "https://github.com/joshlaraa",
  },
  {
    label: "Resume",
    handle: "2026 Version",
    url: "/JoshLaraResume.pdf",
  },
];
