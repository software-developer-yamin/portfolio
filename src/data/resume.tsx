import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";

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
  { company: "SmartechEdge", location: "Bangladesh", title: "Software Engineer", start: "Apr 2026", end: "Present", description: "Develop enterprise-grade full-stack applications. Design and implement scalable REST APIs, secure backend services, and efficient database solutions. Build high-performance, responsive web applications. Integrate AI-powered features, automation workflows, and third-party services. Collaborate with cross-functional teams from system design to production deployment using modern DevOps practices." },
  { company: "Shothik AI", location: "Bangladesh", title: "Software Engineer", start: "Jun 2024", end: "Mar 2026", description: "Designed and deployed AI-powered production systems using Python, Django, and Django REST Framework. Built and maintained Lasa AI and AI Document Digitization. Implemented scalable REST APIs, AI workflows, and backend optimizations. Delivered Gen-AI features for content generation, summarization, translation, and research automation." },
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
  { title: "AI Document Digitization", description: "Enterprise OCR and AI document processing platform." },
  { title: "Shothik AI", description: "AI-powered educational and productivity platform." },
  { title: "Shatez Platform", description: "Enterprise marketplace platform." },
  { title: "Doclyze AI", description: "AI-powered document analysis platform." },
  { title: "Bhasha Udbodhan", description: "Digital language learning platform." },
  { title: "Salonnz", description: "Cross-platform salon management application." },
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
    "Full-stack software engineer. I build web, mobile and AI-powered platforms that scale.",
  summary:
    "I'm a full-stack software engineer with more than 3 years of professional experience in frontend, backend, cloud and Gen-AI systems. I build production applications and care about clean code, modern architecture and performance. I've worked in startups and in remote international teams. I speak Bengali (native), English (professional), and conversational Hindi and Urdu.",
  avatarUrl: "/me.jpg",
  skills: [
    { name: "TypeScript", icon: Typescript },
    { name: "JavaScript", icon: undefined },
    { name: "Python", icon: Python },
    { name: "Rust", icon: undefined },
    { name: "SQL", icon: undefined },
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Vue.js", icon: undefined },
    { name: "Nuxt.js", icon: undefined },
    { name: "Tailwind CSS", icon: undefined },
    { name: "React Native", icon: undefined },
    { name: "Node.js", icon: Nodejs },
    { name: "NestJS", icon: undefined },
    { name: "Django", icon: undefined },
    { name: "FastAPI", icon: undefined },
    { name: "GraphQL", icon: undefined },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "MongoDB", icon: undefined },
    { name: "Redis", icon: undefined },
    { name: "Qdrant", icon: undefined },
    { name: "LangChain", icon: undefined },
    { name: "LangGraph", icon: undefined },
    { name: "RAG", icon: undefined },
    { name: "MCP", icon: undefined },
    { name: "AWS", icon: undefined },
    { name: "GCP", icon: undefined },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "Terraform", icon: undefined },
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
