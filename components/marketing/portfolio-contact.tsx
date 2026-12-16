"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

export function PortfolioContact() {
  return (
    <section id="contact" className="relative overflow-hidden border-b border-white/[0.06]">
      <div className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-cyan-400/[0.035] blur-[120px]" />
      <div className="relative mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="grid gap-10 lg:grid-cols-[0.4fr_1fr]"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cyan-300/70">
            03 / Let’s connect
          </p>
          <div>
            <h2 className="max-w-4xl text-[clamp(2.7rem,6vw,6rem)] font-medium leading-[0.93] tracking-[-0.07em]">
              Have an idea?
              <br />
              <span className="text-white/40">Let’s make it real.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/45 sm:text-lg sm:leading-8">
              I’m open to new opportunities, thoughtful collaborations, and
              interesting projects. Tell me what you’re working on.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex min-h-12 items-center gap-3 bg-cyan-300 px-5 text-sm font-medium text-black transition-colors hover:bg-white"
            >
              <Mail size={16} />
              Get in touch
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.08] pt-5 text-sm text-white/45 sm:flex-row sm:items-center sm:gap-8">
              <a
                href="mailto:9shila@gmail.com"
                className="transition-colors hover:text-cyan-200"
              >
                9shila@gmail.com
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} className="text-cyan-300/80" />
                Benue, Nigeria
              </span>
              <span className="inline-flex items-center gap-2 text-white/55">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                Open for new projects
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
