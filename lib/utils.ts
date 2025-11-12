import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const projectsData = [
  {
    id: 1,
    title: "SkillsYard",
    image: "/images/SkillsYard.png",
    video: "/videos/skillsYard.mp4",
    description: "Modern educational platform with interactive graphics tools designed to empower learning and boost creativity for students and professionals.",
    link: "https://skillsyard.com/",
    gradient: "from-[#1a0b2e] via-[#2d1b4e] to-[#134e4a]",
    borderColor: "border-purple-500/30",
    hoverShadow: "hover:shadow-purple-400/50",
    beamFrom: "#a855f7",
    beamTo: "#06b6d4",
    beamFrom2: "#06b6d4",
    beamTo2: "#a855f7"
  },
  {
    id: 2,
    title: "WoodsPicker",
    image: "/images/woodspicker.png",
    video: "/videos/hotel.mp4",
    description: "Hotel booking platform with room management, real time availability, and a seamless booking interface built with React.js.",
    link: "https://woodspicker.com/",
    gradient: "from-[#0a2e2a] via-[#0d3d38] to-[#115550]",
    borderColor: "border-teal-600/30",
    hoverShadow: "hover:shadow-teal-400/50",
    beamFrom: "#14b8a6",
    beamTo: "#0d9488",
    beamFrom2: "#0d9488",
    beamTo2: "#14b8a6"
  },
  {
    id: 3,
    title: "Integro",
    image: "/images/integro.png",
    video: "/videos/integro.mp4",
    description: "Intgro is a modern React.js portfolio dashboard with interactive charts for visualizing data and tracking insights effortlessly.",
    link: "https://intgro.vercel.app/",
    gradient: "from-purple-900/20 to-pink-900/20",
    borderColor: "border-white/20",
    hoverShadow: "hover:shadow-pink-400/50",
    beamFrom: "#d946ef",
    beamTo: "#a855f7",
    beamFrom2: "#a855f7",
    beamTo2: "#d946ef"
  },
  {
    id: 4,
    title: "Tripo Games Clone",
    image: "/images/tripo.png",
    video: "/videos/tripo.mp4",
    description: "Tripo Games is a React.js games portal showcasing playable web games with an interactive UI and instant-play experience.",
    link: "https://tripo-games-7pz34zpmq-surajs-projects-39b86542.vercel.app/",
    gradient: "from-orange-900/20 to-yellow-900/20",
    borderColor: "border-white/20",
    hoverShadow: "hover:shadow-[#f4a825]",
    beamFrom: "#f59e0b",
    beamTo: "#fbbf24",
    beamFrom2: "#fbbf24",
    beamTo2: "#f59e0b"
  },
  {
    id: 5,
    title: "Timepluse Clone",
    image: "/images/TimePluse.png",
    video: "/videos/timePulse.mp4",
    description: "Timepluse Watch A sleek React.js web app for watch tracking and analytics Project, helping you monitor timepieces, trends and insights with ease.",
    link: "https://trackmate-watch-ev2ybbbov-surajs-projects-39b86542.vercel.app/",
    gradient: "from-pink-900/20 to-violet-900/20",
    borderColor: "border-white/20",
    hoverShadow: "hover:shadow-[#8b5cf6]",
    beamFrom: "#ec4899",
    beamTo: "#8b5cf6",
    beamFrom2: "#8b5cf6",
    beamTo2: "#ec4899"
  },
  {
    id: 6,
    title: "School Website",
    image: "/images/Schoolwebsite.png",
    video: "/videos/school.mp4",
    description: "A responsive React.js website for schools, featuring student management, class updates, and an easy-to-use interface.",
    link: "#",
    gradient: "from-[#0f0a1e] via-[#1a0b3e] to-[#2d1154]",
    borderColor: "border-indigo-500/30",
    hoverShadow: "hover:shadow-purple-500/50",
    beamFrom: "#6366f1",
    beamTo: "#a855f7",
    beamFrom2: "#a855f7",
    beamTo2: "#6366f1"
  }


];
