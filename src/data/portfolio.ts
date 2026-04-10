import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiDocker,
  SiGit,
  SiPostgresql,
  SiMongodb,
  SiLaravel,
  SiPhp,
  SiVuedotjs,
  SiMysql,
  SiRedis,
  SiJavascript,
  SiGraphql,
  SiRabbitmq,
  SiApachekafka,
  SiCodeigniter,
  SiCakephp,
  SiJquery,
  SiCss,
  SiHtml5,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "AI", href: "#ai" },
  { label: "Contact", href: "#contact" },
];

export const skillCategories = [
  {
    title: "Back-End",
    skills: [
      { name: "PHP", icon: SiPhp, color: "#777BB4" },
      { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
      { name: "CodeIgniter", icon: SiCodeigniter, color: "#EF4223" },
      { name: "CakePHP", icon: SiCakephp, color: "#D33C43" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    ],
  },
  {
    title: "Front-End",
    skills: [
      { name: "Vue.js", icon: SiVuedotjs, color: "#4FC08D" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Next.js", icon: SiNextdotjs, color: "#94a3b8" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "jQuery", icon: SiJquery, color: "#0769AD" },
    ],
  },
  {
    title: "Database & Cache",
    skills: [
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Redis", icon: SiRedis, color: "#DC382D" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    ],
  },
  {
    title: "DevOps & APIs",
    skills: [
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "AWS", icon: FaAws, color: "#FF9900" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GraphQL", icon: SiGraphql, color: "#E10098" },
      { name: "RabbitMQ", icon: SiRabbitmq, color: "#FF6600" },
      { name: "Kafka", icon: SiApachekafka, color: "#64b5f6" },
    ],
  },
];

export const projects = [
  {
    title: "Human Firewall",
    subtitle: "Cybersecurity Awareness Platform",
    description:
      "A SaaS-based cybersecurity awareness platform. Contributing to feature development, bug fixes, and deployment processes across user training, reporting, and admin management modules.",
    tags: ["Vue.js", "Laravel", "MySQL", "SaaS"],
    link: "https://humanfirewall.io",
    color: "#6d28d9",
  },
  {
    title: "Hertz Car Rental",
    subtitle: "CakePHP to Laravel Revamp",
    description:
      "Led the full revamp of the existing CakePHP-based car rental booking system to Laravel — including database restructuring, data migration, and SEO-friendly page rebuilds with performance optimizations.",
    tags: ["Laravel", "CakePHP", "MySQL", "REST API"],
    link: "https://www.hertz.com",
    color: "#eab308",
  },
  {
    title: "Thrifty & Dollar",
    subtitle: "Car Rental Platforms",
    description:
      "Worked on booking management features — vehicle selection, reservations, and location-based modules across two regional car rental platforms serving international customers.",
    tags: ["Laravel", "MySQL", "REST API"],
    link: "https://www.thrifty.fr",
    color: "#06b6d4",
  },
  {
    title: "JobMGT CRM",
    subtitle: "SaaS for Promotional Distributors",
    description:
      "SaaS-based CRM for promotional product distributors. Built purchase order processing, artwork approval workflows, and delivery date tracking — all managed within a single platform.",
    tags: ["CodeIgniter", "MySQL", "SaaS", "CRM"],
    link: "https://jobmgtcrm.com",
    color: "#22c55e",
  },
  {
    title: "Perfex CRM Modules",
    subtitle: "Custom Module Development",
    description:
      "Developed multiple client-specific modules for Perfex CRM following its hook-based architecture — building independent modules that integrate without modifying core code.",
    tags: ["CodeIgniter", "PHP", "MySQL", "Hooks"],
    color: "#f97316",
  },
];

export const experiences = [
  {
    role: "Senior Software Developer",
    company: "Infosec Ventures",
    location: "Gurugram",
    period: "Sep 2024 - Present",
    description:
      "Working on humanfirewall.io — a SaaS-based cybersecurity awareness platform using Vue.js and Laravel.",
    highlights: [
      "Feature development across training, reporting & admin modules",
      "Production bug fixes with root cause analysis",
      "Deployment processes & environment-level issue resolution",
      "Agile sprints, code reviews & technical discussions",
    ],
  },
  {
    role: "Senior Software Developer",
    company: "Envigo Ltd.",
    location: "Gurugram",
    period: "Mar 2023 - Aug 2024",
    description:
      "Worked on SaaS-based car rental products (Hertz, Thrifty, Dollar) — booking management systems handling reservations and customer workflows.",
    highlights: [
      "Led full CakePHP to Laravel revamp for Hertz with zero data loss",
      "Rebuilt front-end with SEO-friendly structure & optimized performance",
      "Developed RESTful APIs with booking engines & payment integrations",
      "Managed deployments across regional environments",
    ],
  },
  {
    role: "Senior Software Developer",
    company: "Zonvoir Technology Pvt. Ltd.",
    location: "Lucknow",
    period: "Apr 2021 - Mar 2023",
    description:
      "Senior Developer on SaaS-based products — handling full-cycle development from requirements to delivery.",
    highlights: [
      "Core developer on JobMGT CRM (SaaS for promotional distributors)",
      "Custom module development for Perfex CRM using hook architecture",
      "Direct client handling — requirements, estimation & delivery",
      "End-to-end task management from scoping to post-delivery support",
    ],
  },
  {
    role: "Software Developer",
    company: "Animation Media IT Solutions",
    location: "Lucknow",
    period: "Jan 2019 - Mar 2021",
    description:
      "Grew from a fresh graduate into a key contributor, delivering multiple client-facing web applications.",
    highlights: [
      "Delivered 5+ client projects using PHP, Laravel & MySQL",
      "Built dynamic front-end interfaces with JavaScript & jQuery",
      "Collaborated with senior developers and design teams",
      "Participated in client discussions & technical feasibility assessments",
    ],
  },
];

export const aiUseCases = [
  {
    title: "AI-Assisted Development",
    description:
      "Using GitHub Copilot and Cursor AI as daily coding companions — accelerating boilerplate generation, writing complex queries, and scaffolding entire features in minutes instead of hours.",
    icon: "code",
  },
  {
    title: "Prompt Engineering",
    description:
      "Crafting precise prompts for Claude and ChatGPT to generate production-ready code, debug complex issues, and architect solutions — turning AI into a senior pair programmer.",
    icon: "prompt",
  },
  {
    title: "Code Review & Refactoring",
    description:
      "Leveraging AI to perform preliminary code reviews, identify performance bottlenecks, suggest design pattern improvements, and refactor legacy codebases efficiently.",
    icon: "review",
  },
  {
    title: "Task Automation",
    description:
      "Automating repetitive development tasks — from generating boilerplate CRUD operations to writing test cases, documentation, and migration scripts using AI tools.",
    icon: "automation",
  },
];

export const education = [
  {
    degree: "B.Tech (CS/IT)",
    year: "2022",
    institution: "Dr. A.P.J. Abdul Kalam Technical University",
    score: "74%",
  },
  {
    degree: "3-Year Diploma (CSE)",
    year: "2018",
    institution: "Govt. Polytechnic, Rampur (BTEUP)",
    score: "72%",
  },
];
