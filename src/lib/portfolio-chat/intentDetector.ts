import { bhaskerSkills } from "@/data/bhasker";
import type { ChatIntent } from "@/types/portfolio-chat";
import { includesAny, normalizeText } from "./textNormalizer";
import { findProject } from "./projectMatcher";

const greetings = ["hi", "hello", "hey", "good morning", "good afternoon", "good evening", "whats up"];

const intentKeywords: Record<Exclude<ChatIntent, "unknown" | "technology" | "project_specific">, string[]> = {
  about: ["who is bhasker", "about bhasker", "tell me about bhasker", "ramdas", "bio", "profile", "summary"],
  skills: ["skills", "technologies", "tech stack", "what does bhasker know", "what can bhasker do", "stack", "tools"],
  projects: ["projects", "work", "portfolio", "behance", "case studies", "featured", "show me", "websites"],
  services: ["services", "offer", "provide", "design systems", "website development", "wordpress", "ui/ux"],
  experience: ["experience", "career", "worked", "companies", "job", "role", "years", "espirit", "cat technology"],
  contact: ["contact", "email", "phone", "call", "reach", "linkedin", "github", "behance", "message"],
  availability: ["available", "availability", "open to", "taking work"],
  hire: ["hire", "why should", "why hire", "recruit", "client", "choose bhasker"],
  greeting: greetings,
  help: ["help", "what can you answer", "suggest", "questions"],
};

const generalEducationQuestions = [
  "what is react",
  "what is figma",
  "what is tailwind",
  "what is wordpress",
  "explain react",
  "explain figma",
  "write code",
  "python",
  "bitcoin",
  "president",
  "weather",
  "joke",
  "recipe",
  "solve",
  "translate",
  "machine learning",
];

export const knownTechnologies = Array.from(
  new Set(bhaskerSkills.flatMap((group) => group.items)),
).sort((a, b) => b.length - a.length);

export function detectTechnology(question: string) {
  const normalized = normalizeText(question);
  return knownTechnologies.find((technology) =>
    normalized.includes(normalizeText(technology)),
  );
}

export function isOutOfScope(question: string) {
  const normalized = normalizeText(question);
  const mentionsBhasker =
    normalized.includes("bhasker") ||
    normalized.includes("ramdas") ||
    normalized.includes("his") ||
    normalized.includes("he ");
  const technology = detectTechnology(question);

  if (technology && mentionsBhasker) return false;
  if (generalEducationQuestions.some((keyword) => normalized.includes(keyword))) return true;

  return false;
}

export function detectIntent(question: string): ChatIntent {
  const normalized = normalizeText(question);

  if (!normalized) return "unknown";
  if (greetings.includes(normalized)) return "greeting";
  if (findProject(question)) return "project_specific";

  const technology = detectTechnology(question);
  if (technology) {
    const relevantTechnologyAsk =
      includesAny(normalized, ["bhasker", "ramdas", "his", "he ", "used", "know", "experience", "projects", "work", "built", "with", "ui/ux", "design"]) ||
      normalized === normalizeText(technology);
    return relevantTechnologyAsk ? "technology" : "unknown";
  }

  for (const [intent, keywords] of Object.entries(intentKeywords)) {
    if (includesAny(normalized, keywords)) return intent as ChatIntent;
  }

  if (includesAny(normalized, ["figma", "ux", "ui", "react", "tailwind", "bootstrap", "wordpress", "woocommerce", "zustand"])) {
    return "technology";
  }

  return "unknown";
}
