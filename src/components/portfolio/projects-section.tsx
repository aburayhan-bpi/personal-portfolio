"use client";

import {
  portfolioTheme,
  projectFilters,
  projects,
} from "@/components/portfolio/data";
import { Reveal } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState(projectFilters[0]);

  const visibleProjects = useMemo(() => {
    if (activeFilter === projectFilters[0]) {
      return projects;
    }

    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="mt-18 scroll-mt-28 lg:mt-50 lg:scroll-mt-32"
    >
      <div className="mx-auto w-full max-w-360 overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,rgba(239,69,2,0.12)_0%,rgba(239,69,2,0.04)_22%,rgba(0,0,0,0)_58%)] px-5 py-10 sm:px-8 lg:px-24.75 lg:py-14">
        <Reveal>
          <SectionHeading
            eyebrow="My Work"
            title="Features Projects"
            align="center"
          />
        </Reveal>

        <Reveal className="mt-8" delay={0.08}>
          <div className="mx-auto flex max-w-190.25 flex-wrap items-center justify-center gap-3">
            {projectFilters.map((filter, index) => (
              <motion.button
                key={filter}
                className={cn(
                  "relative min-h-10.75 cursor-pointer overflow-hidden rounded-[12px] border px-4 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4502]/55",
                  activeFilter === filter
                    ? "border-[rgba(239,69,2,0.38)] text-white shadow-[inset_0_0_0_1px_rgba(239,69,2,0.24),0_10px_24px_rgba(239,69,2,0.08)]"
                    : "border-[rgba(239,69,2,0.16)] bg-transparent text-white/76 hover:-translate-y-0.5 hover:border-[rgba(239,69,2,0.34)] hover:bg-[rgba(239,69,2,0.08)] hover:text-white hover:shadow-[0_10px_24px_rgba(0,0,0,0.16)]",
                )}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => setActiveFilter(filter)}
              >
                {activeFilter === filter ? (
                  <motion.span
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(239,69,2,0.22),rgba(239,69,2,0.08))]"
                    layoutId="project-filter-active"
                    transition={{ type: "spring", stiffness: 480, damping: 34 }}
                  />
                ) : null}
                <span className="relative z-10">{filter}</span>
              </motion.button>
            ))}
          </div>
        </Reveal>

        <motion.div
          className="mt-12 grid gap-6 lg:grid-cols-2 min-[1440px]:grid-cols-[repeat(3,minmax(0,398px))] min-[1440px]:justify-between"
          layout
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project) => (
              <motion.article
                key={project.title}
                layout
                className="group overflow-hidden rounded-[16px] border p-2 shadow-[0_28px_70px_rgba(0,0,0,0.3)] transition duration-300"
                style={{
                  backgroundImage: project.gradient,
                  borderColor: portfolioTheme.accent,
                }}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.97 }}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.28 }}
              >
                <div className="relative overflow-hidden rounded-[1rem] bg-white">
                  <motion.img
                    alt={project.title}
                    className="h-60 w-full object-cover lg:h-[18.6rem]"
                    src={project.image}
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.45 }}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,0.22))] opacity-0 transition duration-500 group-hover:opacity-100" />
                  <div className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-xl bg-white text-[#ef4502] shadow-[0_5px_18px_rgba(0,0,0,0.12)] transition duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
                    <ArrowUpRight className="size-5" />
                  </div>
                </div>
                <div className="space-y-3 px-1 pb-1 pt-3 text-white">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[1.15rem] font-semibold tracking-[-0.04em] lg:text-[1.45rem]">
                      {project.title}
                    </h3>
                    <span className="rounded-full border border-white/18 px-3 py-1 text-[0.72rem] uppercase tracking-[0.18em] text-white/70 transition group-hover:border-white/28 group-hover:text-white">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-sm leading-6 text-white/90 transition duration-300 group-hover:text-white lg:text-base lg:leading-7">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal
          className="mt-10 flex items-center justify-center gap-4"
          delay={0.1}
        >
          <button
            className="flex size-10 items-center justify-center rounded-full border border-transparent text-white/70 transition hover:-translate-y-0.5 hover:border-[rgba(239,69,2,0.24)] hover:bg-white/5 hover:text-white"
            type="button"
          >
            <ArrowLeft className="size-4" />
          </button>
          {["1", "2", "3", "4"].map((page, index) => (
            <button
              key={page}
              className={`rounded-full px-2 py-1 text-sm transition hover:-translate-y-0.5 ${index === 0 ? "text-white" : "text-white/45 hover:text-white/75"}`}
              type="button"
            >
              {page}
            </button>
          ))}
          <button
            className="flex size-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:-translate-y-0.5 hover:border-[rgba(239,69,2,0.36)] hover:bg-white/5 hover:text-white"
            type="button"
          >
            <ArrowRight className="size-4" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
