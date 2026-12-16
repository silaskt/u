"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

export function PortfolioContact() {
  return (
    <section id="contact" className="relative overflow-hidden border-b border-slate-200 bg-[#f1f3f8] text-slate-900">
      <div className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-cyan-700/[0.045] blur-[120px]" />
      <div className="relative mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="grid gap-10 lg:grid-cols-[0.4fr_1fr]"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#153a59]/75">
            03 / Let’s connect
          </p>
          <div>
            <h2 className="max-w-4xl text-[clamp(2.7rem,6vw,6rem)] font-medium leading-[0.93] tracking-[-0.07em]">
              Have an idea?
              <br />
              <span className="text-slate-400">Let’s make it real.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              I’m open to new opportunities, thoughtful collaborations, and
              interesting projects. Tell me what you’re working on.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-black px-6 text-sm font-medium text-white transition-colors hover:bg-[#153a59]"
            >
              <Mail size={16} />
              Get in touch
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <div className="mt-10 flex flex-col gap-4 border-t border-slate-200 pt-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:gap-8">
              <a
                href="mailto:9shila@gmail.com"
                className="transition-colors hover:text-[#153a59]"
              >
                9shila@gmail.com
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} className="text-[#153a59]" />
                Benue, Nigeria
              </span>
              <span className="inline-flex items-center gap-2 text-slate-600">
                <span className="h-1.5 w-1.5 rounded-full bg-[#153a59]" />
                Open for new projects
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
