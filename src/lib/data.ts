export const siteConfig = {
  name: "Valerian Kevin Casendra",
  username: "Kylan1940"
};

/** Section navigation, in page order. */
export const NAV_LINKS = [
    { label: "About", id: "about" },
    { label: "Projects", id: "projects" },
    { label: "Certificates", id: "certificates" },
    { label: "Experience", id: "experience" },
    { label: "Skills", id: "skills" },
    { label: "Contact", id: "contact" },
] as const;

export const certificatesDriveUrl =
  "https://drive.google.com/drive/folders/1TvHX-KrtjjQnt3ESfL12i5VqaDiM4Lkp";

export const about = {
  intro: [
    { label: "Name", value: "Valerian Kevin Casendra" },
    { label: "Education", value: "Bachelor of Informatics Engineering (expected 2029), Universitas Dian Nuswantoro" },
    { label: "Location", value: "Semarang, Central Java, Indonesia" }
  ],
  paragraphs: [
    "I'm an Informatics Engineering student with hands-on experience in web and software development. I work with React, Next.js, TypeScript, Java, and JavaScript, along with backend development, server administration, and Minecraft server technologies.",
    "Beyond coding, I've spent several years running an online community and managing technical projects, from planning and development to maintenance. These experiences have taught me to work with real users, solve practical problems, and take responsibility for projects beyond the code itself.",
    "Based in Indonesia, I'm open to remote opportunities and collaborations on projects of different sizes. I enjoy contributing to existing teams, working with other developers, and building practical solutions from the ground up."
  ],
  currentFocus: [
    {
      language: "JavaScript",
      description: "Building interactive web applications and improving my understanding of modern JavaScript development."
    },
    {
      language: "TypeScript",
      description: "Writing more structured, type-safe code and using TypeScript across web applications and backend projects."
    },
    {
      language: "Java",
      description: "Building Minecraft Java plugins, particularly within the Bukkit fork."
    },
    {
      language: "Discord Bot Development",
      description: "Developing feature-rich Discord bots with moderation, database integration, APIs, and community-focused functionality."
    }
  ]
}

export const skills = [
  {
    title: "Development",
    items: ["HTML/CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Java", "PHP"]
  },
  {
    title: "Tools & Workflow",
    items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Langflow", "Supabase"]
  },
  {
    title: "Other Skills",
    items: ["Minecraft Plugin Development", "Discord Bot Development", "Server Administration", "Community Management", "Team Coordination"]
  },
]

/** A compact role shown under the main timeline. `detail` (organization, team...) is optional. */
export type RoleItem = { role: string; detail?: string; period: string };

/** Technical roles, newest first. */
export const technicalExperience: RoleItem[] = [
  { role: "Bukkit-fork Plugin Developer", period: "2026 – Present" },
  { role: "Frontend Developer", period: "2021 – Present" },
  { role: "Software Developer", period: "2021 – Present" },
  { role: "PocketMine-MP Plugin Developer", period: "2020 – 2024" },
];

/** Organizational & volunteer roles, newest first. */
export const organizations: RoleItem[] = [
  { role: "Copywriter", detail: "Humaniora (Maira JKT48 Fanbase)", period: "2026 – Present" },
];

export const experience = [
  {
    role: "Founder & Owner",
    company: "Minesyalt Network",
    period: "2020-2024",
    duration: "4 years",
    summary: [
      "Founded and operated Minesyalt Network from the ground up. Minesyalt Network is a Minecraft multi-year project that required full ownership of both the technical infrastructure and the people running it.",
      "For four years, I was responsible for keeping the infrastructure running, managing a team of staff, organizing events, and maintaining a community of active users."
    ],
    highlights: [
      "Administered and maintained PocketMine-MP server infrastructure",
      "Configured and optimized plugins",
      "Led and coordinated staff members",
      "Organized community events",
      "Resolved technical issues",
      "Improved systems based on community feedback",
      "Monitored server performance and stability",
      "Managed long-term project operations"
    ],
    tags: [
      "PHP",
      "PocketMine-MP",
      "Server Administration",
      "Team Leadership",
      "Community Management",
      "Event Planning",
      "Technical Ops",
    ]
  }
]

export const contact = {
  intro: "I'm open to internship opportunities, freelance projects, and meaningful collaborations. Feel free to reach out.",
  methods: [
    {
      label: "Email",
      value: "kevincasendra01@gmail.com",
      href: "mailto:kevincasendra01@gmail.com",
      hint: "Opens your email app"
    },
    {
      label: "GitHub",
      value: "github.com/Kylan1940",
      href: "https://github.com/Kylan1940",
      hint: "View my repositories"
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/valeriankc",
      href: "https://linkedin.com/in/valeriankc",
      hint: "Connect professionally"
    },
  ]
}