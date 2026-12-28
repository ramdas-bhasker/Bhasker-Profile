import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import Projects from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Projects | Bhasker Ramdas",
  description:
    "Explore SaaS, healthcare, enterprise, and e-commerce UI/UX & front-end projects by Bhasker Ramdas.",
};

export default function ProjectsPage() {
  return (
    <main className="relative pt-16">
      <Navbar />
      <Projects />
      <Footer />
    </main>
  );
}