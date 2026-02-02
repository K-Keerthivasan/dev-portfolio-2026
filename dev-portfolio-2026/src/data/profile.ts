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
  links: ProjectLink;
  featured: boolean;
  category: string;
};

export const profile = {
  name: "Keerthivasan",
  roles: ["Backend Developer", "Integration Engineer", "Automation Builder"],
  shortBio:
    "Backend and integration-focused developer specializing in APIs, system connections, and automation pipelines across Node.js, Python, and cloud services.",
  location: "London, ON",
  email: "kkvasan99@gmail.com",
  phone: "226-977-6398",
  socials: [
    { label: "GitHub", href: "https://github.com/K-Keerthivasan" },
    { label: "LinkedIn", href: "https://linkedin.com/in/kkvasan/" },
    { label: "Website", href: "https://k2digitalmedia.ca/" },
  ],
  stats: [
    { label: "Projects shipped", value: "40+" },
    { label: "Years building", value: "7" },
    { label: "Teams partnered", value: "18" },
    { label: "Products launched", value: "12" },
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
  ],
};

export const projects: Project[] = [
  {
    title: "Blog Website",
    subtitle: "Full-stack blogging platform",
    tags: ["Web", "Full-stack", "Content"],
    description:
      "Blog platform with frontend and backend features for publishing and uploading content.",
    links: {},
    featured: true,
    category: "Web Development Projects",
  },
  {
    title: "Dev Portfolio",
    subtitle: "React + Node.js portfolio",
    tags: ["React", "Node.js", "Material UI"],
    description:
      "Portfolio website showcasing work, skills, and projects with a clean, modern UI.",
    links: {},
    featured: true,
    category: "Web Development Projects",
  },
  {
    title: "Old Portfolio",
    subtitle: "React + vanilla CSS",
    tags: ["React", "Firebase", "CSS"],
    description:
      "Previous portfolio app built with React and vanilla CSS, deployed with Firebase.",
    links: {},
    featured: true,
    category: "Web Development Projects",
  },
  {
    title: "Film/Media Website Portfolio",
    subtitle: "VFX showcase platform",
    tags: ["React", "Node.js", "Material UI"],
    description:
      "Portfolio website for VFX and film projects with clean navigation and layout.",
    links: {},
    featured: true,
    category: "Web Development Projects",
  },
  {
    title: "Custom Built Game Engine with OpenGL",
    subtitle: "Graphics + physics pipeline",
    tags: ["C++", "OpenGL", "Physics", "Animation"],
    description:
      "Custom engine with lighting, animation, and physics/collision using PhysX.",
    links: {},
    featured: false,
    category: "Game Development Projects",
  },
  {
    title: "GDP-Graphics-2-Project-1",
    subtitle: "OpenGL rendering studies",
    tags: ["OpenGL", "Lighting", "Texturing", "Shading"],
    description:
      "Multiple OpenGL renders focused on lighting, texturing, and real-time quality.",
    links: {},
    featured: false,
    category: "Game Development Projects",
  },
  {
    title: "GDP-Graphics 1 Projects",
    subtitle: "Directional lighting basics",
    tags: ["OpenGL", "Rendering", "Lighting"],
    description:
      "3D model loading and directional lighting setups focused on rendering efficiency.",
    links: {},
    featured: false,
    category: "Game Development Projects",
  },
  {
    title: "GDP-AI-Project-1",
    subtitle: "Third-person camera system",
    tags: ["OpenGL", "AI", "Camera"],
    description: "Third-person camera system built in OpenGL.",
    links: {},
    featured: false,
    category: "Game Development Projects",
  },
  {
    title: "GDP-AI-Project-2",
    subtitle: "Wander logic",
    tags: ["OpenGL", "AI", "Behavior"],
    description: "Simple wander logic for objects/characters in an OpenGL scene.",
    links: {},
    featured: false,
    category: "Game Development Projects",
  },
  {
    title: "GDP-AI-Project-3",
    subtitle: "Wander logic variant",
    tags: ["OpenGL", "AI", "Behavior"],
    description: "Enhanced wander logic for OpenGL objects/characters.",
    links: {},
    featured: false,
    category: "Game Development Projects",
  },
  {
    title: "GDP-AI-Project-4",
    subtitle: "Seek behavior",
    tags: ["OpenGL", "AI", "Behavior"],
    description: "Seek logic for AI to move toward a target in OpenGL.",
    links: {},
    featured: false,
    category: "Game Development Projects",
  },
  {
    title: "Cpp Project Configurations",
    subtitle: "Multi-project config repo",
    tags: ["C++", "JSON", "Tooling", "Testing"],
    description:
      "Repository with JSON parser, Google Test setup, and build configuration packaging.",
    links: {},
    featured: false,
    category: "Other Projects",
  },
  {
    title: "GDP-Animation-Project-3",
    subtitle: "FBX skeletal animation",
    tags: ["OpenGL", "Animation", "FBX"],
    description:
      "FBX animation support with bone weighting and skeletal animation.",
    links: {},
    featured: false,
    category: "Game Development Projects",
  },
  {
    title: "GDP-Graphics-2-Midterms",
    subtitle: "Graphics midterm project",
    tags: ["OpenGL", "Graphics"],
    description: "OpenGL graphics midterm project work.",
    links: {},
    featured: false,
    category: "Game Development Projects",
  },
  {
    title: "GDP-Physics-2-Midterms",
    subtitle: "Physics midterm project",
    tags: ["OpenGL", "Physics"],
    description: "OpenGL physics midterm project work.",
    links: {},
    featured: false,
    category: "Game Development Projects",
  },
  {
    title: "GDP-Physics-2-Project-1",
    subtitle: "Physics project",
    tags: ["OpenGL", "Physics"],
    description: "Physics-focused OpenGL project.",
    links: {},
    featured: false,
    category: "Game Development Projects",
  },
];
