"use client";

import {
    aboutCopy,
    portfolioTheme,
    socials,
    stats,
} from "@/components/portfolio/data";
import { Reveal, Stagger, StaggerItem } from "@/components/portfolio/reveal";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
    FaBehance,
    FaDribbble,
    FaFacebookF,
    FaFigma,
    FaInstagram,
    FaLinkedinIn,
} from "react-icons/fa";

const iconMap = {
  behance: FaBehance,
  dribbble: FaDribbble,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  figma: FaFigma,
  instagram: FaInstagram,
};

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-28 pt-18 lg:scroll-mt-32 lg:pt-50">
      <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-25">
        <Reveal>
          {/* <SectionHeading eyebrow="About me" title="About Me" align="center" /> */}
          <p className="text-3xl font-bold text-center">About Me</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:items-start min-[1440px]:grid-cols-[608px_609px] min-[1440px]:justify-between">
          <Reveal className="rounded-[16px] border border-[rgba(239,69,2,0.36)] bg-black p-4 shadow-[0_0_0_1px_rgba(239,69,2,0.05),0_20px_60px_rgba(0,0,0,0.28)] sm:p-5 lg:min-h-110.25 lg:p-6">
            <div className="relative mb-8 size-20 overflow-hidden rounded-full">
              <Image
                alt="Abu Rayhan"
                fill
                className="object-cover object-[50%_12%]"
                src={portfolioTheme.heroImage}
              />
            </div>
            <h3 className="text-[clamp(2.2rem,4vw,3.6rem)] font-semibold tracking-[-0.05em] text-white">
              {aboutCopy.title}
            </h3>
            <p className="mt-6 max-w-136 text-base leading-8 text-white/78 lg:text-[1.08rem] lg:leading-9">
              {aboutCopy.body}
            </p>

            <div className="mt-8 space-y-4">
              <Button
                asChild
                className="min-h-23 w-full justify-start rounded-[16px] bg-[linear-gradient(180deg,#ef4502_0%,rgba(18,18,18,0)_100%)] px-5 py-5 text-left text-xl font-semibold text-[#ff6d2d] shadow-none transition hover:-translate-y-0.5 hover:bg-[linear-gradient(180deg,#ff5d15_0%,rgba(18,18,18,0)_100%)] hover:text-white"
              >
                <Link href="#">
                  <span className="flex flex-col items-start gap-2">
                    <Download className="size-6 text-white" />
                    <span>My Resume</span>
                  </span>
                </Link>
              </Button>

              <div className="min-h-18 rounded-[16px] border border-[rgba(239,69,2,0.24)] px-5 py-5">
                <div className="flex min-h-8 items-center gap-3 text-base font-semibold text-white lg:text-[1.1rem]">
                  <Mail className="size-5 text-white" />
                  <span className="break-all">{aboutCopy.email}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="space-y-6">
            <Stagger className="grid gap-6 sm:grid-cols-2 min-[1440px]:grid-cols-[repeat(3,187px)] min-[1440px]:justify-between">
              {socials.map((social) => {
                const Icon = iconMap[social.icon];

                return (
                  <StaggerItem key={social.label}>
                    <motion.div
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.28 }}
                    >
                      <Link
                        href={social.href}
                        className="flex min-h-32.75 flex-col items-center justify-center rounded-[16px] border border-[rgba(239,69,2,0.2)] bg-[rgba(255,255,255,0.02)] p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-[rgba(239,69,2,0.42)] hover:bg-[rgba(239,69,2,0.08)] hover:shadow-[0_20px_55px_rgba(239,69,2,0.08)]"
                      >
                        <Icon className="mb-3 size-5 text-[#ff8a52]" />
                        <span className="text-base font-medium text-white">
                          {social.label}
                        </span>
                      </Link>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </Stagger>

            <div className="grid gap-6 sm:grid-cols-2">
              {stats.map((stat, index) => (
                <Reveal
                  key={stat.label}
                  className="rounded-[16px] border border-[rgba(239,69,2,0.22)] bg-[rgba(255,255,255,0.02)] p-6 min-[1440px]:min-h-23.25"
                  delay={0.08 * (index + 1)}
                >
                  <p className="text-[2.6rem] font-semibold tracking-[-0.06em] text-[#ff8a52]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-white/68">{stat.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
