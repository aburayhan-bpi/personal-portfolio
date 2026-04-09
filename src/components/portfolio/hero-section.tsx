"use client";

import { aboutCopy, portfolioTheme } from "@/components/portfolio/data";
import { Reveal, RevealScale } from "@/components/portfolio/reveal";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 96]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -72]);

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto max-w-[1440px] pt-6 lg:pt-[2.8rem]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[980px] overflow-visible lg:block">
        <div className="absolute left-1/2 top-[-22rem] h-[52rem] w-screen -translate-x-1/2 bg-[radial-gradient(circle_at_15%_18%,rgba(239,69,2,0.78),rgba(239,69,2,0.22)_18%,rgba(239,69,2,0.08)_32%,rgba(0,0,0,0)_68%)] blur-[124px]" />
        <div className="absolute left-[88px] top-[2px] h-[683px] w-px bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0))]" />
        <div className="absolute left-[748px] top-[-83px] h-[683px] w-px bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0))]" />
        <div className="absolute left-0 top-[567px] h-px w-[800px] bg-[linear-gradient(90deg,rgba(255,255,255,0.12),rgba(255,255,255,0))]" />
      </div>

      <div className="px-5 sm:px-8 lg:pl-[100px] lg:pr-0">
        <div className="grid items-end gap-8 lg:grid-cols-[632px_919px] lg:gap-0">
          <motion.div style={{ y: copyY }}>
            <Reveal
              className="relative z-20 max-w-[39rem] pt-6 sm:pt-10 lg:px-[9px] lg:pt-[13.2rem]"
              delay={0.05}
            >
              <motion.h1
                className="text-[clamp(4.1rem,7vw,6.25rem)] font-medium leading-[0.9] tracking-[-0.078em] text-white"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                Hello
              </motion.h1>
              <motion.p
                className="mt-2 max-w-[39rem] text-[15px] italic leading-8 text-white/82 sm:text-[17px] sm:leading-[2rem] lg:ml-[6px] lg:mt-0 lg:text-[24px] lg:leading-[38px]"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {aboutCopy.heroIntro}
              </motion.p>
            </Reveal>
          </motion.div>

          <RevealScale
            className="relative z-10 lg:justify-self-end lg:pl-8"
            delay={0.12}
          >
            <motion.div
              className="relative mx-auto aspect-[919/871] w-full max-w-[34rem] overflow-hidden rounded-[2rem] bg-black shadow-[0_28px_90px_rgba(0,0,0,0.5)] lg:w-[919px] lg:max-w-none lg:rounded-none"
              initial={{ scale: 1.04, opacity: 0, x: 30 }}
              animate={{ scale: 1, opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              style={{ y: imageY }}
              whileHover={{ scale: 1.015 }}
            >
              <Image
                alt="Portrait of Abu Rayhan"
                fill
                priority
                className="object-cover object-center"
                src={portfolioTheme.heroImage}
              />
            </motion.div>
          </RevealScale>
        </div>
      </div>

      <div className="px-5 sm:px-8 lg:px-[100px]">
        <motion.div style={{ y: nameY }}>
          <Reveal className="relative z-20 mt-4 lg:mt-[-1.4rem]" delay={0.18}>
            <div className="relative overflow-hidden">
              <div className="relative">
                <h2 className="text-[clamp(4.6rem,12vw,11.875rem)] font-semibold leading-[0.82] tracking-[-0.095em] text-white/9">
                  Abu Rayhan
                </h2>
                <motion.h2
                  className="absolute inset-0 text-[clamp(4.6rem,12vw,11.875rem)] font-semibold leading-[0.82] tracking-[-0.095em] text-white/10"
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.94) 43%, rgba(0,0,0,1) 100%)",
                  }}
                >
                  Abu Rayhan
                </motion.h2>
              </div>
              <motion.p
                className="mt-2 text-center text-[0.72rem] uppercase tracking-[0.24em] text-[#ff8a52] lg:pr-[14px] lg:text-right lg:text-[18px]"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                User Interface &amp; Experience Designer
              </motion.p>
            </div>
          </Reveal>
        </motion.div>
      </div>
    </section>
  );
}
