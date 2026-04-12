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
        {/* Left vertical line perfectly stopping at the horizontal line */}
        <div className="absolute left-[88px] top-[2px] h-[565px] w-px bg-[linear-gradient(180deg,rgba(255,255,255,0.2),rgba(255,255,255,0))]">
          <div className="absolute bottom-[0px] left-[-1.5px] h-[4px] w-[4px] rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.7)]" />
        </div>
        <div className="absolute left-[748px] top-[-83px] h-[683px] w-px bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0))]" />
        {/* Horizontal line crossing below the text exactly */}
        <div className="absolute left-0 top-[567px] h-px w-[800px] bg-[linear-gradient(90deg,rgba(255,255,255,0.25),rgba(255,255,255,0.01))]">
          <div className="absolute left-[0px] top-[-1.5px] h-[4px] w-[4px] rounded-full bg-white/90 shadow-[0_0_8px_rgba(255,255,255,0.7)]" />
        </div>
      </div>

      <div className="px-5 sm:px-8 lg:pl-[100px] lg:pr-0">
        <div className="grid items-start gap-8 lg:grid-cols-[632px_919px] lg:gap-0">
          <motion.div style={{ y: copyY }}>
            <Reveal
              className="relative z-20 max-w-[39rem] pt-6 sm:pt-10 lg:px-[9px] lg:pt-[13.2rem]"
              delay={0.05}
            >
              <motion.h1
                className="mb-6 text-[clamp(4.5rem,8vw,7.5rem)] font-semibold leading-none tracking-tight text-white"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                Hello
              </motion.h1>
              <motion.p
                className="max-w-[500px] text-[16px] italic leading-relaxed text-white/80 sm:text-[18px] lg:ml-[6px] lg:text-[21px] lg:leading-[34px]"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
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
              className="relative mx-auto aspect-[919/871] w-full max-w-[34rem] overflow-visible bg-transparent shadow-none lg:w-[919px] lg:max-w-none"
              initial={{ scale: 1.04, opacity: 0, x: 30 }}
              animate={{ scale: 1, opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                y: imageY,
                WebkitMaskImage:
                  "radial-gradient(circle at 64% 30%, black 0 60%, rgba(0,0,0,0.98) 76%, transparent 100%)",
                maskImage:
                  "radial-gradient(circle at 64% 30%, black 0 60%, rgba(0,0,0,0.98) 76%, transparent 100%)",
              }}
            >
              <div className="absolute inset-[-8%]">
                <Image
                  alt="Portrait of Abu Rayhan"
                  fill
                  priority
                  className="object-cover object-[63%_16%] opacity-100"
                  src={portfolioTheme.heroImage}
                />
              </div>
            </motion.div>
          </RevealScale>
        </div>
      </div>

      <div className="px-5 sm:px-8 lg:px-[100px]">
        <motion.div style={{ y: nameY }}>
          <Reveal className="relative z-20 mt-4 lg:mt-[-1.4rem]" delay={0.18}>
            <div className="relative overflow-hidden">
              <div className="relative">
                <h2 className="text-[clamp(4.6rem,12vw,12rem)] font-bold leading-[0.82] tracking-normal text-white/[0.05]">
                  Abu Rayhan
                </h2>
                <motion.h2
                  className="absolute inset-0 text-[clamp(4.6rem,12vw,12rem)] font-bold leading-[0.82] tracking-normal text-white/[0.07]"
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 43%, rgba(0,0,0,1) 100%)",
                  }}
                >
                  Abu Rayhan
                </motion.h2>
              </div>
              <motion.p
                className="mt-4 text-center text-[1rem] tracking-wide text-[#EF4502] sm:text-[1.1rem] lg:pr-[14px] lg:text-right lg:text-[22px]"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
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
