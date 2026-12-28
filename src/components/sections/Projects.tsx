"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import ScrollReveal from "@/components/effects/ScrollReveal";
import SpecularButton from "@/components/effects/SpecularButton";

type PreviewLayout =
  | "image"
  | "saas-analytics"
  | "healthcare"
  | "exhibition"
  | "enterprise-plm"
  | "ecommerce"
  | "corporate";

type Project = {
  title: string;
  summary: string;
  tags: string[];
  link: string;
  region: string;
  type: string;
  platform: string;
  company: string;
  metric: string;
  thumbnail: {
    layout: PreviewLayout;
    src?: string;
    alt: string;
    accent: string;
    previewUrl: string;
    source: "Behance Case Study" | "Live Website" | "SaaS Platform" | "E-Commerce";
    eyebrow: string;
    stats: { label: string; value: string }[];
    modules: string[];
  };
};

const projects: Project[] = [
  {
    title: "Investor Hub",
    summary:
      "Role-based SaaS investment portfolio management platform for administrators and investors to manage portfolios, monitor performance, track companies, and export CSV analytics.",
    tags: ["React.js", "Vite", "Tailwind CSS", "ShadCN UI", "Zustand", "Axios", "REST APIs"],
    link: "https://www.behance.net/gallery/251659429/Investor-Hub",
    region: "SaaS / FinTech",
    type: "SaaS Portfolio Platform",
    platform: "SaaS Web",
    company: "Espirit Technologies Pvt Ltd.",
    metric: "Role-based RBAC",
    thumbnail: {
      layout: "saas-analytics",
      alt: "Investor Hub SaaS investment portfolio dashboard preview",
      accent: "#3a9e6f",
      previewUrl: "behance.net/gallery/251659429/Investor-Hub",
      source: "Behance Case Study",
      eyebrow: "Portfolio Analytics & RBAC",
      stats: [
        { label: "Active Portfolios", value: "148" },
        { label: "Companies", value: "64" },
        { label: "Export", value: "CSV Ready" },
      ],
      modules: ["Investor CRUD", "Auth & Roles", "Performance KPIs", "Search & Filters"],
    },
  },
  {
    title: "MyClinic",
    summary:
      "Healthcare hospital incident management platform supporting structured incident reporting, root-cause analysis, department workflows, and role-based dashboards for hospital staff.",
    tags: ["Figma", "HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    link: "https://www.behance.net/gallery/166041523/My-Clinic",
    region: "Healthcare",
    type: "Hospital Incident Platform",
    platform: "Web App",
    company: "Espirit Technologies Pvt Ltd.",
    metric: "Role-based UX",
    thumbnail: {
      layout: "healthcare",
      alt: "MyClinic hospital incident management system preview",
      accent: "#2dd4bf",
      previewUrl: "behance.net/gallery/166041523/My-Clinic",
      source: "Behance Case Study",
      eyebrow: "Clinical Incident & RCA Flows",
      stats: [
        { label: "Incident Intake", value: "Guided" },
        { label: "Root-Cause", value: "Tracked" },
        { label: "Dashboards", value: "Role-Based" },
      ],
      modules: ["Department Routing", "RCA Workflows", "Hospital Staff Views", "Audit Reports"],
    },
  },
  {
    title: "Opus Virtual Offices",
    summary:
      "A service and conversion-focused business website designed to make nationwide virtual office offerings, 650+ locations, and next steps clear and effortless for visitors.",
    tags: ["UI/UX Design", "Responsive Web", "Conversion UX", "SEO"],
    link: "https://www.opusvirtualoffices.com/",
    region: "United States",
    type: "Business Web Platform",
    platform: "Web",
    company: "Espirit Technologies Pvt Ltd.",
    metric: "650+ locations",
    thumbnail: {
      layout: "image",
      src: "https://www.opusvirtualoffices.com/affiliate-program-opus-landing.webp",
      alt: "Opus Virtual Offices website displayed on desktop and mobile devices",
      accent: "#8bbb92",
      previewUrl: "opusvirtualoffices.com",
      source: "Live Website",
      eyebrow: "Nationwide Virtual Offices",
      stats: [
        { label: "Locations", value: "650+" },
        { label: "Focus", value: "Conversion UX" },
        { label: "Plan", value: "All-Inclusive" },
      ],
      modules: ["Location Discovery", "Clear Pricing", "Responsive Funnel"],
    },
  },
  {
    title: "Stall Management System",
    summary:
      "SaaS-based exhibition management platform used to manage more than 2,500 stalls annually with Admin and Staff dashboards, stall allotment, reporting, user management, and email templates.",
    tags: ["Photoshop", "HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    link: "https://www.behance.net/ramdasbhasker",
    region: "Events / SaaS",
    type: "Exhibition SaaS Platform",
    platform: "SaaS Web",
    company: "Espirit Technologies Pvt Ltd.",
    metric: "2,500+ stalls/yr",
    thumbnail: {
      layout: "exhibition",
      alt: "Stall Management System SaaS dashboard preview",
      accent: "#f59e0b",
      previewUrl: "behance.net/ramdasbhasker",
      source: "SaaS Platform",
      eyebrow: "Exhibition Operations Suite",
      stats: [
        { label: "Annual Stalls", value: "2,500+" },
        { label: "Portals", value: "Admin + Staff" },
        { label: "Templates", value: "Reusable UI" },
      ],
      modules: ["Stall Allotment", "Exhibitor Directory", "Reporting", "Email Templates"],
    },
  },
  {
    title: "SpecPDM (Specpage)",
    summary:
      "Enterprise product lifecycle and process management solution supporting compliance, manufacturing, quality assurance, bill-of-materials, and supply-chain workflows.",
    tags: ["UI/UX Design", "Information Architecture", "Photoshop", "Illustrator"],
    link: "https://www.behance.net/gallery/103202631/Specpage",
    region: "Enterprise / Global",
    type: "Enterprise PLM UX",
    platform: "Enterprise",
    company: "Espirit Technologies Pvt Ltd.",
    metric: "PLM Workflows",
    thumbnail: {
      layout: "enterprise-plm",
      alt: "SpecPDM enterprise product lifecycle management UX preview",
      accent: "#60a5fa",
      previewUrl: "behance.net/gallery/103202631/Specpage",
      source: "Behance Case Study",
      eyebrow: "PLM & Compliance Architecture",
      stats: [
        { label: "Bill of Materials", value: "Structured" },
        { label: "Compliance", value: "QA Ready" },
        { label: "UX Scope", value: "Enterprise IA" },
      ],
      modules: ["Spec Calculations", "Right-Click Flows", "BOM Hierarchy", "Supply Chain"],
    },
  },
  {
    title: "TX Safety Supply",
    summary:
      "Complete UI/UX redesign and front-end implementation of an industrial safety e-commerce platform with customized WooCommerce functionality, product discovery, and mobile conversions.",
    tags: ["WordPress", "WooCommerce", "UI/UX Redesign", "Responsive Design"],
    link: "https://cssdevhub.com/txsafetysupply/",
    region: "United States",
    type: "Industrial E-Commerce",
    platform: "E-Commerce",
    company: "Espirit Technologies Pvt Ltd.",
    metric: "Full Redesign",
    thumbnail: {
      layout: "ecommerce",
      alt: "TX Safety Supply industrial e-commerce platform preview",
      accent: "#fb923c",
      previewUrl: "cssdevhub.com/txsafetysupply",
      source: "E-Commerce",
      eyebrow: "WooCommerce Storefront Redesign",
      stats: [
        { label: "Platform", value: "WooCommerce" },
        { label: "Mobile UX", value: "Modernized" },
        { label: "Goal", value: "Conversions" },
      ],
      modules: ["Catalog Filters", "Custom Product UI", "Mobile Checkout", "SEO Structure"],
    },
  },
  {
    title: "Marubeni Corporation",
    summary:
      "Enterprise corporate web experience redesigned with clean information architecture, responsive front-end implementation, and clear navigation across global business divisions.",
    tags: ["UI/UX Design", "Front-End", "Enterprise Web", "Responsive Design"],
    link: "https://www.marubeni.com/en/",
    region: "Global",
    type: "Enterprise Web Platform",
    platform: "Web",
    company: "Espirit Technologies Pvt Ltd.",
    metric: "Global Enterprise",
    thumbnail: {
      layout: "corporate",
      alt: "Marubeni Corporation global enterprise web platform preview",
      accent: "#38bdf8",
      previewUrl: "marubeni.com/en",
      source: "Live Website",
      eyebrow: "Global Corporate Architecture",
      stats: [
        { label: "Reach", value: "Global" },
        { label: "Design", value: "Responsive" },
        { label: "Craft", value: "Enterprise UI" },
      ],
      modules: ["Division Hubs", "Editorial Grid", "Accessible Nav", "Responsive Layout"],
    },
  },
  {
    title: "Elemica",
    summary:
      "Complex B2B digital supply chain technology platform spanning multiple solutions and industries, redesigned to communicate its technical proposition simply and clearly.",
    tags: ["B2B UX", "Information Architecture", "Front-End", "SEO"],
    link: "https://elemica.com/",
    region: "Global",
    type: "B2B Supply Chain Web",
    platform: "Web",
    company: "Espirit Technologies Pvt Ltd.",
    metric: "Multi-Industry B2B",
    thumbnail: {
      layout: "corporate",
      alt: "Elemica digital supply chain web platform preview",
      accent: "#818cf8",
      previewUrl: "elemica.com",
      source: "Live Website",
      eyebrow: "Digital Supply Chain B2B UX",
      stats: [
        { label: "Domain", value: "Supply Chain" },
        { label: "Clarity", value: "B2B Focused" },
        { label: "Architecture", value: "Scalable" },
      ],
      modules: ["Solution Matrix", "Industry Paths", "Lead Conversion", "Clean Hierarchy"],
    },
  },
  {
    title: "PRGX Global",
    summary:
      "Enterprise website serving multiple audiences, industries, and profit-recovery solutions, built around clear user journeys and structured information architecture.",
    tags: ["Enterprise UX", "User Journeys", "Information Architecture", "Front-End"],
    link: "https://www.prgx.com/",
    region: "Global",
    type: "Enterprise Analytics Web",
    platform: "Web",
    company: "Espirit Technologies Pvt Ltd.",
    metric: "S2P & Profit UX",
    thumbnail: {
      layout: "corporate",
      alt: "PRGX Global enterprise website preview",
      accent: "#a78bfa",
      previewUrl: "prgx.com",
      source: "Live Website",
      eyebrow: "Multi-Audience Enterprise Journeys",
      stats: [
        { label: "Focus", value: "S2P & Audit" },
        { label: "UX", value: "Guided Paths" },
        { label: "Scale", value: "Enterprise" },
      ],
      modules: ["Audience Routing", "Solution Hubs", "Resource Library", "Responsive UI"],
    },
  },
  {
    title: "Green Dot",
    summary:
      "Consumer-facing financial services and mobile banking website where clarity, trust signals, and product-focused UX guide everyday banking decisions.",
    tags: ["FinTech UX", "Product Design", "Responsive Design", "Accessibility"],
    link: "https://www.greendot.com/",
    region: "United States",
    type: "Consumer FinTech Web",
    platform: "Web",
    company: "Espirit Technologies Pvt Ltd.",
    metric: "Financial Trust UX",
    thumbnail: {
      layout: "corporate",
      alt: "Green Dot mobile banking and financial services website preview",
      accent: "#22c55e",
      previewUrl: "greendot.com",
      source: "Live Website",
      eyebrow: "Consumer Banking & Trust UX",
      stats: [
        { label: "Sector", value: "FinTech" },
        { label: "Priority", value: "Clarity & Trust" },
        { label: "UX", value: "Product-First" },
      ],
      modules: ["Product Cards", "Account Flows", "Trust Hierarchy", "Mobile-First UI"],
    },
  },
];

function ShowcasePreview({ project }: { project: Project }) {
  const { accent, eyebrow, source, stats, modules } = project.thumbnail;

  return (
    <div
      className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden p-4 sm:p-5"
      style={{
        background: `radial-gradient(circle at 86% 14%, ${accent}2b, transparent 42%), linear-gradient(150deg, #0b1620 0%, #09131a 56%, #071117 100%)`,
      }}
    >
      <div className="terrain-grid pointer-events-none absolute inset-0 opacity-[0.09]" />

      {/* Top workspace chrome */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]"
          style={{
            borderColor: `${accent}48`,
            backgroundColor: `${accent}16`,
            color: accent,
          }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
          {eyebrow}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
          {source}
        </span>
      </div>

      {/* Middle UI blueprint card */}
      <div className="relative z-10 my-3 grid grid-cols-3 gap-2 sm:gap-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2.5 backdrop-blur-md"
          >
            <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
              {stat.label}
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-white sm:text-base">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom module strip */}
      <div className="relative z-10 flex flex-wrap items-center gap-1.5">
        {modules.map((mod) => (
          <span
            key={mod}
            className="rounded-md border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[10px] text-white/75"
          >
            {mod}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectThumbnail({ project }: { project: Project }) {
  return (
    <div
      className="relative overflow-hidden rounded-[1.35rem] border border-[var(--surface-border)] bg-[#071a17]"
      style={{
        boxShadow: `inset 0 0 0 1px ${project.thumbnail.accent}22, 0 20px 60px ${project.thumbnail.accent}18`,
      }}
    >
      <div className="flex h-11 items-center gap-3 border-b border-white/10 bg-[#23283a] px-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-[#111827] px-3 py-1.5">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: project.thumbnail.accent }}
          />
          <span className="text-caption truncate font-mono text-white/72">
            {project.thumbnail.previewUrl}
          </span>
        </div>
      </div>

      {project.thumbnail.layout === "image" && project.thumbnail.src ? (
        <div className="relative aspect-[16/10] overflow-hidden bg-[#eef1f5]">
          <div className="absolute inset-0 opacity-25 terrain-grid" />
          <img
            src={project.thumbnail.src}
            alt={project.thumbnail.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="relative z-10 h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between bg-gradient-to-t from-black/72 to-transparent px-4 pb-3 pt-10">
            <span className="text-caption font-mono uppercase tracking-[0.22em] text-white/78">
              {project.thumbnail.source}
            </span>
            <span className="text-caption font-mono uppercase tracking-[0.22em] text-white/78">
              {project.type}
            </span>
          </div>
        </div>
      ) : (
        <ShowcasePreview project={project} />
      )}
    </div>
  );
}

export default function Projects({ limit }: { limit?: number }) {
  const router = useRouter();
  const visibleProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <section id="projects" className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_5%,color-mix(in_srgb,var(--color-accent)_14%,transparent),transparent_26%),radial-gradient(circle_at_86%_28%,color-mix(in_srgb,var(--color-secondary)_10%,transparent),transparent_22%)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ScrollReveal mode="inView" className="max-w-3xl">
          <p className="section-kicker">Selected Projects</p>
          <h2 className="section-heading mt-4 text-[var(--color-text)]">
            SaaS, healthcare, enterprise &amp; e-commerce products shipped to real users.
          </h2>
          <p className="text-body-lg prose-measure mt-6 text-[var(--color-text-muted)]">
            Featured UI/UX case studies from Behance alongside live enterprise
            and e-commerce web platforms crafted over the last decade.
          </p>
        </ScrollReveal>

        <div className="mt-9 grid min-w-0 gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <ScrollReveal
              key={`${project.title}-${project.link}`}
              mode="inView"
              direction="up"
              delay={index * 0.05}
              className="min-w-0"
            >
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -8 }}
                className="story-card group block w-full min-w-0 rounded-[1.1rem] p-3 sm:rounded-[1.8rem] sm:p-5"
              >
                <ProjectThumbnail project={project} />

                <div className="relative z-10 min-w-0 p-2 pt-5 sm:p-4 sm:pt-6">
                  <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
                    <p className="text-caption min-w-0 max-w-full break-words font-mono uppercase tracking-[0.18em] text-[var(--color-primary)] sm:tracking-[0.24em]">
                      {project.region}
                    </p>
                    <span className="text-caption max-w-full rounded-full border border-[var(--surface-border)] px-2.5 py-1 font-mono uppercase tracking-[0.12em] text-[var(--color-text-muted)] sm:px-3 sm:tracking-[0.2em]">
                      {project.platform} / {project.metric}
                    </span>
                  </div>

                  <h3 className="mt-4 break-words text-xl font-semibold leading-tight text-[var(--color-text)] sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="text-caption mt-3 break-words font-mono tracking-[0.12em] text-[var(--color-text-muted)] sm:tracking-[0.22em]">
                    Built at <strong className="text-[var(--color-primary)]">{project.company}</strong>
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[var(--color-text-muted)] sm:text-base sm:leading-8">
                    {project.summary}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--surface-border)] bg-[var(--control-bg)] px-3 py-1 text-xs text-[var(--color-text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--surface-border)] pt-5">
                    <span className="text-caption font-mono uppercase tracking-[0.16em] text-[var(--color-text-muted)] sm:tracking-[0.24em]">
                      {project.thumbnail.source}
                    </span>
                    <span className="text-caption font-mono uppercase tracking-[0.16em] text-[var(--color-text)] transition-transform group-hover:translate-x-1 sm:tracking-[0.24em]">
                      View
                    </span>
                  </div>
                </div>
              </motion.a>
            </ScrollReveal>
          ))}
        </div>

        {limit ? (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <SpecularButton
              size="md"
              radius={999}
              onClick={() => router.push("/projects")}
              className="view-all-projects-button"
              tintOpacity={0}
              textColor="var(--primary-action-text)"
              lineColor="#ffffff"
              baseColor="#3f5a4a"
              proximity={220}
            >
              View all 10 projects
              <span aria-hidden="true">-&gt;</span>
            </SpecularButton>
          </div>
        ) : null}
      </div>
    </section>
  );
}
