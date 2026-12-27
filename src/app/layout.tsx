import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { CommandPalette } from "@/components/CommandPalette";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ResumeModal } from "@/components/ResumeModal";
import { WorkInspectorModal } from "@/components/WorkInspectorModal";
import { PortfolioUIProvider } from "@/context/PortfolioUIContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nakshatra Jain — Backend & Cloud Engineer",
  description:
    "Portfolio of Nakshatra Jain (Nakkshh) — CS student at VIT Bhopal specializing in Cloud Computing & Automation, Spring Boot microservices, Kafka, Redis, and AWS/OCI infrastructure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("portfolio-theme")||(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <PortfolioUIProvider>
          <Header />
          {children}
          <Footer />
          <CommandPalette />
          <WorkInspectorModal />
          <ResumeModal />
        </PortfolioUIProvider>
      </body>
    </html>
  );
}
