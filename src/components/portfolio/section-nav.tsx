"use client";

import { navItems } from "@/components/portfolio/data";
import { Reveal } from "@/components/portfolio/reveal";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function SectionNav() {
  const [activeSection, setActiveSection] = useState(navItems[0]?.label ?? "");
  const [isScrollingToSection, setIsScrollingToSection] = useState(false);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace("#", ""));

    const updateActiveSection = () => {
      if (isScrollingToSection) {
        return;
      }

      const scrollPosition = window.scrollY + window.innerHeight * 0.34;

      const currentSection = sectionIds
        .map((id) => document.getElementById(id))
        .filter((section): section is HTMLElement => Boolean(section))
        .map((section) => ({
          id: section.id,
          top: section.getBoundingClientRect().top + window.scrollY,
        }))
        .filter((section) => scrollPosition >= section.top)
        .at(-1);

      if (!currentSection) {
        setActiveSection(navItems[0]?.label ?? "");
        return;
      }

      const matchedItem = navItems.find(
        (item) => item.href === `#${currentSection.id}`,
      );

      if (matchedItem) {
        setActiveSection(matchedItem.label);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });

    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [isScrollingToSection]);

  const handleScrollTo = (href: string, label: string) => {
    setActiveSection(label);
    setIsScrollingToSection(true);

    const target = document.getElementById(href.replace("#", ""));

    if (target instanceof HTMLElement) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.setTimeout(() => {
          setIsScrollingToSection(false);
        }, 650);
      });
    }
  };

  return (
    <Reveal className="hidden lg:block" delay={0.05}>
      <motion.div
        className="mx-auto flex h-15.75 w-fit items-center rounded-[54px] border border-white/8 bg-[rgba(255,255,255,0.08)] px-3 py-3 shadow-[0_18px_54px_rgba(0,0,0,0.32)] backdrop-blur-xl"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-2">
          {navItems.map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
            >
              <button
                className={cn(
                  "group relative inline-flex min-h-9.75 cursor-pointer items-center gap-2 rounded-full px-5 text-[17px] leading-[1.45] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4502]/60 focus-visible:ring-offset-0",
                  activeSection === item.label
                    ? "bg-[rgba(239,69,2,0.12)] text-white shadow-[inset_0_0_0_1px_rgba(239,69,2,0.28),0_8px_24px_rgba(239,69,2,0.08)]"
                    : "text-[#9c8f87] hover:-translate-y-0.5 hover:bg-[rgba(255,255,255,0.06)] hover:text-white hover:shadow-[0_8px_24px_rgba(0,0,0,0.18)]",
                )}
                type="button"
                onClick={() => handleScrollTo(item.href, item.label)}
              >
                {activeSection === item.label ? (
                  <motion.span
                    className="absolute inset-0 rounded-full bg-[linear-gradient(180deg,rgba(239,69,2,0.2),rgba(239,69,2,0.06))]"
                    layoutId="section-nav-active"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
                <span
                  className={cn(
                    "relative z-10 size-1.5 rounded-full transition",
                    activeSection === item.label
                      ? "bg-[#ef4502]"
                      : "bg-transparent group-hover:bg-[#ef4502]/80",
                  )}
                />
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Reveal>
  );
}
