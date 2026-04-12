"use client";

import { services } from "@/components/portfolio/data";
import { Reveal, Stagger, StaggerItem } from "@/components/portfolio/reveal";
import { SectionHeading } from "@/components/portfolio/section-heading";
import {
    ArrowUpRight,
    Figma,
    LayoutTemplate,
    Search,
    SquareStack,
    Wrench,
} from "lucide-react";

const iconMap = {
  layout: LayoutTemplate,
  wireframe: SquareStack,
  research: Search,
  system: Figma,
  refresh: ArrowUpRight,
  tools: Wrench,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-28 pt-18 lg:scroll-mt-32 lg:pt-[12.5rem]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[100px]">
        <Reveal>
          <SectionHeading eyebrow="Services" title="Services I Provide" />
        </Reveal>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-2 min-[1440px]:grid-cols-[repeat(3,minmax(0,397px))] min-[1440px]:justify-between">
          {services.map((service) => {
            const Icon = iconMap[service.icon];

            return (
              <StaggerItem key={service.title}>
                <article className="group relative min-h-[265px] overflow-hidden rounded-[16px] border border-[rgba(239,69,2,0.24)] bg-[#050505] p-5 shadow-[0_0_0_1px_rgba(239,69,2,0.04),0_18px_56px_rgba(0,0,0,0.32)] transition duration-500 hover:-translate-y-1.5 hover:border-[rgba(239,69,2,0.42)]">
                  <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,rgba(239,69,2,0),rgba(239,69,2,0.9),rgba(239,69,2,0))] opacity-0 transition duration-500 group-hover:opacity-100" />
                  <div className="mb-6 flex size-12 items-center justify-center rounded-xl border border-[rgba(239,69,2,0.22)] bg-[rgba(255,255,255,0.02)] transition duration-500 group-hover:bg-[rgba(239,69,2,0.08)]">
                    <Icon className="size-5 text-[#ff7a3c]" />
                  </div>
                  <h3 className="text-[1.45rem] font-semibold tracking-[-0.04em] text-white lg:text-[1.5rem]">
                    {service.title}
                  </h3>
                  <ul className="mt-5 space-y-2.5">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm leading-6 text-white/74 lg:text-[0.98rem]"
                      >
                        <span className="size-1.5 rounded-full bg-[#ef4502]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
