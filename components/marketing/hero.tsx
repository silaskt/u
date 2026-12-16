"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { HeroNetwork } from "./hero-network";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden border-b border-white/[0.06]">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-[15%] h-[500px] w-[500px] rounded-full bg-cyan-400/[0.035] blur-[130px]" />

        <div className="absolute bottom-[-10%] right-[0%] h-[500px] w-[500px] rounded-full bg-violet-500/[0.025] blur-[130px]" />

        <div
          className="
            absolute inset-0
            bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)]
            bg-[size:70px_70px]
            [mask-image:linear-gradient(to_bottom,black,transparent_95%)]
          "
        />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] items-center px-5 pb-14 pt-28 sm:px-8 lg:px-10 lg:pb-16 lg:pt-32">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-0">
          {/* Copy */}
          <div className="relative z-10 max-w-3xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{
                duration: 0.6,
                ease: "easeOut",
              }}
              className="
                mb-7 flex items-center gap-3
                text-[10px] font-medium uppercase
                tracking-[0.2em] text-white/40
              "
            >
              <span className="h-px w-8 bg-cyan-300/70" />
              Software Engineering · SaaS · Education Technology
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{
                delay: 0.1,
                duration: 0.75,
                ease: "easeOut",
              }}
              className="
                max-w-3xl
                text-[clamp(3.5rem,8vw,7.5rem)]
                font-medium
                leading-[0.9]
                tracking-[-0.075em]
              "
            >
              Engineering
              <br />
              <span className="text-white/45">Digital</span>
              <br />
              Possibilities.
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{
                delay: 0.22,
                duration: 0.65,
                ease: "easeOut",
              }}
              className="
                mt-8 max-w-xl
                text-base leading-7 text-white/50
                sm:text-lg sm:leading-8
              "
            >
              Ashilaweb designs and engineers scalable software, SaaS
              platforms, web applications and digital systems for modern
              organizations.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{
                delay: 0.34,
                duration: 0.65,
                ease: "easeOut",
              }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <HeroButton href="#contact" primary>
                Start a project
              </HeroButton>

              <HeroButton href="#work">
                Explore our work
              </HeroButton>
            </motion.div>

            {/* Small metadata */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{
                delay: 0.48,
                duration: 0.65,
                ease: "easeOut",
              }}
              className="
                mt-12 grid max-w-lg grid-cols-3
                border-y border-white/[0.08]
              "
            >
              <Metric
                label="Focus"
                value="Software"
              />

              <Metric
                label="Direction"
                value="SaaS"
              />

              <Metric
                label="Specialty"
                value="Education"
              />
            </motion.div>
          </div>

          {/* Visualization */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              delay: 0.45,
              duration: 1,
              ease: "easeOut",
            }}
            className="relative lg:pl-10"
          >
            <HeroNetwork />
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="
          absolute bottom-6 left-5
          hidden items-center gap-3
          text-[10px] uppercase tracking-[0.18em]
          text-white/30
          sm:flex sm:left-8 lg:left-10
        "
      >
        <span className="flex h-8 w-8 items-center justify-center border border-white/10">
          <ArrowDown size={13} />
        </span>

        Scroll to explore
      </motion.div>
    </section>
  );
}

function HeroButton({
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

function Metric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="border-r border-white/[0.08] px-4 py-4 first:pl-0 last:border-r-0">
      <p className="text-[9px] uppercase tracking-[0.18em] text-white/30">
        {label}
      </p>

      <p className="mt-1.5 text-sm text-white/65">{value}</p>
    </div>
  );
}
