"use client";

import { motion } from "framer-motion";
import { bhaskerContact } from "@/data/bhasker";

type SocialIconName = "behance" | "linkedin" | "github" | "email" | "phone";

const socials: { label: string; href: string; icon: SocialIconName }[] = [
  { label: "Behance", href: bhaskerContact.behance, icon: "behance" },
  { label: "LinkedIn", href: bhaskerContact.linkedin, icon: "linkedin" },
  { label: "GitHub", href: bhaskerContact.github, icon: "github" },
  { label: "Email", href: `mailto:${bhaskerContact.email}`, icon: "email" },
  { label: "Phone", href: bhaskerContact.phoneHref, icon: "phone" },
];

function SocialIcon({ name }: { name: SocialIconName }) {
  const iconClassName =
    "relative z-10 h-4 w-4 transition-transform duration-300 group-hover:scale-110";

  if (name === "behance") {
    return (
      <svg
        aria-hidden="true"
        className={iconClassName}
        viewBox="0 0 576 512"
        fill="currentColor"
      >
        <path d="M232 237.2c31.8-15.2 48.4-38.2 48.4-74 0-70.6-52.6-87.8-113.3-87.8H0v354.4h171.8c64.4 0 124.9-30.9 124.9-102.9 0-44.5-21.1-77.4-64.7-89.7zM77.9 135.9H151c28.1 0 53.4 7.9 53.4 40.5 0 30.1-19.7 42.2-47.5 42.2h-79v-82.7zm83.3 233.7H77.9V272h84.9c34.3 0 56 14.3 56 50.6 0 35.8-25.9 47-57.6 47zm358.5-240.7H376V94h143.7v34.9zM576 305.2c0-75.9-44.4-139.2-124.9-139.2-78.2 0-131.3 58.8-131.3 135.8 0 79.9 50.3 134.7 131.3 134.7 61.3 0 101-27.6 120.1-86.3H509c-6.7 21.9-34.3 33.5-55.7 33.5-41.3 0-63-24.2-63-65.3h185.1c.3-4.2 .6-8.7 .6-13.2zM390.4 274c2.3-33.7 24.7-54.8 58.5-54.8 35.4 0 53.2 20.8 56.2 54.8H390.4z" />
      </svg>
    );
  }

  if (name === "github") {
    return (
      <svg
        aria-hidden="true"
        className={iconClassName}
        viewBox="0 0 512 512"
        fill="currentColor"
      >
        <path d="M173.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3 .3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5 .3-6.2 2.3zm44.2-1.7c-2.9 .7-4.9 2.6-4.6 4.9 .3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM252.8 8C114.1 8 8 113.3 8 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 391.5 8 252.8 8z" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg
        aria-hidden="true"
        className={iconClassName}
        viewBox="0 0 448 512"
        fill="currentColor"
      >
        <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
      </svg>
    );
  }

  if (name === "phone") {
    return (
      <svg
        aria-hidden="true"
        className={iconClassName}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={iconClassName}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function SocialButton({ label, href, icon }: (typeof socials)[number]) {
  const isDirectAction = href.startsWith("mailto:") || href.startsWith("tel:");

  return (
    <motion.a
      href={href}
      target={isDirectAction ? undefined : "_blank"}
      rel={isDirectAction ? undefined : "noopener noreferrer"}
      aria-label={label}
      title={label}
      whileTap={{ scale: 0.94 }}
      className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--color-text-muted)] transition-all duration-500 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
    >
      <span className="absolute inset-0 rounded-full bg-[var(--color-primary)] opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-20" />
      <SocialIcon name={icon} />
    </motion.a>
  );
}

export default function SocialLinks({
  className = "",
  showLabel = true,
}: {
  className?: string;
  showLabel?: boolean;
}) {
  const icons = (
    <div className="flex gap-4">
      {socials.map((social) => (
        <SocialButton key={social.label} {...social} />
      ))}
    </div>
  );

  if (!showLabel) {
    return <div className={className}>{icons}</div>;
  }

  return (
    <div className={`flex flex-col gap-6 md:items-end ${className}`.trim()}>
      <p className="text-caption font-mono font-bold uppercase tracking-[0.4em] text-[var(--color-text-muted)]">
        Social &amp; portfolio
      </p>
      {icons}
    </div>
  );
}
