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

export interface Album {
  title: string;
  artist: string;
  cover: string;
  track: string;
  /** Apple Music 30-second preview. */
  preview: string;
  url: string;
  /** Colors of the sleeve's edge in the stack, picked from the cover. */
  spine: { background: string; text: string };
}

export const ALBUMS: Album[] = [
  {
    title: "The Last Wun",
    artist: "Gunna",
    cover: "/albums/the-last-wun.jpg",
    spine: { background: "#2f4a4c", text: "#ffffff" },
    track: "many nights",
    preview:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/04/4d/d1/044dd19d-a17a-9391-4da1-0308f7e6b374/mzaf_17003047676883616676.plus.aac.p.m4a",
    url: "https://music.apple.com/us/album/the-last-wun/1831834622",
  },
  {
    title: "ICEMAN",
    artist: "Drake",
    cover: "/albums/iceman.jpg",
    spine: { background: "#d8e8f0", text: "#111113" },
    track: "Make Them Cry",
    preview:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/17/6c/29/176c29b4-2bfc-e79a-8e9e-a066d8928f8c/mzaf_1568051961098312212.plus.aac.p.m4a",
    url: "https://music.apple.com/us/album/iceman/6769649287",
  },
  {
    title: "DINASTÍA",
    artist: "Peso Pluma & Tito Double P",
    cover: "/albums/dinastia.jpg",
    spine: { background: "#4a4a4d", text: "#ffffff" },
    track: "intro",
    preview:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/36/3a/36/363a3627-22d2-e885-5be3-af7b42b1e65c/mzaf_2497279983370179619.plus.aac.p.m4a",
    url: "https://music.apple.com/us/album/dinast%C3%ADa/1861942827",
  },
  {
    title: "ALL ROADS LEAD HOME",
    artist: "Central Cee",
    cover: "/albums/all-roads-lead-home.jpg",
    spine: { background: "#9a5b1e", text: "#ffffff" },
    track: "ICEMAN FREESTYLE",
    preview:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/80/f5/1d/80f51d7e-6590-5b08-965e-1523a5d24074/mzaf_12195523703554347440.plus.aac.p.m4a",
    url: "https://music.apple.com/us/album/all-roads-lead-home/1893138702",
  },
  {
    title: "The Last",
    artist: "Aventura",
    cover: "/albums/the-last.jpg",
    spine: { background: "#1f5147", text: "#ffffff" },
    track: "Por un Segundo",
    preview:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2c/02/98/2c0298ad-6efa-3aa1-33fd-18a6305d9bd3/mzaf_15431237568134241620.plus.aac.p.m4a",
    url: "https://music.apple.com/us/album/the-last/314891159",
  },
  {
    title: "Forever 23",
    artist: "JayDaYoungan",
    cover: "/albums/forever-23.jpg",
    spine: { background: "#1c1c20", text: "#ffffff" },
    track: "Purge",
    preview:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0f/22/1e/0f221e4e-5db3-e3b0-2c62-2e9f9ec53830/mzaf_18201335506214213760.plus.aac.p.m4a",
    url: "https://music.apple.com/us/album/forever-23/1442972958",
  },
];

// Empty spots shown after the albums, saved for future picks.
export const OPEN_SLEEVES = 0;
