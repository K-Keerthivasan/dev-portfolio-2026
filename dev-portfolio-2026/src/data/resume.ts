export type Resume = {
  name: string;
  preferredName: string;
  title: string;
  summary: string;
  professionalSummary: {
    approach: string;
    lookingFor: string;
  };
  contact: {
    email: string;
    phone: string;
    location: string;
  };
  links: {
    website: string;
    github: string;
    linkedin: string;
  };
  highlights: string[];
  experience: {
    role: string;
    company: string;
    time: string;
    bullets: string[];
  }[];
  projects: {
    name: string;
    year: string;
    description: string;
    tags: string[];
    href: string;
  }[];
  skills: {
    primary: string[];
    secondary: string[];
  };
  whatIDo: string[];
  education: {
    program: string;
    school: string;
    time: string;
    location: string;
    logo: string;
    achievements: string[];
    href: string;
  }[];
  skillsMatrix: {
    categories: {
      name: string;
      description: string;
      tools: {
        name: string;
        level: number;
      }[];
    }[];
    equipment: {
      name: string;
      detail: string;
      icon: string;
    }[];
    socialMedia: {
      platform: string;
      metric: string;
      icon: string;
    }[];
  };
  experienceSamples: {
    role: string;
    company: string;
    year: string;
    logo: string;
    bullets: string[];
    samples: {
      title: string;
      type: "video" | "image" | "slider";
      description: string;
    }[];
  }[];
  projectShowcase: {
    category: string;
    projects: {
      title: string;
      client: string;
      description: string;
      tools: string[];
      href: string;
    }[];
  }[];
  videoResume: {
    title: string;
    description: string;
    captions: string[];
  };
  technicalSpecs: {
    software: {
      name: string;
      detail: string;
    }[];
    cameraGear: {
      name: string;
      detail: string;
    }[];
    formats: string[];
    workflow: string[];
  };
  downloads: {
    label: string;
    href: string;
  }[];
};

export const resume: Resume = {
  name: "Keerthivasan",
  preferredName: "Keerthi",
  title: "Backend & Integration Developer",
  summary:
    "I build APIs, connect complex systems, and automate workflows across Node.js, Python, Firebase, and Supabase. I thrive on real-time data exchange, multi-system communication, and clear technical delivery.",
  professionalSummary: {
    approach:
      "Social-media-first editing mindset with fast hooks, bold pacing, and story-driven structure designed for retention.",
    lookingFor:
      "Looking for roles focused on backend integrations, automation, and scalable API workflows.",
  },
  contact: {
    email: "kkvasan99@gmail.com",
    phone: "226-977-6398",
    location: "London, ON",
  },
  links: {
    website: "https://k2digitalmedia.ca",
    github: "https://github.com/K-Keerthivasan",
    linkedin: "https://linkedin.com/in/kkvasan/",
  },
  highlights: [
    "API and integration-focused developer with real-time system experience.",
    "Built automation pipelines using LLMs, tool-calling, and orchestration.",
    "Delivered production websites and full-stack apps for clients.",
  ],
  experience: [
    {
      role: "Freelance Web Developer",
      company: "K2DigitalMedia",
      time: "2023 to Present",
      bullets: [
        "Built modern, responsive websites using Next.js, TypeScript, and Tailwind CSS.",
        "Developed full-stack apps with Node.js and Firebase/Supabase for auth and storage.",
        "Integrated third-party APIs (Stripe, YouTube, Google Maps) and optimized SEO.",
        "Led requirements, workflows, and delivery with non-technical stakeholders.",
        "Provided post-launch maintenance, updates, and performance checks.",
      ],
    },
    {
      role: "Associate Developer",
      company: "Certify Technologies",
      time: "Nov 2021 to Jul 2023",
      bullets: [
        "Built data integration pipelines connecting dashboards to backend services.",
        "Integrated SQL, MongoDB, and Firebase in production environments.",
        "Collaborated with product and QA on requirements and integration planning.",
        "Supported releases through log troubleshooting, fixes, and validation.",
        "Developed responsive UI components with React, TypeScript, and Tailwind.",
        "Created Unity scripts/plugins for CHAI 3D haptic force feedback integration.",
      ],
    },
    {
      role: "Research Assistant",
      company: "Materia Bioworks, Fanshawe College",
      time: "Aug 2024 to Nov 2024",
      bullets: [
        "Built a web scraper for automated data collection.",
        "Applied ML techniques to investigate biopolymers and material interactions.",
        "Prepared research reports on model performance and data analysis.",
        "Managed Git workflows and experimented with training data types.",
        "Communicated technical findings to non-technical stakeholders.",
      ],
    },
    {
      role: "Research Assistant",
      company: "Haply Robotics, Fanshawe College",
      time: "Aug 2024 to Dec 2024",
      bullets: [
        "Integrated CHAI 3D haptic feedback into Unity via C# and C++ interop.",
        "Built Unity scripts and native plugins for real-time force feedback.",
        "Developed multi-physics engine environments to enhance simulations.",
        "Contributed to a complex C++ codebase and cross-language parsers.",
      ],
    },
  ],
  projects: [
    {
      name: "Blog Website",
      year: "2025",
      description:
        "Full blog platform with rich text editor, live edits, and SEO-friendly collections.",
      tags: ["TypeScript", "Firebase", "Firestore"],
      href: "https://blog.kkvasan.ca",
    },
    {
      name: "VFX & Editing Portfolio",
      year: "2024",
      description:
        "Portfolio site with secure admin panel, categories, and responsive video embeds.",
      tags: ["React", "Firebase", "Material UI"],
      href: "https://film.kkvasan.ca",
    },
    {
      name: "Custom Game Engine",
      year: "2023",
      description:
        "Custom engine with shaders, rendering pipeline, animation, and collisions.",
      tags: ["C++", "OpenGL", "Physics"],
      href: "https://k2digitalmedia.ca",
    },
  ],
  skills: {
    primary: [
      "Node.js",
      "Python",
      "TypeScript",
      "REST APIs",
      "Firebase",
      "Supabase",
      "SQL",
    ],
    secondary: [
      "React",
      "Next.js",
      "C++",
      "C#",
      "Docker",
      "Postman",
      "Tailwind CSS",
      "Material UI",
      "Unity",
    ],
  },
  whatIDo: [
    "Connect systems through robust APIs and clean integration layers.",
    "Automate workflows using LLMs, agents, and orchestration tools.",
    "Ship reliable, scalable web platforms with modern cloud stacks.",
  ],
  education: [
    {
      program: "Visual Effects and Editing for Contemporary Media",
      school: "Fanshawe College",
      time: "2024 to 2025",
      location: "London, ON, Canada",
      logo: "FC",
      achievements: ["Advanced compositing workflows", "Color grading for motion"],
      href: "#projects",
    },
    {
      program: "Game Development: Advance Programming",
      school: "Fanshawe College",
      time: "2023 to 2024",
      location: "London, ON, Canada",
      logo: "FC",
      achievements: ["Real-time rendering projects", "C++ engine tools"],
      href: "#projects",
    },
    {
      program: "Master of Computer Applications (MCA)",
      school: "College of Engineering Guindy, Anna University",
      time: "2020 to 2022",
      location: "Chennai, India",
      logo: "AU",
      achievements: ["Backend systems research", "Distributed systems coursework"],
      href: "#experience",
    },
    {
      program: "Bachelor of Commerce (B. Com)",
      school: "Ramakrishna Mission Vivekananda College",
      time: "2017 to 2020",
      location: "Chennai, India",
      logo: "RM",
      achievements: ["Business analytics focus", "Marketing fundamentals"],
      href: "#experience",
    },
  ],
  skillsMatrix: {
    categories: [
      {
        name: "Editing & VFX",
        description: "Realtime polish, compositing, and story-driven cuts.",
        tools: [
          { name: "After Effects", level: 4 },
          { name: "Premiere Pro", level: 5 },
          { name: "DaVinci Resolve", level: 3 },
          { name: "Blender", level: 3 },
        ],
      },
      {
        name: "Web & Interactive",
        description: "Interactive web experiences for video-driven stories.",
        tools: [
          { name: "Next.js", level: 4 },
          { name: "React", level: 4 },
          { name: "Three.js", level: 2 },
          { name: "WebGL", level: 2 },
        ],
      },
      {
        name: "Automation & AI",
        description: "Pipeline automation and AI-assisted workflows.",
        tools: [
          { name: "Python", level: 4 },
          { name: "Node.js", level: 4 },
          { name: "n8n", level: 3 },
          { name: "LLM Agents", level: 3 },
        ],
      },
    ],
    equipment: [
      { name: "Sony A7 Series", detail: "Mirrorless body, 4K workflows", icon: "CAM" },
      { name: "DJI Gimbal", detail: "Stabilized handheld shots", icon: "GMB" },
      { name: "Rode Mic", detail: "Voiceover capture kit", icon: "MIC" },
      { name: "Elgato Key Light", detail: "Studio lighting setup", icon: "LGT" },
    ],
    socialMedia: [
      { platform: "Instagram", metric: "Reels optimized to 3s hook", icon: "IG" },
      { platform: "TikTok", metric: "Fast-cut edits + bold captions", icon: "TT" },
      { platform: "YouTube", metric: "Retention-first pacing", icon: "YT" },
      { platform: "LinkedIn", metric: "Professional brand storytelling", icon: "IN" },
    ],
  },
  experienceSamples: [
    {
      role: "Creative Technologist",
      company: "K2 Digital Media",
      year: "2023 to Present",
      logo: "K2",
      bullets: [
        "Crafted social ad campaigns with high-retention storytelling.",
        "Produced short-form reels and promo edits for local brands.",
      ],
      samples: [
        {
          title: "Instagram Ad: Quick Hook",
          type: "video",
          description: "Placeholder reel clip preview",
        },
        {
          title: "Instagram Ad: Product Spotlight",
          type: "video",
          description: "Placeholder reel clip preview",
        },
      ],
    },
    {
      role: "Student Projects",
      company: "Fanshawe College",
      year: "2024",
      logo: "FC",
      bullets: [
        "Built VFX composites with multi-pass grading.",
        "Developed before/after shots for portfolio demos.",
      ],
      samples: [
        {
          title: "Before / After VFX Shot",
          type: "slider",
          description: "Drag to reveal transformation",
        },
      ],
    },
  ],
  projectShowcase: [
    {
      category: "Social Media Ads & Reels",
      projects: [
        {
          title: "Local Brand Reels",
          client: "Instagram",
          description: "Fast hook edits with bold CTA overlays.",
          tools: ["Premiere Pro", "After Effects"],
          href: "#projects",
        },
        {
          title: "Product Launch Ads",
          client: "TikTok",
          description: "Short-form edits with kinetic typography.",
          tools: ["Premiere Pro", "CapCut"],
          href: "#projects",
        },
      ],
    },
    {
      category: "VFX & Compositing Projects",
      projects: [
        {
          title: "Sci-Fi Matte Shots",
          client: "Personal",
          description: "Compositing with tracked elements and glow passes.",
          tools: ["After Effects", "Blender"],
          href: "#projects",
        },
      ],
    },
    {
      category: "YouTube Content",
      projects: [
        {
          title: "Creator Podcast Highlights",
          client: "YouTube",
          description: "High-retention highlights with captions.",
          tools: ["Premiere Pro", "Audition"],
          href: "#projects",
        },
      ],
    },
    {
      category: "Commercial & Promo Work",
      projects: [
        {
          title: "Local Business Promo",
          client: "K2 Digital Media",
          description: "Cinematic promo edit with polished transitions.",
          tools: ["DaVinci Resolve", "After Effects"],
          href: "#projects",
        },
      ],
    },
  ],
  videoResume: {
    title: "Video Resume",
    description:
      "A 45-second intro on my editing mindset and social-first storytelling.",
    captions: ["English", "Tamil", "French"],
  },
  technicalSpecs: {
    software: [
      { name: "Premiere Pro", detail: "Proxy workflows, multicam edits" },
      { name: "After Effects", detail: "Compositing, motion graphics" },
      { name: "DaVinci Resolve", detail: "Color grading, delivery masters" },
      { name: "Blender", detail: "3D elements and renders" },
    ],
    cameraGear: [
      { name: "Sony A7", detail: "4K capture, low-light setups" },
      { name: "DJI Ronin", detail: "Stabilized tracking shots" },
    ],
    formats: ["H.264 / H.265", "ProRes 422", "MP4", "MOV", "PNG sequences"],
    workflow: [
      "Ingest → proxy build → edit assembly",
      "Sound design + pacing pass",
      "Color grade + VFX polish",
      "Export presets for each platform",
    ],
  },
  downloads: [
    { label: "Resume PDF (Standard)", href: "#contact" },
    { label: "Resume PDF (ATS)", href: "#contact" },
    { label: "One-Page Overview", href: "#contact" },
  ],
};
