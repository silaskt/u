"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { HeroNetwork } from "./hero-network";

const rise = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export function PortfolioHero() {
  return (
    <section className="relative min-h-[calc(100svh-4rem)] overflow-hidden border-b border-white/[0.06]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-[15%] h-[500px] w-[500px] rounded-full bg-cyan-400/[0.035] blur-[130px]" />
        <div className="absolute bottom-[-10%] right-0 h-[500px] w-[500px] rounded-full bg-violet-500/[0.025] blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:70px_70px] [mask-image:linear-gradient(to_bottom,black,transparent_95%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] items-center px-5 pb-16 pt-28 sm:px-8 lg:px-10 lg:pb-20">
        <div className="grid w-full items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-0">
          <div className="relative z-10 max-w-3xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={rise}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mb-7 flex flex-wrap items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-white/45"
            >
              <span className="h-px w-8 bg-cyan-300/70" />
              <span>Full-stack software engineer</span>
              <span className="inline-flex items-center gap-2 border border-cyan-300/20 bg-cyan-300/[0.06] px-2.5 py-1 text-cyan-200">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.8)]" />
                Open to opportunities
              </span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={rise}
              transition={{ delay: 0.1, duration: 0.75, ease: "easeOut" }}
              className="max-w-3xl text-[clamp(3.2rem,8vw,7.2rem)] font-medium leading-[0.9] tracking-[-0.075em]"
            >
              Crafting digital
              <br />
              <span className="text-white/45">experiences</span>
              <br />
              with purpose.
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={rise}
              transition={{ delay: 0.22, duration: 0.65, ease: "easeOut" }}
              className="mt-8 max-w-xl text-base leading-7 text-white/55 sm:text-lg sm:leading-8"
            >
              Hi, I’m Silas. I build performant, accessible web apps with a
              focus on thoughtful backend engineering, great developer
              experience, and clean design.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={rise}
              transition={{ delay: 0.34, duration: 0.65, ease: "easeOut" }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <HeroLink href="#work" primary>
                View my work
              </HeroLink>
              <HeroLink href="/contact">Get in touch</HeroLink>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={rise}
              transition={{ delay: 0.48, duration: 0.65, ease: "easeOut" }}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/[0.08] pt-5 text-xs text-white/40"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} className="text-cyan-300/80" />
                Benue, Nigeria
              </span>
              <span>JavaScript · TypeScript · PHP · Java</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.9, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[560px] lg:pl-8"
          >
            <HeroNetwork />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute bottom-[11%] left-[5%] border border-white/10 bg-[#08090a]/90 px-4 py-3 backdrop-blur-xl sm:left-0"
            >
              <p className="text-[9px] uppercase tracking-[0.18em] text-white/35">
                Current focus
              </p>
              <p className="mt-1 text-sm text-white/80">
                Reliable products, end to end.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-6 left-5 hidden items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-white/30 sm:flex sm:left-8 lg:left-10"
      >
        <span className="flex h-8 w-8 items-center justify-center border border-white/10">
          <ArrowDown size={13} />
        </span>
        Scroll to explore
      </motion.a>
    </section>
  );
}

function HeroLink({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <Link
      href={href}
      className={[
        "group inline-flex min-h-12 items-center justify-center gap-3 px-5 text-sm font-medium transition-all duration-300",
        primary
          ? "bg-white text-black hover:bg-white/90"
          : "border border-white/10 bg-white/[0.03] text-white hover:border-white/20 hover:bg-white/[0.06]",
      ].join(" ")}
    >
      {children}
      <ArrowRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </Link>
  );
}
