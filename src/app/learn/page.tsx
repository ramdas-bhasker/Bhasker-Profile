import LearnWithMe from "@/components/sections/LearnWithMe";
import Navbar from "@/components/sections/Navbar";

export const metadata = {
  title: "Learn With Me | Bhasker Ramdas",
  description:
    "Explore UI/UX design systems, React.js front-end patterns, Tailwind CSS, and WordPress/WooCommerce best practices from Bhasker Ramdas.",
  keywords: [
    "UI/UX design systems",
    "Figma workflows",
    "React.js front-end",
    "Tailwind CSS",
    "WordPress WooCommerce",
    "front-end developer tips",
  ],
};

export default function LearnPage() {
  return (
    <>
      <Navbar />
      <LearnWithMe />
    </>
  );
}
