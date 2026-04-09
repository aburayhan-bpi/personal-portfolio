"use client";

import { AboutSection } from "@/components/portfolio/about-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { portfolioTheme } from "@/components/portfolio/data";
import { FaqSection } from "@/components/portfolio/faq-section";
import { HeroSection } from "@/components/portfolio/hero-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { SectionNav } from "@/components/portfolio/section-nav";
import { ServicesSection } from "@/components/portfolio/services-section";
import { motion } from "framer-motion";

export function PortfolioPage() {
  return (
    <div
      className="min-h-screen overflow-x-hidden bg-[#050505] text-white"
      style={{ backgroundColor: portfolioTheme.background }}
    >
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 -top-88 h-224 w-4xl -translate-x-176 rounded-full bg-[radial-gradient(circle,rgba(239,69,2,0.28),rgba(239,69,2,0)_70%)] blur-[140px]" />
        <div className="absolute left-1/2 -top-32 h-216 w-216 -translate-x-72 rounded-full bg-[radial-gradient(circle,rgba(239,69,2,0.08),rgba(239,69,2,0)_72%)] blur-[140px]" />
        <div className="absolute -bottom-64 -right-48 h-144 w-xl rounded-full bg-[radial-gradient(circle,rgba(239,69,2,0.08),rgba(239,69,2,0)_72%)] blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(239,69,2,0.06),transparent_26%)]" />
      </div>
      <motion.main
        className="relative pb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        <HeroSection />
        <div className="mx-auto mt-4 max-w-360 px-5 sm:px-8 lg:-mt-0.5 lg:px-25">
          <SectionNav />
        </div>
        <ServicesSection />
        <AboutSection />
        <ProjectsSection />
        <FaqSection />
        <ContactSection />
      </motion.main>
    </div>
  );
}
