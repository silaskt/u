"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ExternalLink, Layers, Sparkles, X, CheckCircle2 } from "lucide-react";

export interface WorkProject {
  id: string;
  title: string;
  category: "SaaS" | "E-Commerce" | "Web Apps" | "Management";
  description: string;
  fullDetails: string;
  demoUrl: string;
  tags: string[];
  metrics: string;
  highlights: string[];
  imageBg: string;
}

const PROJECTS: WorkProject[] = [
  {
    id: "p1",
    title: "Smart CRM & Lead Intelligence",
    category: "SaaS",
    description: "Enterprise contact management, multi-stage pipelines, automated tagging, and real-time deal tracking.",
    fullDetails: "Built for high-velocity teams, Smart CRM provides automated contact tagging, custom lead scoring, integration webhooks, and analytics dashboards to streamline revenue operations.",
    demoUrl: "https://demo-crm.allpilar.xyz/",
    tags: ["Next.js", "MongoDB", "Tailwind CSS", "Webhooks"],
    metrics: "40% faster deal closing",
    highlights: [
      "Custom contact pipeline columns",
      "Tag-based contact segmenting",
      "Automated follow-up scheduling",
      "Real-time analytics telemetry"
    ],
    imageBg: "from-cyan-900/40 via-slate-900 to-black" 
  },
  {
    id: "p2",
    title: "Church Management & Payment Portal",
    category: "Management",
    description: "Hierarchical user role system, automated member tracking, recurring contributions, and financial reporting.",
    fullDetails: "A multi-tenant platform featuring granular role-based access control (RBAC), pledge tracking, automated donation receipts, and real-time event check-ins.",
    demoUrl: "https://demo-church.allpilar.xyz/",
    tags: ["React", "Node.js", "Payment Gateways", "RBAC"],
    metrics: "100% automated receipts",
    highlights: [
      "Multi-level administrator permissions",
      "Integrated donor billing streams",
      "Member attendance logging",
      "Exportable financial statement generator"
    ],
    imageBg: "from-blue-900/40 via-slate-900 to-black"
  },
  {
    id: "p3",
    title: "Modern Interactive Resume Builder",
    category: "Web Apps",
    description: "Real-time document previewer, customizable typography schemes, dynamic section ordering, and PDF generation.",
    fullDetails: "A client-side web application enabling job seekers to craft ATS-compliant resume layouts with real-time live preview and instant vector PDF export.",
    demoUrl: "https://demo-resume.allpilar.xyz/",
    tags: ["Next.js", "TypeScript", "PDF Engine", "Tailwind"],
    metrics: "< 50ms render latency",
    highlights: [
      "Live side-by-side editing canvas",
      "ATS-friendly PDF export engine",
      "Custom color & typography tokens",
      "Zero server state offline mode"
    ],
    imageBg: "from-purple-900/40 via-slate-900 to-black"
  },
  {
    id: "p4",
    title: "Enterprise E-Commerce Scaffold",
    category: "E-Commerce",
    description: "High-performance store interface for hardware and tech products with stock indexing and instant search.",
    fullDetails: "Designed for high inventory throughput with instant client-side filtering, cart drawer persistence, secure checkout flow, and inventory state sync.",
    demoUrl: "https://demo-ecom.allpilar.xyz/",
    tags: ["Next.js", "Zustand", "Stripe API", "CSS Modules"],
    metrics: "99.9% conversion uptime",
    highlights: [
      "Sub-100ms faceted filter searches",
      "Persistent state cart drawer",
      "Multi-currency checkout support",
      "Mobile-optimized grid layouts"
    ],
    imageBg: "from-emerald-900/40 via-slate-900 to-black"
  },
  {
    id: "p5",
    title: "Analytical Operations Dashboard UI",
    category: "Web Apps",
    description: "Dark-mode data visualization suite featuring real-time charts, geographical heatmaps, and system logs.",
    fullDetails: "Custom dashboard control panel built with modular chart widgets, customizable data ranges, server telemetry monitoring, and audit log exports.",
    demoUrl: "https://demo-dash.allpilar.xyz/",
    tags: ["React", "Chart.js", "Tailwind CSS", "REST API"],
    metrics: "60 FPS animated charts",
    highlights: [
      "Interactive time-series line graphs",
      "Country distribution breakdown",
      "Filterable activity logs",
      "Configurable widget grids"
    ],
    imageBg: "from-indigo-900/40 via-slate-900 to-black"
  },
  {
    id: "p6",
    title: "AllPilar Core SaaS Landing Architecture",
    category: "SaaS",
    description: "High-conversion product marketing page with dynamic feature grids, customer quotes, and interactive CTAs.",
    fullDetails: "Lightweight, SEO-focused landing template designed for rapid SaaS deployment with built-in dark mode aesthetics and accessible interactive elements.",
    demoUrl: "https://demo-one.allpilar.xyz/",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "SEO"],
    metrics: "100/100 Lighthouse Performance",
    highlights: [
      "Semantically optimized HTML5 build",
      "Dynamic interactive pricing table",
      "Sub-second page loading speed",
      "Responsive fluid typography"
    ],
    imageBg: "from-teal-900/40 via-slate-900 to-black"
  }
];

const CATEGORIES = ["All", "SaaS", "E-Commerce", "Web Apps", "Management"] as const;

export function Work() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);

  const filteredProjects = activeCategory === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="relative border-b border-white/[0.06] bg-[#050505]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-40">
        
        {/* Section Header */}
        <div className="grid gap-10 lg:grid-cols-[0.45fr_1fr]">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cyan-300/70">
              02 / Work & Portfolio
            </p>
          </div>

          <div>
            <h2 className="max-w-4xl text-[clamp(2.5rem,5vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.065em] text-white">
              Engineered software systems.
              <br />
              <span className="text-white/40">Tested in production.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-7 text-white/45 sm:text-lg sm:leading-8">
              Explore our recent web platforms, SaaS tools, and custom applications built with robust backend architectures and sleek digital experiences.
            </p>
          </div>
        </div>

        {/* Filter Category Tabs */}
        <div className="mt-16 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-6">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={[
                  "relative px-4 py-2 text-xs uppercase tracking-[0.14em] transition-all duration-300",
                  isActive
                    ? "text-cyan-200"
                    : "text-white/45 hover:text-white/80"
                ].join(" ")}
              >
                {category}
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryBorder"
                    className="absolute inset-0 border border-cyan-300/30 bg-cyan-300/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Work Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative flex flex-col justify-between border border-white/[0.08] bg-white/[0.02] p-7 transition-all duration-500 hover:border-white/20 hover:bg-white/[0.04]"
              >
                {/* Image Gradient Preview */}
                <div className={`relative mb-6 h-48 w-full overflow-hidden border border-white/[0.06] bg-gradient-to-br ${project.imageBg} p-5 flex flex-col justify-between`}>
                  <div className="flex items-center justify-between">
                    <span className="border border-white/10 bg-black/40 px-2.5 py-1 text-[9px] uppercase tracking-[0.15em] text-cyan-300">
                      {project.category}
                    </span>
                    <span className="text-[10px] font-medium tracking-[0.1em] text-white/50">
                      {project.metrics}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h4 className="text-lg font-medium text-white/90 group-hover:text-white">
                      {project.title}
                    </h4>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                </div>

                {/* Info & Content */}
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-sm leading-relaxed text-white/50 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech Tags */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-white/[0.08] bg-white/[0.02] px-2 py-1 text-[9px] uppercase tracking-[0.12em] text-white/40"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-medium uppercase tracking-[0.14em] text-white/60 transition-colors group-hover:text-cyan-300"
                    >
                      Details & Case Study →
                    </button>

                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center border border-white/10 text-white/50 transition-all duration-300 hover:border-white/30 hover:bg-white hover:text-black"
                      title="Open Live Demo"
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl border border-white/15 bg-[#0a0a0c] p-7 sm:p-10 shadow-2xl text-white overflow-hidden"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/15 bg-white/[0.05] text-white/60 transition-all hover:bg-white hover:text-black"
              >
                <X size={18} />
              </button>

              <span className="inline-block border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-cyan-300">
                {selectedProject.category}
              </span>

              <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em] sm:text-3xl text-white">
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/60">
                {selectedProject.fullDetails}
              </p>

              {/* Key Highlights */}
              <div className="mt-6 border-t border-b border-white/[0.08] py-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80 mb-3">
                  Architecture & Features
                </p>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {selectedProject.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-xs text-white/70">
                      <CheckCircle2 size={14} className="text-cyan-300 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags & Demo */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-white/50">
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 bg-cyan-300/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-cyan-200 transition-all hover:bg-cyan-300 hover:text-black"
                >
                  Launch Live Demo
                  <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
