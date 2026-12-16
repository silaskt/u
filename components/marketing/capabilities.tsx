"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Boxes,
  GraduationCap,
  Layers3,
  Terminal,
} from "lucide-react";

const capabilities = [
  {
    number: "01",
    icon: Terminal,
    title: "Software Engineering",
    description:
      "Scalable applications, APIs, backend systems and software architecture built around real-world requirements.",
    tags: ["Applications", "APIs", "Architecture"],
  },
  {
    number: "02",
    icon: Layers3,
    title: "SaaS Platforms",
    description:
      "Multi-tenant platforms with authentication, billing, workflows, analytics and the infrastructure needed to grow.",
    tags: ["Multi-tenant", "Automation", "Cloud"],
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "Education Technology",
    description:
      "Connected digital systems for schools, educators, administrators and learners.",
    tags: ["School Systems", "LMS", "Academic"],
  },
  {
    number: "04",
    icon: Boxes,
    title: "Digital Products",
    description:
      "Web platforms, internal tools and custom digital products designed around measurable business outcomes.",
    tags: ["Web Apps", "Platforms", "Tools"],
  },
];

export function Capabilities() {
  return (
    <section
      id="services"
      className="relative border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-40">
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-[0.45fr_1fr]">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cyan-300/70">
              What we build
            </p>
          </div>

          <div>
            <h2 className="max-w-4xl text-[clamp(2.75rem,5.5vw,5.75rem)] font-medium leading-[0.95] tracking-[-0.065em]">
              Built for complexity.
              <br />
              <span className="text-white/40">Designed for humans.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-7 text-white/45 sm:text-lg sm:leading-8">
              We combine product thinking, software engineering and
              modern interfaces to turn complex requirements into useful
              digital systems.
            </p>
          </div>
        </div>

        <div className="mt-20 grid border-l border-t border-white/[0.08] md:grid-cols-2">
          {capabilities.map((capability, index) => (
            <CapabilityCard
              key={capability.number}
              {...capability}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CapabilityCard({
  number,
  icon: Icon,
  title,
  description,
  tags,
  index,
}: {
  number: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  title: string;
  description: string;
  tags: string[];
  index: number;
}) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: "easeOut",
      }}
      className="
        group relative min-h-[420px]
        border-b border-r border-white/[0.08]
        p-7 sm:p-9 lg:p-11
      "
    >
      {/* Hover background */}
      <div
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(circle_at_80%_20%,rgba(103,232,249,0.07),transparent_35%)]
          opacity-0
          transition-opacity duration-500
          group-hover:opacity-100
        "
      />

      {/* Header */}
      <div className="relative flex items-start justify-between">
        <span className="text-[10px] tracking-[0.18em] text-white/25">
          {number}
        </span>

        <div
          className="
            flex h-10 w-10 items-center justify-center
            border border-white/[0.08]
            bg-white/[0.03]
            text-white/50
            transition-all duration-500
            group-hover:border-cyan-300/20
            group-hover:bg-cyan-300/[0.05]
            group-hover:text-cyan-200
          "
        >
          <Icon size={17} strokeWidth={1.5} />
        </div>
      </div>

      {/* Mini visual */}
      <div className="relative mt-12 h-14 overflow-hidden">
        <div className="absolute inset-x-0 top-1/2 h-px bg-white/[0.07]" />

        {[0, 1, 2, 3, 4].map((line) => (
          <motion.div
            key={line}
            className="absolute h-px bg-cyan-300/30"
            style={{
              top: `${18 + line * 13}%`,
              left: `${5 + line * 8}%`,
              width: `${25 + line * 10}%`,
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.25 + index * 0.08 + line * 0.06,
              duration: 0.5,
            }}
          />
        ))}

        <div className="absolute right-[14%] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.7)]" />
      </div>

      {/* Main copy */}
      <div className="relative mt-8">
        <h3 className="max-w-md text-2xl font-medium tracking-[-0.04em] sm:text-3xl">
          {title}
        </h3>

        <p className="mt-4 max-w-lg text-sm leading-6 text-white/40 sm:text-[15px]">
          {description}
        </p>
      </div>

      {/* Footer */}
      <div className="relative mt-10 flex items-end justify-between gap-6">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="
                border border-white/[0.08]
                px-2.5 py-1.5
                text-[9px]
                uppercase
                tracking-[0.13em]
                text-white/35
              "
            >
              {tag}
            </span>
          ))}
        </div>

        <span
          className="
            flex h-10 w-10 shrink-0 items-center justify-center
            border border-white/10
            text-white/40
            transition-all duration-300
            group-hover:border-white/25
            group-hover:bg-white
            group-hover:text-black
          "
        >
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </motion.article>
  );
}
