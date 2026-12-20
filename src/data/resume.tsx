import { Icons } from "@/components/icons";
import { Download, HomeIcon } from "lucide-react";
import { FaAws, FaDatabase, FaMagnifyingGlass } from "react-icons/fa6";
import {
  SiDjango,
  SiDocker,
  SiFastapi,
  SiGooglecloud,
  SiGraphql,
  SiJavascript,
  SiKubernetes,
  SiLangchain,
  SiLanggraph,
  SiModelcontextprotocol,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiNuxt,
  SiPostgresql,
  SiPython,
  SiQdrant,
  SiReact,
  SiRedis,
  SiRust,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";

type Work = {
  company: string;
  title: string;
  location: string;
  start: string;
  end: string;
  description: string;
  logoUrl?: string;
};

type Education = {
  school: string;
  degree: string;
  start: string;
  end: string;
  href?: string;
  logoUrl?: string;
};

type Project = {
  title: string;
  description: string;
  href?: string;
  dates?: string;
  technologies?: string[];
  links?: { type: string; href: string; icon: React.ReactNode }[];
  image?: string;
  video?: string;
};

const work: Work[] = [
  { company: "SmartechEdge", location: "Bangladesh", title: "Software Engineer", start: "Apr 2026", end: "Present", description: "I build enterprise full-stack applications: scalable REST APIs, secure backend services, efficient databases and fast, responsive web apps. I also add AI features, automation and third-party integrations, and work with cross-functional teams from system design through production deployment." },
  { company: "Shothik AI", location: "Bangladesh", title: "Software Engineer", start: "Jun 2024", end: "Mar 2026", description: "Built and maintained Lasa AI and AI Document Digitization. Designed and deployed AI production systems in Python, Django and Django REST Framework, including scalable REST APIs, AI workflows and backend optimizations. Shipped generative AI features for content generation, summarization, translation and research automation." },
  { company: "Revo Interactive", location: "Bangladesh", title: "Part-Time Software Engineer", start: "Dec 2024", end: "Jan 2025", description: "Built responsive Next.js interfaces and improved application performance. Collaborated with the team under short delivery timelines." },
  { company: "Shatez Inc", location: "Canada", title: "Software Engineer", start: "Sep 2023", end: "Apr 2024", description: "Led development of scalable data platforms using Next.js, Node.js, TypeScript, and PostgreSQL. Optimized database queries, indexing, and caching. Developed serverless backend services using Supabase." },
  { company: "Vicdigit Technologies", location: "India", title: "Software Engineer", start: "2022", end: "2023", description: "Delivered web and mobile applications using Nuxt.js, Vue.js, and React Native. Built salon management platforms and optimized SSR performance." },
  { company: "Dichroic Labs LLP", location: "India", title: "Software Engineer", start: "2021", end: "2022", description: "Developed MERN-based e-commerce platforms. Improved performance and mobile usability." },
];

const education: Education[] = [
  { school: "Govt. Safar Ali College", degree: "BBS in Business Studies", start: "2024", end: "Present" },
  { school: "Govt. Safar Ali College", degree: "HSC in Business Studies", start: "2022", end: "2023" },
];

const projects: Project[] = [
  { title: "Lasa AI", description: "AI-powered assistant platform using LLMs." },
  { title: "AI Document Digitization", description: "Enterprise OCR and AI document processing platform.", href: "https://doc-digitization.shothik.ai/", links: [{ type: "Live", href: "https://doc-digitization.shothik.ai/", icon: <Icons.globe className="size-3" /> }], image: "/projects/ai-document-digitization.jpg" },
  { title: "Shothik AI", description: "AI-powered educational and productivity platform." },
  { title: "Shatez Platform", description: "Enterprise marketplace platform." },
  { title: "Doclyze AI", description: "AI-powered document analysis platform." },
  { title: "Bhasha Udbodhan", description: "Digital language learning platform." },
  { title: "Salonnz", description: "Cross-platform salon management application.", href: "https://play.google.com/store/apps/details?id=com.salonzz.admin.app&hl=en_US", links: [{ type: "Android", href: "https://play.google.com/store/apps/details?id=com.salonzz.admin.app&hl=en_US", icon: <Icons.globe className="size-3" /> }], image: "/projects/salonnz.jpg" },
  { title: "EHS Prints", description: "Printing e-commerce platform." },
  { title: "Live Transcribe", description: "AI-powered speech-to-text platform." },
  { title: "Netlynxs", description: "Cross-platform healthcare application." },
  { title: "My Doctor", description: "Healthcare management platform for doctors, hospitals, diagnostics, ambulances, and medical records." },
  { title: "Georgia Digitization Platform", description: "Enterprise OCR and AI document processing platform." },
  { title: "Georgia Admin Portal", description: "Administrative dashboard with role-based access control and document management." },
  { title: "Subscription Management System", description: "Enterprise subscription and billing platform." },
  { title: "AI Document Search", description: "Semantic search system using embeddings and vector databases." },
  { title: "Meeting Minutes AI", description: "Cross-platform desktop application for AI-assisted meeting transcription." },
];

export const DATA = {
  name: "Yamin",
  initials: "Y",
  url: "https://yamin-portfolio.vercel.app",
  location: "Narayanganj, Bangladesh",
  locationLink: "https://www.google.com/maps/place/narayanganj",
  description:
    "Full-stack software engineer. I build web, mobile and AI products, from the interface to the cloud.",
  summary:
    "I've spent more than 3 years building software across frontend, backend, cloud and generative AI. I've worked in startups and remote international teams, shipping production applications with clean code, modern architecture and an eye on performance.",
  avatarUrl: "/me.jpg",
  skills: [
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "JavaScript", icon: SiJavascript, color: "#E8B900" },
    { name: "Python", icon: SiPython, color: "#3776AB" },
    { name: "Rust", icon: SiRust },
    { name: "SQL", icon: FaDatabase },
    { name: "React", icon: SiReact, color: "#149ECA" },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "Vue.js", icon: SiVuedotjs, color: "#42B883" },
    { name: "Nuxt.js", icon: SiNuxt, color: "#00C16A" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    { name: "React Native", icon: SiReact, color: "#149ECA" },
    { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
    { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
    { name: "Django", icon: SiDjango },
    { name: "FastAPI", icon: SiFastapi, color: "#009688" },
    { name: "GraphQL", icon: SiGraphql, color: "#E10098" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    { name: "Redis", icon: SiRedis, color: "#FF4438" },
    { name: "Qdrant", icon: SiQdrant, color: "#DC244C" },
    { name: "LangChain", icon: SiLangchain },
    { name: "LangGraph", icon: SiLanggraph },
    { name: "RAG", icon: FaMagnifyingGlass },
    { name: "MCP", icon: SiModelcontextprotocol },
    { name: "AWS", icon: FaAws, color: "#FF9900" },
    { name: "GCP", icon: SiGooglecloud, color: "#4285F4" },
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
    { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
    { name: "Terraform", icon: SiTerraform, color: "#844FBA" },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "software.developer.yamin@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/software-developer-yamin",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/developeryamin",
        icon: Icons.linkedin,
        navbar: true,
      },
      resume: {
        name: "Download resume",
        url: "/Yamin_Resume.pdf",
        icon: Download,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:software.developer.yamin@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  work,
  education,
  projects,
} as const;
