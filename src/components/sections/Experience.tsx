"use client";

import ScrollReveal from "@/components/effects/ScrollReveal";

const experience = [
  {
    period: "Oct 2017 to Present",
    duration: "Current",
    role: "Senior UI/UX Designer & Front-End Developer",
    company: "Espirit Technologies Pvt Ltd.",
    type: "Full-time",
    focus:
      "Leading UI/UX design and front-end development across SaaS, enterprise, healthcare, marketplace, and e-commerce projects — translating business goals into Figma systems, responsive HTML5/Tailwind/Bootstrap interfaces, WordPress/WooCommerce builds, and React.js applications.",
    highlights: [
      "UI/UX & Figma design systems",
      "React.js, Zustand & REST APIs",
      "WordPress & WooCommerce delivery",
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
      "Designed UX-focused websites and web applications across e-commerce, real estate, online examination, social networking, and internal business platforms, partnering closely with engineering teams on practical, usable delivery.",
    highlights: [
      "User flows & wireframing",
      "Responsive interface concepts",
      "Dev-ready usability handoff",
    ],
    skills: ["UI/UX Design", "Wireframing", "Photoshop", "Illustrator", "HTML5", "CSS3"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <ScrollReveal mode="inView" className="max-w-4xl">
          <p className="section-kicker">Experience</p>
          <div className="mt-4 gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(18rem,0.34fr)] lg:items-center">
            <h2 className="section-heading text-[var(--color-text)]">
              Teams, products, releases, and the lessons that came with them.
            </h2>
            <div className="rounded-[1.35rem] border border-[var(--surface-border)] bg-[var(--control-bg)] p-4 mt-5">
              <p className="text-caption font-mono uppercase tracking-[0.22em] text-primary">
                Career track
              </p>
              <p className="mt-3 text-sm leading-6 text-[var(--color-text-muted)]">
                10+ years shaping UX architecture and front-end engineering across enterprise, SaaS, and e-commerce products.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="relative mt-10 sm:mt-12">
          <div className="absolute bottom-8 left-3 top-8 hidden w-px bg-gradient-to-b from-[var(--color-primary)] via-[var(--color-secondary)] to-transparent sm:block" />

          <div className="space-y-5 sm:space-y-6 sm:pl-8">
            {experience.map((item, index) => (
              <ScrollReveal
                key={`${item.company}-${item.period}`}
                mode="inView"
                direction="up"
                delay={index * 0.08}
                fade={false}
              >
                <article className="story-card group relative grid gap-5 rounded-[1.35rem] p-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:rounded-[1.85rem] sm:p-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:p-7">
                  <span className="absolute -left-7 top-7 hidden h-4 w-4 rounded-full border border-[var(--color-primary)] bg-[var(--color-background)] shadow-[0_0_0_6px_color-mix(in_srgb,var(--color-primary)_13%,transparent),0_0_24px_color-mix(in_srgb,var(--color-primary)_46%,transparent)] sm:block" />
                  <div className="relative">
                    <div className="flex flex-wrap items-center gap-2 sm:block">
                      <p className="text-caption font-mono uppercase tracking-[0.22em] text-accent">
                        {item.period}
                      </p>
                      <span
                        className={`rounded-full border px-3 py-1 text-caption font-mono uppercase tracking-[0.16em] sm:mt-4 sm:inline-flex ${
                          item.duration === "Current"
                            ? "border-[color-mix(in_srgb,var(--color-primary)_46%,transparent)] bg-[var(--color-primary)] text-[var(--highlight-text)] shadow-[0_0_24px_color-mix(in_srgb,var(--color-primary)_28%,transparent)]"
                            : "border-[var(--surface-border)] bg-[var(--control-bg)] text-[var(--color-text-muted)]"
                        }`}
                      >
                        {item.duration}
                      </span>
                    </div>
                    <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary-strong">
                      {item.company}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="text-card-title text-primary-strong">
                        {item.role}
                      </h3>
                      <span className="text-caption rounded-full bg-[color-mix(in_srgb,var(--color-secondary)_13%,transparent)] px-3 py-1 font-mono uppercase tracking-[0.16em] text-primary">
                        {item.type}
                      </span>
                    </div>
                    <p className="mt-4 max-w-3xl text-sm leading-7 text-primary sm:text-base sm:leading-8">
                      {item.focus}
                    </p>

                    <div className="mt-5 grid gap-3 md:grid-cols-3">
                      {item.highlights.map((highlight) => (
                        <div
                          key={highlight}
                          className="rounded-xl border border-[var(--surface-border)] bg-[var(--control-bg)] px-4 py-3"
                        >
                          <span className="block text-sm font-medium leading-6 text-primary">
                            {highlight}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[var(--surface-border)] px-3 py-1.5 text-xs text-primary-strong"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
