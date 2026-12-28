import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact | Bhasker Ramdas",
  description:
    "Get in touch with Bhasker Ramdas to discuss UI/UX design, design systems, React.js front-end, or WordPress/WooCommerce projects.",
};

export default function ContactPage() {
  return (
    <main className="relative pt-16">
      <Navbar />
      <Contact />
      <Footer />
    </main>
  );
}
