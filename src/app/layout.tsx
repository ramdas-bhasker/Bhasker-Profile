import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display, Fraunces, Poppins } from "next/font/google";
import ClickSpark from "@/components/effects/ClickSpark";
import LiquidGlassTracker from "@/components/effects/LiquidGlassTracker";
import StartExperience from "@/components/effects/StartExperience";
import StartProjectTab from "@/components/effects/StartProjectTab";
import PortfolioChat from "@/components/portfolio-chat/PortfolioChat";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const fraunce = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunce",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bhasker Ramdas | Senior UI/UX Designer & Front-End Developer",
  description:
    "Explore the portfolio of Bhasker Ramdas — a Senior UI/UX Designer & Front-End Developer with 10+ years of experience crafting SaaS, enterprise, healthcare, and e-commerce digital products.",
  keywords: [
    "Bhasker Ramdas",
    "Senior UI/UX Designer",
    "Front-End Developer",
    "Figma",
    "Design Systems",
    "React.js",
    "Tailwind CSS",
    "WordPress",
    "WooCommerce",
  ],
  openGraph: {
    title: "Bhasker Ramdas | UI/UX & Front-End Portfolio",
    description: "Senior UI/UX Designer & Front-End Developer (10+ Years)",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var t=localStorage.getItem("portfolio-theme");if(t!=="midnight"&&t!=="daylight"){t="midnight";}document.documentElement.dataset.theme=t;}catch(e){}',
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetBrainsMono.variable} ${playfairDisplay.variable} ${fraunce.variable} ${poppins.variable} antialiased`}
      >
        <ClickSpark
          sparkColor="#cfe4d1"
          sparkSize={12}
          sparkRadius={20}
          sparkCount={10}
          duration={460}
          extraScale={1.15}
        >
          <div className="noise-overlay" />
          <StartExperience />
          {children}
          <StartProjectTab />
          <PortfolioChat />
          <LiquidGlassTracker />
        </ClickSpark>
      </body>
    </html>
  );
}
