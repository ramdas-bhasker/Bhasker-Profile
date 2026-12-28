"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ScrollReveal from "@/components/effects/ScrollReveal";

const principles = [
  {
    title: "Clarity before decoration",
    text: "Every wireframe, user flow, and interface pattern exists to reduce friction and help users complete real tasks effortlessly.",
  },
  {
    title: "Design that survives code",
    text: "Working across Figma design systems and production front-end code ensures every layout, breakpoint, and edge case ships intact.",
  },
  {
    title: "Accessible & conversion-ready",
    text: "Semantic HTML, WCAG-minded usability, cross-browser reliability, and SEO performance are built into the foundation from day one.",
  },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const hazeY = useTransform(scrollYProgress, [0, 1], [-20, 28]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <motion.div
        style={{ y: hazeY }}
        className="pointer-events-none absolute left-0 top-16 hidden h-80 w-80 rounded-full bg-[rgba(42,131,95,0.08)] blur-[90px] md:block"
      />

      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal mode="inView" className="max-w-3xl">
          <p className="section-kicker">About</p>
          <h2 className="section-heading mt-4 text-[var(--color-text)]">
            Turning complex business requirements into intuitive digital products.
          </h2>
          <p className="text-body-lg prose-measure mt-6 text-[var(--color-text-muted)]">
            With 10+ years across SaaS, enterprise, healthcare, marketplace, and
            e-commerce platforms, my work bridges user-centered UX design and
            scalable, responsive front-end engineering.
          </p>
        </ScrollReveal>

        <div className="mt-9 grid gap-5 sm:mt-10 lg:grid-cols-[1.15fr_0.85fr]">
          <ScrollReveal>
            <div className="story-card rounded-[1.4rem] p-6 sm:rounded-[2rem] sm:p-8 lg:p-10">
              <p className="text-caption font-mono uppercase tracking-[0.28em] text-[var(--color-primary)]">
                Field notes
              </p>
              <div className="mt-6 space-y-4 text-[var(--color-text-muted)] sm:mt-8 sm:space-y-5">
                <p className="text-lg leading-8 text-[var(--color-text)]">
                  My strongest work sits where UX design discipline and modern
                  front-end implementation overlap.
                </p>
                <p className="leading-8">
                  From UX research, information architecture, and Figma design
                  systems to production React.js, Tailwind CSS, Bootstrap 5, and
                  WordPress/WooCommerce builds, I partner with product, SEO, and
                  engineering teams to deliver interfaces that perform after
                  launch.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid gap-4">
            {principles.map((item, index) => (
              <ScrollReveal
                key={item.title}
                direction={index === 0 ? "right" : "up"}
                mode="inView"
                delay={index * 0.08}
              >
                <div className="panel-shell rounded-[1.6rem] p-6">
                  <p className="text-caption font-mono uppercase tracking-[0.24em] text-primary">
                    Principle {index + 1}
                  </p>
                  <h3 className="text-card-title mt-3 text-text">{item.title}</h3>
                  <p className="mt-3 leading-7 text-text-muted">
                    {item.text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
