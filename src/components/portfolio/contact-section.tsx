"use client";

import { Reveal, RevealScale } from "@/components/portfolio/reveal";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-28 pb-20 pt-18 lg:scroll-mt-32 lg:pb-32 lg:pt-[12.5rem]"
    >
      <div className="pointer-events-none absolute bottom-[-1rem] left-0 right-0 overflow-hidden">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-[clamp(5rem,18vw,14rem)] font-semibold leading-none tracking-[-0.09em] text-white/6 lg:pl-[88px]">
            Thank You
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[100px]">
        <div className="relative z-10 grid gap-10 lg:grid-cols-2 lg:items-start lg:justify-between lg:gap-[54px] min-[1440px]:grid-cols-[578px_608px]">
          <Reveal className="max-w-[36rem]">
            <p
              className="text-[clamp(6rem,17vw,15.625rem)] font-semibold leading-[0.86] tracking-[-0.09em] text-transparent"
              style={{ WebkitTextStroke: "1px rgba(239,69,2,0.9)" }}
            >
              Let&apos;s
            </p>
            <h2 className="mt-2 text-[clamp(1.9rem,2.6vw,31px)] font-bold tracking-[-0.05em] text-[#ef4502]">
              Make Something Awesome Together
            </h2>
            <p className="mt-4 text-[clamp(1.125rem,2.1vw,24px)] leading-[1.3] text-white/82 lg:max-w-[35rem]">
              Whether it&apos;s a quick hello or a big idea, I&apos;d love to
              hear from you.
            </p>
          </Reveal>

          <RevealScale
            className="rounded-[16px] border border-transparent bg-[rgba(238,68,1,0.08)] p-4"
            delay={0.1}
          >
            <form className="space-y-6">
              <motion.label
                className="block"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
              >
                <span className="mb-2 block text-sm font-medium text-white lg:text-base">
                  Name
                </span>
                <input
                  className="h-[51px] w-full rounded-[16px] border border-[#ee4401] bg-[rgba(255,255,255,0.08)] px-4 text-base text-white outline-none transition focus:border-[#ff7a3c] focus:bg-[rgba(255,255,255,0.1)] placeholder:text-white/42"
                  placeholder="Enter your full name"
                  type="text"
                />
              </motion.label>

              <motion.label
                className="block"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.22 }}
              >
                <span className="mb-2 block text-sm font-medium text-white lg:text-base">
                  Email
                </span>
                <input
                  className="h-[51px] w-full rounded-[16px] border border-[#ee4401] bg-[rgba(255,255,255,0.08)] px-4 text-base text-white outline-none transition focus:border-[#ff7a3c] focus:bg-[rgba(255,255,255,0.1)] placeholder:text-white/42"
                  placeholder="Enter your email address"
                  type="email"
                />
              </motion.label>

              <motion.label
                className="block"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.29 }}
              >
                <span className="mb-2 block text-sm font-medium text-white lg:text-base">
                  Message
                </span>
                <textarea
                  className="h-[143px] w-full resize-none rounded-[16px] border border-[#ee4401] bg-[rgba(255,255,255,0.08)] px-4 py-4 text-base text-white outline-none transition focus:border-[#ff7a3c] focus:bg-[rgba(255,255,255,0.1)] placeholder:text-white/42"
                  placeholder="Type your message..."
                />
              </motion.label>

              <Button
                type="button"
                className="h-[51px] rounded-[8px] border-b border-[#ee4401] bg-transparent px-4 py-4 text-left text-base font-semibold text-white shadow-none transition hover:-translate-y-0.5 hover:bg-transparent hover:text-[#ff8a52]"
              >
                Get a Solution
              </Button>
            </form>
          </RevealScale>
        </div>
      </div>
    </section>
  );
}
