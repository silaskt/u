"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";

type Project = {
  title: string;
  category: "Web Apps" | "SaaS" | "E-Commerce";
  description: string;
  image: string;
  imageAlt: string;
  url: string;
  stack: string[];
};

const projects: Project[] = [
  {
    title: "Smart CRM",
    category: "SaaS",
    description:
      "A clear, fast workspace for organizing contacts, tracking leads, and keeping a growing pipeline moving.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Analytics dashboard on a laptop screen",
    url: "https://demo-crm.allpilar.xyz/",
    stack: ["Next.js", "Firebase", "Tailwind CSS"],
  },
  {
    title: "Resume Builder",
    category: "Web Apps",
    description:
      "An approachable resume editor with a live preview and polished, ready-to-share document exports.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Designer reviewing documents and notes at a desk",
    url: "https://demo-resume.allpilar.xyz/",
    stack: ["Next.js", "TypeScript", "Nodemailer"],
  },
  {
    title: "E-commerce Store",
    category: "E-Commerce",
    description:
      "A responsive storefront experience for browsing products, discovering details, and moving smoothly toward checkout.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Customer making a contactless payment at a checkout",
    url: "https://demo-ecom.allpilar.xyz/",
    stack: ["Next.js", "TypeScript", "MongoDB"],
  },
  {
    title: "Operations Dashboard",
    category: "Web Apps",
    description:
      "A focused analytics interface that brings key activity, geographic data, and operational signals together.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Colorful charts on a digital analytics dashboard",
    url: "https://demo-dash.allpilar.xyz/",
    stack: ["React", "Chart.js", "REST API"],
  },
  {
    title: "Church Management Portal",
    category: "SaaS",
    description:
      "A practical management portal for member records, event attendance, contributions, and reporting.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Small community group gathered outdoors",
    url: "https://demo-church.allpilar.xyz/",
    stack: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "SaaS Product Website",
    category: "Web Apps",
    description:
      "A responsive product landing page that turns a complex software offering into a clear, accessible story.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Bright, modern creative studio workspace",
    url: "https://demo-one.allpilar.xyz/",
    stack: ["Next.js", "Tailwind CSS", "Motion"],
  },
];

const categories = ["All", "Web Apps", "SaaS", "E-Commerce"] as const;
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
