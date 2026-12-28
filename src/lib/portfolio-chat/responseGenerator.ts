import {
  bhaskerContact,
  bhaskerExperience,
  bhaskerProfile,
  bhaskerProjects,
  bhaskerServices,
  bhaskerSkills,
} from "@/data/bhasker";
import type { ChatAction, ChatContext, ChatResponse, PortfolioProject } from "@/types/portfolio-chat";
import { detectIntent, detectTechnology, isOutOfScope } from "./intentDetector";
import { findProject, findProjectById, findProjectsByTechnology } from "./projectMatcher";
import { includesAny, normalizeText } from "./textNormalizer";

const rejection =
  "I'm Bhasker's portfolio assistant. I can only help with questions about Bhasker Ramdas, his UI/UX design, front-end skills, projects, experience, services, and contact details.";

function baseSuggestions() {
  return [
    "About Bhasker",
    "Skills",
    "Figma & UI/UX",
    "Featured Projects",
    "Services",
    "Why Hire Bhasker?",
    "Contact Bhasker",
  ];
}

function contactActions() {
  return [
    { label: "Email Bhasker", href: `mailto:${bhaskerContact.email}`, kind: "primary" as const },
    { label: "Behance", href: bhaskerContact.behance, kind: "secondary" as const },
    { label: "LinkedIn", href: bhaskerContact.linkedin, kind: "secondary" as const },
    { label: "GitHub", href: bhaskerContact.github, kind: "secondary" as const },
  ];
}

function projectActions(projects: PortfolioProject[]) {
  const actions: ChatAction[] = [{ label: "View All Projects", href: "/projects", kind: "primary" }];
  const firstProject = projects[0];
  if (firstProject) {
    actions.push({ label: "Open Project", href: firstProject.projectUrl, kind: "secondary" as const });
  }
  return actions;
}

function technologyResponse(technology: string, context: ChatContext): ChatResponse {
  const projects = findProjectsByTechnology(technology);
  const normalizedTechnology = normalizeText(technology);
  const experienceItems = bhaskerExperience.filter((item) =>
    item.skills.some((skill) => normalizeText(skill).includes(normalizedTechnology)),
  );
  const serviceItems = bhaskerServices.filter((service) =>
    normalizeText([service.title, service.description, ...service.capabilities].join(" ")).includes(normalizedTechnology),
  );

  if (!projects.length && !experienceItems.length && !serviceItems.length) {
    return {
      type: "text",
      message: "I don't currently have that information in Bhasker's portfolio.",
      suggestions: baseSuggestions(),
      updatedContext: { ...context, lastIntent: "technology", lastTechnology: technology },
    };
  }

  const messageParts = [`Yes. Bhasker's portfolio includes ${technology}.`];
  if (experienceItems.length) {
    messageParts.push(
      `It appears in his experience as ${experienceItems
        .map((item) => `${item.role} at ${item.company}`)
        .join(", ")}.`,
    );
  }
  if (projects.length) {
    messageParts.push(`I found ${projects.length} related project${projects.length === 1 ? "" : "s"}.`);
  }
  if (serviceItems.length) {
    messageParts.push("It is also part of his service offering.");
  }

  return {
    type: projects.length ? "projects" : "text",
    message: messageParts.join(" "),
    projects: projects.slice(0, 5),
    actions: projects.length ? projectActions(projects) : contactActions(),
    suggestions: [`Which projects used ${technology}?`, "Services", "Contact Bhasker"],
    updatedContext: { ...context, lastIntent: "technology", lastTechnology: technology },
  };
}

function projectResponse(project: PortfolioProject, context: ChatContext): ChatResponse {
  return {
    type: "projects",
    message: `${project.title} is listed in Bhasker's portfolio as a ${project.type} built at ${project.company}. ${project.description}`,
    projects: [project],
    actions: [
      { label: "Open Project", href: project.projectUrl, kind: "primary" },
      { label: "View All Projects", href: "/projects", kind: "secondary" },
    ],
    suggestions: ["What technologies were used?", "Featured Projects", "Contact Bhasker"],
    updatedContext: {
      ...context,
      lastIntent: "project_specific",
      lastProjectId: project.id,
      lastTopic: project.title,
    },
  };
}

function followUpResponse(question: string, context: ChatContext): ChatResponse | undefined {
  const normalized = normalizeText(question);

  if (context.lastTechnology && includesAny(normalized, ["it", "that", "technology", "projects", "used"])) {
    return technologyResponse(context.lastTechnology, context);
  }

  const project = findProjectById(context.lastProjectId);
  if (project && includesAny(normalized, ["technologies", "tech", "stack", "used", "platform"])) {
    return {
      type: "projects",
      message: `${project.title} uses ${project.technologies.join(", ")} for ${project.platform.join(", ")}.`,
      projects: [project],
      actions: [{ label: "Open Project", href: project.projectUrl, kind: "primary" }],
      suggestions: ["Featured Projects", "Contact Bhasker"],
      updatedContext: context,
    };
  }

  return undefined;
}

export function getChatResponse(question: string, context: ChatContext = {}): ChatResponse {
  const normalized = normalizeText(question);
  const followUp = followUpResponse(question, context);
  if (followUp) return followUp;

  if (isOutOfScope(question)) {
    return {
      type: "text",
      message: rejection,
      suggestions: baseSuggestions(),
      updatedContext: context,
    };
  }

  const intent = detectIntent(question);
  const nextContext = { ...context, lastIntent: intent };

  if (intent === "greeting") {
    return {
      type: "text",
      message:
        "Hi! I'm Bhasker's portfolio assistant. I can tell you about his 10+ years of UI/UX design & front-end experience, projects, services, or how to reach him.",
      suggestions: baseSuggestions(),
      updatedContext: nextContext,
    };
  }

  if (intent === "about") {
    return {
      type: "text",
      message: `${bhaskerProfile.name} is a ${bhaskerProfile.title}. ${bhaskerProfile.summary} ${bhaskerProfile.about}`,
      actions: [
        { label: "View Experience", href: "/#experience", kind: "secondary" },
        { label: "Behance Portfolio", href: bhaskerContact.behance, kind: "primary" },
      ],
      suggestions: ["Skills", "Figma & UI/UX", "Why Hire Bhasker?"],
      updatedContext: { ...nextContext, lastTopic: "about" },
    };
  }

  if (intent === "skills") {
    return {
      type: "skills",
      message:
        "Bhasker works across UI/UX design systems, Figma & Adobe XD, responsive front-end engineering (React.js, Tailwind CSS, Bootstrap 5), WordPress/WooCommerce, and SEO-friendly accessibility.",
      skills: bhaskerSkills,
      suggestions: ["React.js projects", "Does Bhasker know Figma?", "WordPress & WooCommerce"],
      updatedContext: { ...nextContext, lastTopic: "skills" },
    };
  }

  if (intent === "services") {
    return {
      type: "services",
      message: "These are the services Bhasker offers across UI/UX design and front-end development.",
      services: bhaskerServices,
      actions: [{ label: "Contact Bhasker", href: "/contact", kind: "primary" }],
      suggestions: ["UI/UX Design & Design Systems", "Modern Front-End Development", "WordPress & WooCommerce"],
      updatedContext: { ...nextContext, lastTopic: "services" },
    };
  }

  if (intent === "experience") {
    return {
      type: "text",
      message: `Bhasker has 10+ years of experience designing and developing user-centered web products. His career includes roles at ${bhaskerExperience
        .map((item) => `${item.company} (${item.role}, ${item.period})`)
        .join(" and ")}.`,
      actions: [{ label: "View Experience", href: "/#experience", kind: "primary" }],
      suggestions: ["Featured Projects", "Why Hire Bhasker?", "Skills"],
      updatedContext: { ...nextContext, lastTopic: "experience" },
    };
  }

  if (intent === "contact") {
    return {
      type: "contact",
      message: `You can reach Bhasker Ramdas at ${bhaskerContact.email} or ${bhaskerContact.phone}, or connect via Behance, LinkedIn, and GitHub below.`,
      actions: contactActions(),
      suggestions: ["Services", "Why Hire Bhasker?", "Featured Projects"],
      updatedContext: { ...nextContext, lastTopic: "contact" },
    };
  }

  if (intent === "availability") {
    return {
      type: "text",
      message: bhaskerProfile.availability,
      actions: [{ label: "Contact Bhasker", href: "/contact", kind: "primary" }],
      suggestions: ["Services", "Why Hire Bhasker?", "Contact Bhasker"],
      updatedContext: { ...nextContext, lastTopic: "availability" },
    };
  }

  if (intent === "hire") {
    return {
      type: "skills",
      message:
        "Bhasker brings 10+ years of combined UI/UX design and front-end engineering across SaaS, enterprise, healthcare, marketplace, and e-commerce products — taking projects cleanly from Figma design systems to production React.js, Tailwind CSS, and WordPress/WooCommerce.",
      skills: [
        { title: "Strengths", items: bhaskerProfile.highlights },
        {
          title: "Delivery Focus",
          items: [
            "Figma design systems",
            "React.js & Zustand",
            "WordPress & WooCommerce",
            "SEO & Accessibility",
            "Cross-browser QA",
          ],
        },
      ],
      actions: contactActions(),
      suggestions: ["Featured Projects", "Services", "Experience"],
      updatedContext: { ...nextContext, lastTopic: "hire" },
    };
  }

  const project = findProject(question);
  if (project) return projectResponse(project, nextContext);

  const technology =
    detectTechnology(question) ||
    (includesAny(normalized, ["figma", "ui/ux", "ux", "react", "tailwind", "wordpress", "woocommerce"])
      ? normalized.includes("figma") || normalized.includes("ux")
        ? "Figma"
        : normalized.includes("react")
          ? "React.js"
          : normalized.includes("tailwind")
            ? "Tailwind CSS"
            : normalized.includes("woocommerce")
              ? "WooCommerce"
              : "WordPress"
      : undefined);
  if (technology) return technologyResponse(technology, nextContext);

  if (intent === "projects") {
    const featuredOnly = includesAny(normalized, ["featured", "best"]);
    const saasOnly = includesAny(normalized, ["saas", "dashboard"]);
    const projects = bhaskerProjects.filter((item) => {
      if (featuredOnly) return item.featured;
      if (saasOnly) return item.platform.some((p) => p.toLowerCase().includes("saas"));
      return true;
    });

    return {
      type: "projects",
      message: featuredOnly
        ? "Here are featured projects from Bhasker's portfolio."
        : "Here are selected projects from Bhasker's portfolio.",
      projects: projects.slice(0, 6),
      actions: projectActions(projects),
      suggestions: ["Investor Hub", "MyClinic", "Contact Bhasker"],
      updatedContext: { ...nextContext, lastTopic: "projects" },
    };
  }

  if (intent === "help") {
    return {
      type: "text",
      message:
        "I can help with questions about Bhasker Ramdas's profile, UI/UX & front-end skills, projects, services, experience, availability, and contact links.",
      suggestions: baseSuggestions(),
      updatedContext: nextContext,
    };
  }

  if (normalized.includes("bhasker") || normalized.includes("ramdas") || normalized.includes("his") || normalized.includes("he ")) {
    return {
      type: "text",
      message: "I don't currently have that information in Bhasker's portfolio.",
      suggestions: baseSuggestions(),
      updatedContext: nextContext,
    };
  }

  return {
    type: "text",
    message: rejection,
    suggestions: baseSuggestions(),
    updatedContext: nextContext,
  };
}
