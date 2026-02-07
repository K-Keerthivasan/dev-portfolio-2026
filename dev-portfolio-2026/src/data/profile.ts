export type SocialLink = {
  label: string;
  href: string;
};

export type ProjectLink = {
  live?: string;
  github?: string;
};

export type Project = {
  title: string;
  subtitle: string;
  tags: string[];
  description: string;
  thumbnail?: string;
  links: ProjectLink;
  featured: boolean;
  category: string;
};

export const profile = {
  name: "Keerthivasan",
  roles: ["Backend Developer", "Integration Engineer", "Automation Builder"],
  shortBio:
    "Backend and integration-focused developer specializing in APIs, system connections, and automation pipelines across Node.js, Python, and cloud services.",
  location: "Canada",
  email: "kkvasan99@gmail.com",
  phone: "226-977-6398",
  socials: [
    { label: "GitHub", href: "https://github.com/K-Keerthivasan" },
    { label: "LinkedIn", href: "https://linkedin.com/in/kkvasan/" },
    { label: "Website", href: "https://k2digitalmedia.ca/" },
  ],
  stats: [
    { label: "Projects shipped", value: "20+" },
    { label: "Years building", value: "4" },
    { label: "Products launched", value: "8" },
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
    "JavaScript",
    "TypeScript",
    "C++",
    "C#",
    "Node.js",
    "REST APIs",
    "Firebase",
    "Supabase",
    "SQL",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Unity",
    "Unreal Engine",
  ],
  tools: [
    "Git",
    "Docker",
    "Postman",
    "Figma",
    "WordPress",
    "Jira",
    "Asana",
    "Slack",
    "n8n",
    "Claude",
  ],
};

export const projects: Project[] = [
  {
    title: "K2 Digital Media",
    subtitle: "Main company website",
    tags: ["Web", "Business", "Brand"],
    description: "Primary business website for K2 Digital Media.",
    thumbnail: "https://i.imgur.com/placeholder.png",
    links: { live: "https://www.k2digitalmedia.ca/" },
    featured: true,
    category: "Featured Website",
  },
  {
    title: "Linker 2026",
    subtitle: "Personal portfolio site",
    tags: ["Web", "Portfolio", "Brand"],
    description: "Personal portfolio website for 2026.",
    thumbnail: "https://i.imgur.com/j9UE3N9.png",
    links: { live: "https://kkvasan.ca/" },
    featured: true,
    category: "Web Development Projects (Current)",
  },
  {
    title: "Dev Portfolio",
    subtitle: "React + Node.js portfolio",
    tags: ["React", "Node.js", "Material UI"],
    description:
      "Portfolio website showcasing work, skills, and projects with a clean, modern UI.",
    thumbnail: "https://i.imgur.com/DqtLY2r.png",
    links: { live: "https://dev.kkvasan.ca/" },
    featured: true,
    category: "Web Development Projects (Current)",
  },
  {
    title: "Film Portfolio",
    subtitle: "VFX showcase platform",
    tags: ["Web", "Media", "Portfolio"],
    description: "Portfolio website for VFX and film projects.",
    thumbnail: "https://i.imgur.com/5VhAmJl.png",
    links: { live: "https://film.kkvasan.ca/" },
    featured: true,
    category: "Web Development Projects (Current)",
  },
  {
    title: "Serenity Laser Medical Centre",
    subtitle: "Clinic website",
    tags: ["Web", "Business", "Healthcare"],
    description: "Website for a laser medical clinic.",
    thumbnail: "https://i.imgur.com/CfFwXkF.png",
    links: { live: "https://serenitylasermedicalcentre.ca/" },
    featured: true,
    category: "Web Development Projects (Current)",
  },
  {
    title: "Zainab Portfolio",
    subtitle: "Actor portfolio site",
    tags: ["Web", "Portfolio", "Personal"],
    description: "Portfolio website for Zainab.",
    thumbnail: "https://i.imgur.com/jjIPM2R.png",
    links: { live: "https://zainab-actor.web.app/" },
    featured: true,
    category: "Web Development Projects (Current)",
  },
  {
    title: "Konnect Digital Agency Website",
    subtitle: "Agency marketing site",
    tags: ["Web", "Business", "Agency"],
    description: "Website for a digital agency.",
    thumbnail: "https://i.imgur.com/vFhQtx3.png",
    links: { live: "https://konnectdigital.com.au/" },
    featured: true,
    category: "Web Development Projects (Current)",
  },
  {
    title: "OG Portfolio",
    subtitle: "Original portfolio site",
    tags: ["Web", "Portfolio", "Firebase"],
    description:
      "Original portfolio website deployed with Firebase.",
    thumbnail: "https://i.imgur.com/oJhc2Yv.png",
    links: { live: "https://kkvasan-portflio.web.app/" },
    featured: true,
    category: "Web Development Projects (Legacy)",
  },
  {
    title: "Original Linker Website",
    subtitle: "First linker site",
    tags: ["Web", "Portfolio", "Brand"],
    description: "Original Linker portfolio website.",
    thumbnail: "https://i.imgur.com/r7twSQ8.png",
    links: { live: "https://kkvasan-linker.web.app/" },
    featured: true,
    category: "Web Development Projects (Legacy)",
  },
  {
    title: "Old Film Portfolio",
    subtitle: "Early film showcase",
    tags: ["Web", "Media", "Portfolio"],
    description: "Earlier film portfolio site.",
    thumbnail: "https://i.imgur.com/lGazkkv.png",
    links: { live: "https://kk-film-portfolio.web.app/" },
    featured: true,
    category: "Web Development Projects (Legacy)",
  },
  {
    title: "Original Dev Portfolio",
    subtitle: "Early dev portfolio",
    tags: ["Web", "Developer", "Portfolio"],
    description: "Original developer portfolio site.",
    thumbnail: "https://i.imgur.com/6WOmPVV.png",
    links: { live: "https://kk-dev-portfolio.web.app/" },
    featured: true,
    category: "Web Development Projects (Legacy)",
  },
  {
    title: "Blog Website",
    subtitle: "Full-stack blogging platform",
    tags: ["Web", "Full-stack", "Content"],
    description:
      "Blog platform with frontend and backend features for publishing and uploading content.",
    thumbnail: "https://i.imgur.com/E4gj424.png",
    links: { live: "https://kk-blog-site.web.app" },
    featured: true,
    category: "Web Development Projects (Legacy)",
  },
  {
    title: "Custom Built Game Engine with OpenGL",
    subtitle: "Graphics + physics pipeline",
    tags: ["C++", "OpenGL", "Physics", "Animation"],
    description:
      "Custom engine with lighting, animation, and physics/collision using PhysX.",
    thumbnail: "https://img.itch.zone/aW1nLzE1ODM1NDI2LnBuZw==/315x250%23c/kU9lrx.png",
    links: {},
    featured: false,
    category: "Game Development Projects",
  },
];
