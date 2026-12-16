"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUp, Github, Mail } from "lucide-react";

const identities = [
  "Full-stack engineer",
  "Tech enthusiast",
  "Problem solver",
  "Always learning",
];

export function PortfolioHero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-4rem)] overflow-hidden border-b border-slate-200/80 bg-[#f1f3f8]"
    >
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1440px] items-center gap-8 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-10 lg:px-14 lg:pb-20 lg:pt-14">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto flex h-[330px] w-full max-w-[390px] items-end justify-center overflow-hidden border border-slate-200 bg-[#e6e9f0] sm:h-[440px] lg:h-[590px] lg:max-w-[430px]"
        >
          <div className="absolute inset-0 bg-[linear-gradient(rgba(20,50,78,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(20,50,78,0.04)_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-white/70 blur-3xl" />
          <Image
            src="/silas-portrait.svg"
            alt="Abstract monochrome illustration representing Silas"
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 430px"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#e6e9f0] via-[#e6e9f0]/70 to-transparent p-5 pt-20 sm:p-7 sm:pt-24">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Software engineer
              </p>
              <p className="mt-1 text-lg font-semibold tracking-[-0.04em] text-slate-900">
                Silas
              </p>
            </div>
            <span className="border border-slate-300/80 bg-white/70 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-slate-600 backdrop-blur">
              Benue · Nigeria
            </span>
          </div>
          <span className="absolute left-5 top-5 border border-white/80 bg-white/60 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-slate-600 backdrop-blur sm:left-7 sm:top-7">
            Portfolio / 2026
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
          className="py-8 lg:py-12"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
            A bit about me
          </p>
          <h1 className="mt-4 text-[clamp(3rem,6vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.07em] text-slate-950">
            About Me
          </h1>
          <span className="mt-5 block h-1 w-16 rounded-full bg-[#153a59]" />

          <div className="mt-8 max-w-3xl space-y-5 text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8">
            <p>
              I’m a full-stack software engineer who enjoys creating
              meaningful digital experiences. I care about writing clean,
              efficient code and building products that feel simple to use.
            </p>
            <p>
              From shaping APIs and data models to polishing the interface, I
              like seeing ideas through from the first sketch to a dependable
              release. I’m driven by curious questions, real-world problems,
              and the chance to keep learning.
            </p>
          </div>

          <div className="mt-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Core identity
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {identities.map((identity, index) => (
                <motion.span
                  key={identity}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + index * 0.08, duration: 0.35 }}
                  className="rounded-full border border-slate-300 bg-white/75 px-4 py-2 text-xs font-medium text-slate-700 shadow-[0_2px_8px_rgba(15,23,42,0.035)] transition-all hover:-translate-y-0.5 hover:border-[#153a59]/40 hover:text-[#153a59]"
                >
                  {identity}
                </motion.span>
              ))}
            </div>
          </div>

          <Link
            href="#work"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#153a59] transition-colors hover:text-cyan-700"
          >
            Explore selected work
            <span aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </div>

      <div className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 sm:flex lg:right-6">
        <SocialLink href="https://github.com/allpilar" label="GitHub">
          <Github size={18} />
        </SocialLink>
        <SocialLink href="mailto:9shila@gmail.com" label="Email Silas">
          <Mail size={18} />
        </SocialLink>
        <SocialLink href="#home" label="Back to top">
          <ArrowUp size={18} />
        </SocialLink>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-[0_6px_18px_rgba(15,23,42,0.1)] transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:text-[#153a59]"
    >
      {children}
    </a>
  );
}
