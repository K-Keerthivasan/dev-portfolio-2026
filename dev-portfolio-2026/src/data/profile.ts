export type SocialLink = {
  label: string;
  href: string;
};

/**
 * All new work is booked through K2 Digital Media, so every "hire me" and
 * "contact" control on the site points here instead of a personal inbox.
 */
export const K2_CONTACT_URL = "https://www.k2digitalmedia.ca/contact";
export const K2_QUOTE_URL = "https://www.k2digitalmedia.ca/quote";
export const K2_LINKS_URL = "https://www.k2digitalmedia.ca/links";

export const profile = {
  name: "Keerthivasan",
  roles: [
    "AI Developer",
    "AI Coder",
    "Backend Developer",
    "Integration Engineer",
    "Automation Builder",
  ],
  shortBio:
    "AI and backend developer building local-first AI tools, automation pipelines, and full-stack web products, from truth-guarded LLM generators and self-hosted content studios to Next.js applications on Supabase.",
  /** Photo shown on About. Swap the file in /public and update this path. */
  photo: {
    src: "/about-portrait.jpg",
    alt: "Keerthivasan",
    /** Crop focus, so a square frame keeps the face centred rather than the torso. */
    objectPosition: "center 22%",
  },
  location: "Canada",
  email: "kkvasan99@gmail.com",
  phone: "226-977-6398",
  socials: [
    { label: "GitHub", href: "https://github.com/K-Keerthivasan" },
    { label: "LinkedIn", href: "https://linkedin.com/in/kkvasan/" },
    { label: "Website", href: "https://k2digitalmedia.ca/" },
  ],
  stats: [
    { label: "Projects shipped", value: "35+" },
    { label: "Years building", value: "4" },
    { label: "AI tools built", value: "4" },
  ],
};

export const resume = {
  experience: [
    {
      role: "Freelance Web Developer",
      company: "K2DigitalMedia",
      time: "2023 - Present",
      summary:
        "Built modern web apps with Next.js, TypeScript, Node.js, and Firebase/Supabase; delivered custom WordPress sites; integrated third-party APIs and managed end-to-end client delivery.",
    },
    {
      role: "Associate Developer",
      company: "Certify Technologies",
      time: "Nov 2021 - Jul 2023",
      summary:
        "Built data integration pipelines and connected dashboards to backend services; maintained SQL/MongoDB/Firebase; shipped React/TypeScript UI and supported production releases.",
    },
    {
      role: "Research Assistant",
      company: "Materia Bioworks, Fanshawe College",
      time: "Aug 2024 - Nov 2024",
      summary:
        "Developed a web scraper and applied machine learning for biopolymer research; produced reports and communicated findings.",
    },
    {
      role: "Research Assistant",
      company: "Haply Robotics, Fanshawe College",
      time: "Aug 2024 - Dec 2024",
      summary:
        "Integrated CHAI 3D with Unity via C#/C++ interop for real-time haptics; built Unity plugins and multi-physics environments.",
    },
  ],
  education: [
    {
      program: "Visual Effects and Editing for Contemporary Media",
      school: "Fanshawe College, London, ON, Canada",
      time: "2024 - 2025",
      detail: "Applied media production, VFX workflows, and post-production.",
    },
    {
      program: "Game Development - Advanced Programming",
      school: "Fanshawe College, Downtown London, ON, Canada",
      time: "2023 - 2024",
      detail: "C++ programming, game systems, and real-time rendering.",
    },
    {
      program: "Master of Computer Applications (MCA)",
      school: "College of Engineering Guindy, Anna University, Chennai, India",
      time: "2020 - 2022",
      detail: "Advanced software engineering and systems design.",
    },
    {
      program: "Bachelor of Commerce (B. Com)",
      school: "Ramakrishna Mission Vivekananda College, Chennai, India",
      time: "2017 - 2020",
      detail: "Business foundations and analytics.",
    },
  ],
  skills: [
    "Python",
    "TypeScript",
    "JavaScript",
    "C++",
    "C#",
    "Node.js",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Three.js",
    "REST APIs",
    "Supabase",
    "PostgreSQL",
    "Firebase",
    "SQL",
    "Unity",
    "Unreal Engine",
  ],
  /** AI / LLM work, the lane the portfolio leads with. */
  aiStack: [
    "Ollama",
    "Local LLMs",
    "Hermes",
    "Claude",
    "Prompt Engineering",
    "LLM Tool Calling",
    "AI Agents",
    "Deterministic Output Guards",
    "Content Generation Pipelines",
    "AI Scoring & Ranking",
  ],
  tools: [
    "Git",
    "Docker",
    "Docker Compose",
    "n8n",
    "Vercel",
    "Postman",
    "Figma",
    "WordPress",
    "Jira",
    "Asana",
    "Slack",
  ],
};

// Project content now lives in the Supabase `projects` table.
// Canonical seed + offline fallback: src/data/projectsSeed.ts
// Read/group helpers: src/lib/projects.ts
