export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location?: string;
  current?: boolean;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "upGrad School of Technology",
    role: "Software Development Engineer I",
    period: "Nov 2025 – Present",
    location: "Bengaluru, India",
    current: true,
    bullets: [
      "Built a RAG-based AI chatbot that cut repetitive support queries by 60%+, improving support team efficiency.",
      "Developed an AI-powered calling agent that generated a consistent stream of qualified leads through automated outreach.",
      "Designed a reusable AWS release spine for UGSOT apps — GitHub Actions, OIDC, ECR, SSM, EC2/Docker, Nginx — cutting deploy time ~40–50% while holding ~99% uptime targets.",
      "Shipped blue-green cutovers with health checks, deploy locks, disk gates, and rollback windows so releases do not require stop-the-world restarts.",
      "Integrated payment gateways to automate transactions, cutting manual processing effort by over half.",
      "Optimized backend services and APIs, improving response times by 30–40% and boosting overall system reliability.",
      "Shipped EdTech surfaces across LMS, admin, B2B partner ops, and CloudFront-backed asset delivery.",
    ],
  },
  {
    company: "DevTown",
    role: "MERN Stack Instructor",
    period: "Apr 2025 – Oct 2025",
    bullets: [
      "Taught MERN stack development to 500+ students across 200+ technical sessions — fundamentals through deployment.",
      "Hosted YouTube Live sessions on full-stack development, growing reach in the developer community.",
      "Mentored learners through hands-on projects, coding best practices, and real-world workflows.",
      "Simplified React, Node.js, Express, MongoDB, and REST APIs through project-based teaching.",
    ],
  },
  {
    company: "VIT-AP University",
    role: "Next.js Developer",
    period: "Sep 2023 – Dec 2024",
    bullets: [
      "Developed and maintained the official VIT-AP University website with Next.js, React, and TypeScript.",
      "Translated UI/UX designs into responsive, production-ready interfaces with functional interactions.",
      "Built and integrated new website features; improved usability and accessibility across devices.",
      "Collaborated on tech stack modernization and production performance optimization.",
    ],
  },
  {
    company: "Yayskool",
    role: "Course Instructor",
    period: "Nov 2023 – Jan 2024",
    bullets: [
      "Designed IT & technology courses with industry-relevant learning outcomes.",
      "Built pre-recorded sessions, assessments, and tests for effective learning loops.",
    ],
  },
];

export const education = [
  {
    school: "Vellore Institute of Technology",
    detail: "B.Tech Computer Science",
    period: "2022 – 2026",
  },
  {
    school: "St. Xavier's School",
    detail: "Class 12 · PCM",
    period: "2019 – 2021",
  },
  {
    school: "St. Xavier's School",
    detail: "Class 10",
    period: "2018 – 2019",
  },
];

export const certifications = [
  { name: "SIH-2024 Winner", org: "Smart India Hackathon", year: "2024" },
  { name: "DevOps", org: "Udemy", year: "2024" },
  { name: "MERN Stack Developer", org: "Udemy", year: "2023" },
  { name: "Programming Essentials in C++", org: "Cisco Networking Academy", year: "2023" },
  { name: "MARK XXIV Hackathon", org: "Woxsen University", year: "2023" },
  { name: "Flipkart Grid 5.0", org: "Unstop", year: "2023" },
];
