"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";

type Project = {
  title: string;
  category: "Web Apps" | "SaaS" ;
  description: string;
  image: string;
  imageAlt: string;
  url: string;
  stack: string[];
};

const projects: Project[] = [
  {
    title: "Swapgig",
    category: "Web Apps",
    description:
      "A peer-to-peer digital asset marketplace designed to simplify transactions between buyers and sellers. Features a streamlined trading experience with escrow-based transaction protection, secure trade coordination, and a structured workflow for supported digital asset exchanges.",
    image: "/swapgig.png",
    imageAlt: "Swapgig Homepage",
    url: "https://swapgig.vercel.app/",
    stack: ["Nest.js", "PostgreSQL", "REST API"],
  },
  {
    title: "FairCandidate",
    category: "SaaS",
    description:
      "An AI-powered recruitment and assessment platform built to modernize hiring and candidate evaluation. Provides structured assessments, remote interview workflows, automated candidate evaluation, and assessment integrity monitoring to help organizations make more informed hiring decisions.",
    image: "/faircandidate.png",
    imageAlt: "FairCandidate Homepage",
    url: "https://faircandidate.vercel.app/",
    stack: ["Nest.js", "PostgreSQL", "Tailwind CSS"],
  },
  {
    title: "Modern Resume Builder",
    category: "Web Apps",
    description:
      "An intelligent resume creation platform that helps professionals build polished, ATS-friendly resumes with ease. Combines modern resume templates, AI-assisted content generation, guided editing, and streamlined resume customization to simplify the job application process.",
    image: "/resume.png",
    imageAlt: "Modern Resume Builder",
    url: "https://demo-resume.allpilar.xyz/",
    stack: ["TypeScript", "MongoDB", "Tailwind CSS"],
  },
];

const categories = ["All", "Web Apps", "SaaS"] as const;
type Category = (typeof categories)[number];

export function PortfolioWork() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const visibleProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="relative border-b border-slate-200 bg-[#f1f3f8] text-slate-900">
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="grid gap-8 lg:grid-cols-[0.4fr_1fr]"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#153a59]/75">
            01 / Selected work
          </p>
          <div>
            <h2 className="max-w-4xl text-[clamp(2.6rem,5.5vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.065em]">
              Thoughtful products.
              <br />
              <span className="text-slate-400">Built to be useful.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              A selection of web applications and digital products I’ve built,
              from the first interaction to the systems behind it.
            </p>
          </div>
        </motion.div>

        <div
          aria-label="Filter projects"
          className="mt-14 flex flex-wrap gap-2 border-b border-slate-200 pb-5"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={[
                "relative px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors",
                activeCategory === category
                  ? "text-[#153a59]"
                  : "text-slate-500 hover:text-slate-950",
              ].join(" ")}
            >
              {activeCategory === category && (
                <motion.span
                  layoutId="portfolio-filter"
                  className="absolute inset-0 border border-[#153a59]/20 bg-[#153a59]/[0.05]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{category}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.45, delay: index * 0.05, ease: "easeOut" }}
                className="group flex flex-col border border-slate-200 bg-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-[#153a59]/25 hover:bg-white hover:shadow-[0_16px_38px_rgba(15,23,42,0.08)]"
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} project`}
                  className="relative block aspect-[1.65/1] overflow-hidden border-b border-slate-200 bg-slate-200"
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover opacity-90 transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 transition-opacity group-hover:opacity-60" />
                  <span className="absolute left-4 top-4 border border-white/70 bg-white/90 px-2.5 py-1 text-[9px] uppercase tracking-[0.15em] text-[#153a59] backdrop-blur-md">
                    {project.category}
                  </span>
                  <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center border border-white/70 bg-white/90 text-slate-700 backdrop-blur-md transition-all group-hover:border-[#153a59]/30 group-hover:bg-[#153a59] group-hover:text-white">
                    <ArrowUpRight size={16} />
                  </span>
                </a>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex-1">
                    <h3 className="text-xl font-medium tracking-[-0.035em] text-slate-900 transition-colors group-hover:text-[#153a59]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-slate-200 bg-white/60 px-2.5 py-1 text-[9px] uppercase tracking-[0.1em] text-slate-500"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 border-t border-slate-200 pt-4 text-xs font-medium uppercase tracking-[0.13em] text-slate-500 transition-colors hover:text-[#153a59]"
                  >
                    View live project
                    <ExternalLink size={13} />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
