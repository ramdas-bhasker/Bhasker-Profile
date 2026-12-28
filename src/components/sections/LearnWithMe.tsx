"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Contact from "@/components/sections/Contact";
import FadeUp from "@/components/effects/FadeUp";
import dynamic from "next/dynamic";

const CursorEffect = dynamic(() => import("@/components/effects/CursorEffect"), { ssr: false });
const ScrollProgress = dynamic(() => import("@/components/effects/ScrollProgress"), { ssr: false });
const LenisProvider = dynamic(() => import("@/components/effects/LenisProvider"), { ssr: false });

type TechCategory = "All" | "UI/UX" | "Frontend" | "CMS" | "Beginner";

interface TechItem {
    id: string;
    name: string;
    category: TechCategory;
    level: "Beginner" | "Intermediate" | "Advanced";
    description: string;
    color: string;
    icon: string;
    overview: string;
    concepts: string[];
    usage: string;
    tips: string[];
}

const technologies: TechItem[] = [
    {
        id: "figma-design-systems",
        name: "Figma & Design Systems",
        category: "UI/UX",
        level: "Advanced",
        description: "Scalable component libraries, wireframes, and interactive prototypes.",
        color: "#a78bfa",
        icon: "🎨",
        overview: "Figma is the core of my UI/UX workflow. I use it to translate complex SaaS, healthcare, and enterprise business requirements into user flows, wireframes, and reusable design systems ready for clean developer handoff.",
        concepts: ["Auto Layout", "Component Variants", "Design Tokens", "Interactive Prototyping", "Dev Handoff"],
        usage: "Used to architect interfaces for Investor Hub, MyClinic, SpecPDM, and enterprise platforms at Espirit Technologies.",
        tips: [
            "Establish typography, color, and spacing tokens before designing screens.",
            "Design real edge cases — empty states, long labels, and validation errors — early.",
            "Keep component naming aligned with the front-end codebase for seamless handoff."
        ]
    },
    {
        id: "reactjs-zustand",
        name: "React.js & Zustand",
        category: "Frontend",
        level: "Advanced",
        description: "Component-based front-end apps with clean state and REST API flows.",
        color: "#61dafb",
        icon: "⚛️",
        overview: "React.js paired with Vite, React Router, Axios, and Zustand powers my modern SaaS front-end builds. Keeping state lean and components modular makes dashboards predictable and easy to extend.",
        concepts: ["Modular Components", "Zustand Stores", "Axios & REST APIs", "React Router", "Role-Based Access (RBAC)"],
        usage: "Built Investor Hub's authentication, CRUD modules, search/filtering, pagination, and CSV export workflows with React.js and Zustand.",
        tips: [
            "Keep server data and UI state cleanly separated to prevent unnecessary re-renders.",
            "Build reusable table, modal, and filter primitives before scaling CRUD modules.",
            "Handle loading, empty, and API error states consistently across every view."
        ]
    },
    {
        id: "tailwind-shadcn",
        name: "Tailwind CSS & ShadCN UI",
        category: "Frontend",
        level: "Advanced",
        description: "Fast, accessible, design-system-aligned UI engineering.",
        color: "#38bdf8",
        icon: "✨",
        overview: "Tailwind CSS combined with ShadCN UI bridges Figma tokens directly into production front-end code while preserving full ownership over accessibility and styling.",
        concepts: ["Utility-First Styling", "Responsive Grids", "Accessible Primitives", "Theme Variables", "Bootstrap 5 Migration"],
        usage: "Used across SaaS dashboards like Investor Hub and responsive client websites.",
        tips: [
            "Mirror your Figma spacing and color scale directly in your Tailwind theme.",
            "Test breakpoints across mobile, tablet, and wide desktop screens early.",
            "Audit focus states and keyboard navigation on every interactive component."
        ]
    },
    {
        id: "wordpress-woocommerce",
        name: "WordPress & WooCommerce",
        category: "CMS",
        level: "Advanced",
        description: "Custom business sites and high-converting e-commerce storefronts.",
        color: "#22c55e",
        icon: "🛒",
        overview: "WordPress and WooCommerce allow teams to launch and manage rich content and e-commerce catalogs quickly without sacrificing tailored UX or mobile performance.",
        concepts: ["Custom WooCommerce Flows", "Elementor & Divi", "Avada Customization", "Product Discovery UX", "Conversion Optimization"],
        usage: "Led the full UI/UX redesign and front-end build for TX Safety Supply and multiple enterprise websites.",
        tips: [
            "Minimize plugin bloat to protect Core Web Vitals and checkout speed.",
            "Design mobile product filters and cart drawers with thumb-friendly spacing.",
            "Keep semantic headings and clean URL structures intact during redesigns."
        ]
    },
    {
        id: "ux-research-ia",
        name: "UX Research & Information Architecture",
        category: "UI/UX",
        level: "Advanced",
        description: "Structuring complex B2B, healthcare, and enterprise user journeys.",
        color: "#fb923c",
        icon: "🧭",
        overview: "Enterprise and B2B platforms often serve multiple audiences with dense technical workflows. Strong information architecture simplifies navigation and clarifies decision paths.",
        concepts: ["User Flows", "Information Architecture", "Usability Audits", "Role-Based Journeys", "Requirements Analysis"],
        usage: "Applied across MyClinic, SpecPDM, Elemica, PRGX Global, and Green Dot.",
        tips: [
            "Map user roles and primary tasks before drawing high-fidelity layouts.",
            "Group complex workflows into progressive steps rather than crowded forms.",
            "Validate navigation labels with real stakeholders instead of internal jargon."
        ]
    },
    {
        id: "seo-accessibility",
        name: "Semantic HTML, SEO & Performance",
        category: "Frontend",
        level: "Advanced",
        description: "Accessible, cross-browser, search-ready front-end engineering.",
        color: "#2EAD33",
        icon: "🚀",
        overview: "A great interface only succeeds when users can find it, load it quickly, and use it comfortably across devices and browsers.",
        concepts: ["Semantic HTML5", "WCAG Accessibility", "Cross-Browser QA", "Performance Tuning", "Technical SEO"],
        usage: "Baked into every build including Opus Virtual Offices, Marubeni Corporation, and Green Dot.",
        tips: [
            "Use native landmarks, heading hierarchy, and descriptive link labels.",
            "Check color contrast ratios in both light and dark UI surfaces.",
            "Optimize images and avoid layout shifts to keep pages fast on mobile networks."
        ]
    },
    {
        id: "frontend-roadmap",
        name: "UI/UX to Front-End Roadmap",
        category: "Beginner",
        level: "Beginner",
        description: "A practical path for combining visual UX craft with modern front-end code.",
        color: "#d946ef",
        icon: "🗺️",
        overview: "Bridging UI/UX design and front-end development makes you a far stronger product builder. Start with fundamentals in visual hierarchy, HTML5, CSS3, and responsive layouts before scaling into Figma systems and React.js.",
        concepts: ["HTML5 & Semantic Markup", "CSS Flexbox & Grid", "Figma Wireframing", "JavaScript (ES6+)", "React.js Basics"],
        usage: "The exact progression that grew my 10+ year career from UI/UX Designer to Senior UI/UX & Front-End Developer.",
        tips: [
            "Learn core CSS layout and spacing deeply before relying on component libraries.",
            "Recreate real dashboards and landing pages to sharpen visual precision.",
            "Practice handing off and coding your own Figma designs to spot feasibility gaps early."
        ]
    },
    {
        id: "ai-workflow",
        name: "AI-Assisted Design & Dev Workflow",
        category: "All",
        level: "Intermediate",
        description: "Using Claude & Codex for prototyping, debugging, and delivery speed.",
        color: "#f59e0b",
        icon: "⚡",
        overview: "Integrating AI tools like Claude and Codex into daily UI/UX and front-end workflows accelerates wireframing, component scaffolding, refactoring, and cross-browser debugging.",
        concepts: ["Claude & Codex Support", "Rapid Prototyping", "Code Reviews", "Debugging Assistance", "Design-to-Code Speed"],
        usage: "Used daily to speed up design exploration, React component builds, and front-end QA.",
        tips: [
            "Provide clear UX constraints, breakpoints, and design tokens in your prompts.",
            "Always review generated markup for semantic HTML and accessibility.",
            "Use AI to explore multiple layout variations before committing to final polish."
        ]
    }
];

const categories: TechCategory[] = ["All", "UI/UX", "Frontend", "CMS", "Beginner"];

export default function LearnWithMe() {
    const [filter, setFilter] = useState<TechCategory>("All");
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const filteredTech = filter === "All" 
        ? technologies 
        : filter === "Beginner" 
            ? technologies.filter(t => t.level === "Beginner") 
            : technologies.filter(t => t.category === filter);

    const selectedTech = technologies.find(t => t.id === selectedId);

    return (
        <main className="relative min-h-screen pt-32 pb-24 bg-[var(--color-bg)]">
            <LenisProvider />
            <ScrollProgress />
            <CursorEffect />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                
                {/* ─── Hero Section ─── */}
                <FadeUp className="text-center mb-16 lg:mb-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="inline-block mb-6 px-4 py-1.5 rounded-full border border-[rgba(108,99,255,0.3)] bg-[rgba(108,99,255,0.1)] backdrop-blur-md"
                    >
                        <span className="text-caption text-[var(--color-primary)] font-mono tracking-widest uppercase">
                            Knowledge Base
                        </span>
                    </motion.div>
                    <h1 className="text-hero text-white mb-6">
                        Learn With <span className="gradient-text">Me</span>
                    </h1>
                    <p className="text-body-lg prose-measure mx-auto text-[var(--color-text-muted)]">
                        Explore the technologies I&apos;ve worked on, learn my favorite patterns, and discover how I structure production-grade applications.
                    </p>
                </FadeUp>

                {/* ─── Filters ─── */}
                <FadeUp delay={0.1} className="flex flex-wrap justify-center gap-3 mb-16">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`relative px-6 py-2 rounded-full text-sm font-medium transition-all ${
                                filter === cat ? "text-white" : "text-[var(--color-text-muted)] hover:text-white"
                            }`}
                        >
                            {filter === cat && (
                                <motion.div
                                    layoutId="active-filter"
                                    className="absolute inset-0 rounded-full border border-[var(--color-primary)] bg-[rgba(108,99,255,0.15)]"
                                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                />
                            )}
                            <span className="relative z-10">{cat}</span>
                        </button>
                    ))}
                </FadeUp>

                {/* ─── Grid ─── */}
                <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
                    <AnimatePresence>
                        {filteredTech.map((tech) => (
                            <motion.div
                                layoutId={`card-${tech.id}`}
                                key={tech.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.2 }}
                                onClick={() => setSelectedId(tech.id)}
                                className="glass-card p-6 rounded-3xl cursor-pointer hover:border-[var(--color-primary)] transition-colors group relative overflow-hidden flex flex-col h-full"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity" style={{ background: tech.color }} />
                                
                                <div className="flex items-center gap-4 mb-4 relative z-10">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl bg-white/5 border border-white/10 shadow-lg">
                                        {tech.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-card-title text-white">{tech.name}</h3>
                                        <span className="text-caption font-mono" style={{ color: tech.color }}>{tech.level}</span>
                                    </div>
                                </div>
                                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed relative z-10 flex-grow">
                                    {tech.description}
                                </p>
                                <div className="mt-6 text-sm font-semibold text-white/70 group-hover:text-white flex items-center gap-2 relative z-10">
                                    Explore <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* ─── Inline Expanded Modal ─── */}
                <AnimatePresence>
                    {selectedId && selectedTech && (
                        <>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setSelectedId(null)}
                                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                            />
                            <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-[101] p-4 lg:p-10">
                                <motion.div
                                    layoutId={`card-${selectedTech.id}`}
                                    className="w-full max-w-4xl max-h-full overflow-y-auto glass-card rounded-[2rem] border-[rgba(255,255,255,0.1)] pointer-events-auto shadow-2xl relative"
                                    style={{ background: `linear-gradient(to bottom right, rgba(15,15,25,0.95), rgba(5,5,10,0.98))` }}
                                >
                                    <div className="sticky top-0 right-0 flex justify-end p-6 z-20 pointer-events-none">
                                        <button 
                                            onClick={() => setSelectedId(null)}
                                            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white pointer-events-auto backdrop-blur-md transition-colors"
                                        >
                                            ✕
                                        </button>
                                    </div>

                                    <div className="px-6 pb-10 lg:px-12 lg:pb-16 -mt-10">
                                        <div className="flex items-center gap-6 mb-8">
                                            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl bg-white/5 border border-white/10 shadow-lg" style={{ boxShadow: `0 0 30px ${selectedTech.color}20` }}>
                                                {selectedTech.icon}
                                            </div>
                                            <div>
                                                <h2 className="section-heading text-white">{selectedTech.name}</h2>
                                                <div className="flex items-center gap-3 mt-2">
                                                    <span className="text-caption px-3 py-1 rounded-full font-mono border border-white/10 text-[var(--color-text-muted)]">
                                                        {selectedTech.category}
                                                    </span>
                                                    <span className="text-sm font-semibold" style={{ color: selectedTech.color }}>{selectedTech.level}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid lg:grid-cols-3 gap-10">
                                            <div className="lg:col-span-2 space-y-10">
                                                <section>
                                                    <h4 className="text-card-title text-white mb-3 flex items-center gap-2">
                                                        <span className="text-[var(--color-primary)]">#</span> Overview
                                                    </h4>
                                                    <p className="text-[var(--color-text-muted)] leading-relaxed">
                                                        {selectedTech.overview}
                                                    </p>
                                                </section>

                                                <section>
                                                    <h4 className="text-card-title text-white mb-3 flex items-center gap-2">
                                                        <span className="text-green-400">#</span> Real-world Usage
                                                    </h4>
                                                    <p className="text-[var(--color-text-muted)] leading-relaxed">
                                                        {selectedTech.usage}
                                                    </p>
                                                </section>

                                                <section>
                                                    <h4 className="text-card-title text-white mb-4 flex items-center gap-2">
                                                        <span className="text-yellow-400">#</span> Pro Tips & Best Practices
                                                    </h4>
                                                    <ul className="space-y-3">
                                                        {selectedTech.tips.map((tip, i) => (
                                                            <li key={i} className="flex gap-3 text-[var(--color-text-muted)]">
                                                                <span style={{ color: selectedTech.color }}>✦</span>
                                                                <span className="leading-relaxed">{tip}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </section>
                                            </div>

                                            <div className="space-y-8">
                                                <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.05]">
                                                    <h4 className="text-caption font-semibold text-white mb-4 uppercase tracking-widest">
                                                        Key Concepts
                                                    </h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {selectedTech.concepts.map(c => (
                                                            <span key={c} className="text-caption px-3 py-1.5 rounded-lg bg-black/40 text-white/80 border border-white/5">
                                                                {c}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </>
                    )}
                </AnimatePresence>

            </div>

            {/* ─── Contact Section ─── */}
            <div className="mt-32 pt-20 border-t border-[rgba(255,255,255,0.05)] relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-30" />
                <div className="text-center mb-10 px-6">
                    <h2 className="section-heading text-white mb-4">
                        Want to learn more or <span className="text-[var(--color-secondary)]">work together?</span>
                    </h2>
                    <p className="text-body-lg prose-measure mx-auto text-[var(--color-text-muted)]">
                        Whether you need a Senior UI/UX Designer &amp; Front-End Developer for your next product or want to collaborate on a redesign, I&apos;m always open to chat.
                    </p>
                </div>
                <Contact />
            </div>
            
        </main>
    );
}
