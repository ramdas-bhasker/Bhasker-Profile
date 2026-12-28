import type {
  PortfolioExperience,
  PortfolioProject,
  PortfolioService,
  SkillGroup,
} from "@/types/portfolio-chat";

export const bhaskerProfile = {
  name: "Bhasker Ramdas",
  firstName: "Bhasker",
  title: "Senior UI/UX Designer & Front-End Developer",
  shortTitle: "UI/UX & Front-End",
  handle: "ramdasbhasker",
  headline:
    "I design and build user-centered web applications & digital products.",
  summary:
    "Bhasker Ramdas is a Senior UI/UX Designer & Front-End Developer with 10+ years of experience crafting scalable SaaS, enterprise, healthcare, marketplace, and e-commerce products.",
  about:
    "His work bridges UX research, Figma design systems, and responsive front-end engineering — translating complex business requirements into intuitive interfaces using React.js, Tailwind CSS, Bootstrap 5, WordPress, and WooCommerce.",
  specialization:
    "UI/UX design, Figma design systems, React.js front-end engineering, WordPress/WooCommerce platforms, and SEO-friendly responsive interfaces.",
  availability:
    "Available for UI/UX design, design systems, React.js front-end builds, WordPress/WooCommerce redesigns, and enterprise web platforms.",
  highlights: [
    "10+ years in UI/UX & front-end development",
    "SaaS, enterprise, healthcare & e-commerce domains",
    "Figma design systems to production React.js code",
    "SEO-friendly, accessible, responsive interfaces",
  ],
};

export const bhaskerSkills: SkillGroup[] = [
  {
    title: "UI/UX Design",
    items: [
      "UX Research",
      "Wireframing",
      "Prototyping",
      "User Flows",
      "Information Architecture",
      "Usability",
      "Design Systems",
    ],
  },
  {
    title: "Design Tools",
    items: ["Figma", "Adobe XD", "Photoshop", "Illustrator"],
  },
  {
    title: "Front-End",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "jQuery",
      "AJAX",
      "Bootstrap 5",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },
  {
    title: "Modern Development",
    items: [
      "React.js",
      "Zustand",
      "Axios",
      "REST API Integration",
      "React Router",
      "Vite",
      "ShadCN UI",
      "Git",
    ],
  },
  {
    title: "CMS & E-Commerce",
    items: ["WordPress", "WooCommerce", "Elementor", "Divi", "Avada"],
  },
  {
    title: "Quality & Workflow",
    items: [
      "SEO-friendly Development",
      "Semantic HTML",
      "Accessibility",
      "Cross-Browser Testing",
      "Performance Optimization",
      "Agile/Scrum",
      "Claude & Codex AI Workflows",
    ],
  },
];

export const bhaskerServices: PortfolioService[] = [
  {
    id: "ui-ux-design",
    title: "UI/UX Design & Design Systems",
    description:
      "User-centered product design from research and wireframes to high-fidelity Figma systems ready for engineering.",
    capabilities: [
      "UX research, user flows & information architecture",
      "Wireframing & interactive prototyping in Figma and Adobe XD",
      "Reusable design systems & component libraries",
      "Enterprise, SaaS & healthcare dashboard UX",
      "Usability testing & accessibility refinement",
      "Clean design-to-development handoff",
    ],
  },
  {
    id: "frontend-development",
    title: "Modern Front-End Development",
    description:
      "Scalable, responsive web interfaces engineered from Figma designs with modern component architecture.",
    capabilities: [
      "React.js, Vite, JavaScript (ES6+) & React Router",
      "Tailwind CSS, ShadCN UI & Bootstrap 5",
      "Zustand state management & Axios REST API integration",
      "Role-based dashboards, CRUD modules & responsive layouts",
    ],
  },
  {
    id: "wordpress-woocommerce",
    title: "WordPress & WooCommerce Platforms",
    description:
      "High-converting business websites and customized e-commerce storefronts built for speed and growth.",
    capabilities: [
      "Custom WordPress & WooCommerce development",
      "Elementor, Divi & Avada theme engineering",
      "E-commerce UI/UX redesigns & product discovery flows",
      "Mobile optimization, conversions & ongoing maintenance",
    ],
  },
  {
    id: "ux-seo-optimization",
    title: "UX Audits, SEO & Performance",
    description:
      "Refining complex enterprise and consumer platforms for clarity, search visibility, and cross-browser speed.",
    capabilities: [
      "SEO-friendly semantic HTML5 structure",
      "Accessibility (WCAG) & usability improvements",
      "Cross-browser testing & Core Web Vitals tuning",
      "AI-assisted workflow acceleration & debugging",
    ],
  },
];

export const bhaskerExperience: PortfolioExperience[] = [
  {
    period: "Oct 2017 to Present",
    duration: "Current",
    role: "Senior UI/UX Designer & Front-End Developer",
    company: "Espirit Technologies Pvt Ltd.",
    type: "Full-time",
    focus:
      "Leading UI/UX design and front-end development for SaaS, enterprise, healthcare, marketplace, and e-commerce products — converting Figma systems into responsive React.js, Tailwind CSS, Bootstrap 5, and WordPress/WooCommerce interfaces.",
    highlights: [
      "End-to-end UI/UX & Figma systems",
      "React.js, Zustand & REST API apps",
      "WordPress & WooCommerce platforms",
    ],
    skills: ["Figma", "React.js", "Tailwind CSS", "Zustand", "WordPress", "Bootstrap 5"],
  },
  {
    period: "Nov 2015 to Sep 2017",
    duration: "1 yr 11 mos",
    role: "UI/UX Designer",
    company: "CAT Technology Ltd.",
    type: "Full-time",
    focus:
      "Designed UX-focused websites and web applications across e-commerce, real estate, online examination, social networking, and internal business platforms in close collaboration with engineering teams.",
    highlights: [
      "User flows & wireframing",
      "Responsive interface concepts",
      "Cross-functional dev handoff",
    ],
    skills: ["UI/UX Design", "Wireframing", "Photoshop", "Illustrator", "HTML5", "CSS3"],
  },
];

export const bhaskerProjects: PortfolioProject[] = [
  {
    id: "investor-hub",
    title: "Investor Hub",
    description:
      "A role-based SaaS investment portfolio management platform enabling administrators and investors to manage portfolios, monitor performance, track companies, and export analytics through a centralized dashboard.",
    technologies: [
      "React.js",
      "Vite",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "ShadCN UI",
      "Zustand",
      "Axios",
      "React Router",
      "Laravel REST APIs",
    ],
    platform: ["SaaS Web"],
    company: "Espirit Technologies Pvt Ltd.",
    region: "SaaS / FinTech",
    type: "SaaS Portfolio Platform",
    metric: "Role-based RBAC",
    projectUrl: "https://www.behance.net/gallery/251659429/Investor-Hub",
    featured: true,
  },
  {
    id: "myclinic",
    title: "MyClinic",
    description:
      "A healthcare hospital incident management platform supporting structured incident reporting, root-cause analysis, department workflows, and role-based dashboards for hospital staff.",
    technologies: ["Figma", "HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    platform: ["Web"],
    company: "Espirit Technologies Pvt Ltd.",
    region: "Healthcare",
    type: "Hospital Incident Platform",
    metric: "Role-based UX",
    projectUrl: "https://www.behance.net/gallery/166041523/My-Clinic",
    featured: true,
  },
  {
    id: "opus-virtual-offices",
    title: "Opus Virtual Offices",
    description:
      "A service and conversion-focused business website designed to make nationwide virtual office offerings, locations, and next steps clear and effortless for visitors.",
    technologies: ["UI/UX Design", "Responsive Web", "Conversion UX", "SEO"],
    platform: ["Web"],
    company: "Espirit Technologies Pvt Ltd.",
    region: "United States",
    type: "Business Web Platform",
    metric: "650+ locations",
    projectUrl: "https://www.opusvirtualoffices.com/",
    featured: true,
  },
  {
    id: "stall-management-system",
    title: "Stall Management System",
    description:
      "A SaaS-based exhibition management platform used to manage more than 2,500 stalls annually with Admin and Staff dashboards, stall allotment, reporting, user management, and reusable email templates.",
    technologies: ["Photoshop", "HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    platform: ["SaaS Web"],
    company: "Espirit Technologies Pvt Ltd.",
    region: "Events / SaaS",
    type: "Exhibition SaaS Platform",
    metric: "2,500+ stalls/yr",
    projectUrl: "https://www.behance.net/ramdasbhasker",
    featured: true,
  },
  {
    id: "specpdm",
    title: "SpecPDM (Specpage)",
    description:
      "An enterprise product lifecycle and process management solution supporting compliance, manufacturing, quality assurance, bill-of-materials, and supply-chain workflows.",
    technologies: ["UI/UX Design", "Information Architecture", "Photoshop", "Illustrator"],
    platform: ["Enterprise Web"],
    company: "Espirit Technologies Pvt Ltd.",
    region: "Enterprise / Global",
    type: "Enterprise PLM UX",
    metric: "PLM Workflows",
    projectUrl: "https://www.behance.net/gallery/103202631/Specpage",
  },
  {
    id: "tx-safety-supply",
    title: "TX Safety Supply",
    description:
      "Complete UI/UX redesign and front-end implementation of an industrial safety e-commerce platform with customized WooCommerce functionality, improved product discovery, and mobile conversion flows.",
    technologies: ["WordPress", "WooCommerce", "UI/UX Redesign", "Responsive Design"],
    platform: ["E-Commerce"],
    company: "Espirit Technologies Pvt Ltd.",
    region: "United States",
    type: "Industrial E-Commerce",
    metric: "Full Redesign",
    projectUrl: "https://cssdevhub.com/txsafetysupply/",
  },
  {
    id: "marubeni-corporation",
    title: "Marubeni Corporation",
    description:
      "Enterprise corporate web experience redesigned with structured information architecture, visual clarity, and responsive front-end implementation across global business divisions.",
    technologies: ["UI/UX Design", "Front-End", "Responsive Design", "Information Architecture"],
    platform: ["Enterprise Web"],
    company: "Espirit Technologies Pvt Ltd.",
    region: "Global",
    type: "Enterprise Web Platform",
    metric: "Global Enterprise",
    projectUrl: "https://www.marubeni.com/en/",
  },
  {
    id: "elemica",
    title: "Elemica",
    description:
      "Digital supply chain management website for a complex B2B technology business spanning multiple industries and solutions, simplifying a dense technical proposition for decision-makers.",
    technologies: ["B2B UX", "Information Architecture", "Front-End", "SEO"],
    platform: ["Web"],
    company: "Espirit Technologies Pvt Ltd.",
    region: "Global",
    type: "B2B Supply Chain Web",
    metric: "Multi-Industry B2B",
    projectUrl: "https://elemica.com/",
  },
  {
    id: "prgx-global",
    title: "PRGX Global",
    description:
      "Enterprise website serving multiple audiences, industries, and profit-recovery solutions, structured around clear user journeys and clean information architecture.",
    technologies: ["Enterprise UX", "User Journeys", "Information Architecture", "Front-End"],
    platform: ["Enterprise Web"],
    company: "Espirit Technologies Pvt Ltd.",
    region: "Global",
    type: "Enterprise Analytics Web",
    metric: "S2P & Profit UX",
    projectUrl: "https://www.prgx.com/",
  },
  {
    id: "green-dot",
    title: "Green Dot",
    description:
      "Consumer-facing financial services and mobile banking website crafted around product clarity, trust signals, and accessible product-focused UX.",
    technologies: ["FinTech UX", "Product Design", "Responsive Design", "Accessibility"],
    platform: ["Web"],
    company: "Espirit Technologies Pvt Ltd.",
    region: "United States",
    type: "Consumer FinTech Web",
    metric: "Financial Trust UX",
    projectUrl: "https://www.greendot.com/",
  },
];

export const bhaskerContact = {
  email: "ramdas.bhasker@gmail.com",
  phone: "+91 98667 94343",
  phoneHref: "tel:+919866794343",
  github: "https://github.com/ramdas-bhasker",
  linkedin: "https://www.linkedin.com/in/ramdas-bhasker-995a2339/",
  behance: "https://www.behance.net/ramdasbhasker",
};
