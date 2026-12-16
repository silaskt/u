"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Search, ExternalLink, Sparkles, X, Check, Copy, FileText, DollarSign, Code, Zap, BookOpen, Layers } from "lucide-react";

export interface UsefulTool {
  id: string;
  name: string;
  category: "Free Apps & Utilities" | "Resume & Career" | "Invoicing & Finance" | "Coding & Dev Tools" | "Hacks & Cheat Sheets";
  badge: "FREE" | "FREEMIUM" | "OPEN SOURCE";
  description: string;
  fullGuide: string;
  url: string;
  tags: string[];
  icon: any;
}

const TOOLS_CATALOG: UsefulTool[] = [
  {
    id: "tool-1",
    name: "Ashila Interactive Resume Builder",
    category: "Resume & Career",
    badge: "FREE",
    description: "ATS-friendly online resume builder with live dual-canvas preview, custom typography schemes, and vector PDF exports.",
    fullGuide: "Use this free web application to create professional resumes tailored for software engineering and corporate roles. Generates clean PDF documents without requiring account creation.",
    url: "https://demo-resume.allpilar.xyz/",
    tags: ["Resume", "ATS Friendly", "PDF Export", "Free"],
    icon: FileText
  },
  {
    id: "tool-2",
    name: "Reactive Resume",
    category: "Resume & Career",
    badge: "OPEN SOURCE",
    description: "Privacy-first open-source resume generator supporting multiple languages, dynamic templates, and cloud sync.",
    fullGuide: "A community-maintained open-source tool for building structured resumes. Respects user data privacy with local browser storage.",
    url: "https://rxresu.me/",
    tags: ["Open Source", "Resume", "Privacy"],
    icon: FileText
  },
  {
    id: "tool-3",
    name: "Smart CRM & Invoice Generator",
    category: "Invoicing & Finance",
    badge: "FREE",
    description: "Free client billing, project invoice scaffolding, customer tagging, and automated payment receipt generation.",
    fullGuide: "Manage client contracts, track project status, and generate itemized billing invoices for client work.",
    url: "https://demo-crm.allpilar.xyz/",
    tags: ["Invoicing", "CRM", "Billing", "PDF Invoice"],
    icon: DollarSign
  },
  {
    id: "tool-4",
    name: "Invoice Generator by Invoiced",
    category: "Invoicing & Finance",
    badge: "FREE",
    description: "Instant browser-based invoice maker with auto-tax calculations, logo upload, and downloadable PDF invoices.",
    fullGuide: "Create and download clean PDF invoices directly in your browser with zero registration required.",
    url: "https://invoice-generator.com/",
    tags: ["PDF Invoice", "Finance", "No Signup"],
    icon: DollarSign
  },
  {
    id: "tool-5",
    name: "Hoppscotch API Testing Studio",
    category: "Coding & Dev Tools",
    badge: "OPEN SOURCE",
    description: "Ultra-fast, lightweight web API development environment for testing REST, GraphQL, and WebSocket endpoints.",
    fullGuide: "An open-source browser alternative to Postman. Test API routes, inspect HTTP response headers, and generate code snippets instantly.",
    url: "https://hoppscotch.io/",
    tags: ["API Client", "REST", "GraphQL", "Dev Tool"],
    icon: Code
  },
  {
    id: "tool-6",
    name: "Vercel Developer Platform",
    category: "Coding & Dev Tools",
    badge: "FREEMIUM",
    description: "Deploy Next.js, React, and static frontend applications instantly with free global CDN and SSL certificates.",
    fullGuide: "The premier cloud platform for hosting Next.js applications. Includes continuous integration via GitHub commits and free preview deployments.",
    url: "https://vercel.com/",
    tags: ["Hosting", "Next.js", "Serverless", "Free Tier"],
    icon: Zap
  },
  {
    id: "tool-7",
    name: "v0 Generative UI Component Builder",
    category: "Coding & Dev Tools",
    badge: "FREEMIUM",
    description: "AI-powered web interface generator producing copy-pasteable React, Tailwind CSS, and Shadcn UI components.",
    fullGuide: "Prompt v0 with layout ideas to generate production-ready React JSX and Tailwind styling instantly.",
    url: "https://v0.dev/",
    tags: ["AI Tools", "Tailwind", "React", "UI Hacks"],
    icon: Sparkles
  },
  {
    id: "tool-8",
    name: "Supabase Open Source Backend",
    category: "Coding & Dev Tools",
    badge: "FREEMIUM",
    description: "Firebase alternative offering managed PostgreSQL database, authentication, instant REST APIs, and vector storage.",
    fullGuide: "Generous free tier providing a full Postgres database, user auth workflows, and database webhooks for rapid prototyping.",
    url: "https://supabase.com/",
    tags: ["Postgres", "Backend", "Auth", "Free Database"],
    icon: Code
  },
  {
    id: "tool-9",
    name: "DB Diagram & ERD Designer",
    category: "Hacks & Cheat Sheets",
    badge: "FREE",
    description: "Draw database entity relationship diagrams (ERD) using quick declarative code syntax and export SQL scripts.",
    fullGuide: "Design relational database schemas visually using simple textual code. Perfect for mapping SQL tables before building.",
    url: "https://dbdiagram.io/",
    tags: ["SQL", "Database Design", "ERD Generator"],
    icon: Layers
  },
  {
    id: "tool-10",
    name: "Regex101 Regular Expression Studio",
    category: "Hacks & Cheat Sheets",
    badge: "FREE",
    description: "Interactive regex tester with real-time regex breakdown, string matching, syntax highlighters, and cheat sheet.",
    fullGuide: "Test complex regex expressions against input text with full regex explanation, substitution testing, and code generation.",
    url: "https://regex101.com/",
    tags: ["Regex", "Dev Hack", "Cheat Sheet"],
    icon: Zap
  },
  {
    id: "tool-11",
    name: "Carbon Code Snippet Generator",
    category: "Hacks & Cheat Sheets",
    badge: "FREE",
    description: "Create beautiful, high-resolution syntax-highlighted images of your source code snippets for presentations & docs.",
    fullGuide: "Paste code snippets to export polished code images with customizable themes, background gradients, and window frames.",
    url: "https://carbon.now.sh/",
    tags: ["Code Images", "Documentation", "Dev Hack"],
    icon: Code
  },
  {
    id: "tool-12",
    name: "Lucide Open Source Vector Icons",
    category: "Free Apps & Utilities",
    badge: "OPEN SOURCE",
    description: "Clean, consistent, lightweight SVG icon library engineered for React, Next.js, and modern web interfaces.",
    fullGuide: "Over 1,000 pixel-perfect open-source vector icons with customizable stroke width, color, and size props.",
    url: "https://lucide.dev/",
    tags: ["Icons", "React", "SVG", "Open Source"],
    icon: BookOpen
  },
  {
    id: "tool-13",
    name: "Excalidraw",
    category: "Free Apps & Utilities",
    badge: "OPEN SOURCE",
    description: "A fast, hand-drawn-style whiteboard for wireframes, architecture diagrams, brainstorming, and collaborative planning.",
    fullGuide: "Use Excalidraw to sketch flows and system diagrams quickly. The free editor works without an account and lets you export or share your work.",
    url: "https://excalidraw.com/",
    tags: ["Whiteboard", "Wireframes", "Diagrams", "Open Source"],
    icon: Layers
  },
  {
    id: "tool-14",
    name: "Photopea Online Editor",
    category: "Free Apps & Utilities",
    badge: "FREE",
    description: "Browser-based image editor with layered PSD support for quick mockups, social graphics, and lightweight asset edits.",
    fullGuide: "Open common design files in the browser, make focused edits, and export optimized graphics without installing desktop software.",
    url: "https://www.photopea.com/",
    tags: ["Design", "PSD", "Images", "Browser Tool"],
    icon: Sparkles
  },
  {
    id: "tool-15",
    name: "OpenResume",
    category: "Resume & Career",
    badge: "OPEN SOURCE",
    description: "Privacy-conscious resume builder for producing clean, ATS-friendly resumes directly in the browser.",
    fullGuide: "Build a structured resume with focused sections and export it as a polished PDF. Ideal for creating a strong engineering CV quickly.",
    url: "https://www.open-resume.com/",
    tags: ["Resume", "ATS Friendly", "Privacy", "Open Source"],
    icon: FileText
  },
  {
    id: "tool-16",
    name: "Invoice Ninja",
    category: "Invoicing & Finance",
    badge: "OPEN SOURCE",
    description: "Open-source invoicing platform for creating estimates, invoices, client records, and payment workflows.",
    fullGuide: "Useful for freelancers and small teams that need branded billing, reusable products, and client-facing invoice management.",
    url: "https://www.invoiceninja.com/",
    tags: ["Invoices", "Freelance", "Clients", "Open Source"],
    icon: DollarSign
  },
  {
    id: "tool-17",
    name: "StackBlitz",
    category: "Coding & Dev Tools",
    badge: "FREEMIUM",
    description: "Instant cloud development environments for sharing and prototyping JavaScript, TypeScript, React, and Node projects.",
    fullGuide: "Start from a template, share a runnable project URL, and validate an idea without configuring a local development environment.",
    url: "https://stackblitz.com/",
    tags: ["Prototyping", "React", "TypeScript", "Cloud IDE"],
    icon: Code
  },
  {
    id: "tool-18",
    name: "Cloudflare Pages",
    category: "Coding & Dev Tools",
    badge: "FREEMIUM",
    description: "Deploy static sites and full-stack web projects with Git-based workflows, preview URLs, and global delivery.",
    fullGuide: "Connect a repository to create automatic preview deployments and publish fast web experiences from a managed edge platform.",
    url: "https://pages.cloudflare.com/",
    tags: ["Hosting", "CI/CD", "Edge", "Free Tier"],
    icon: Zap
  },
  {
    id: "tool-19",
    name: "JSON Crack",
    category: "Hacks & Cheat Sheets",
    badge: "OPEN SOURCE",
    description: "Visual JSON, YAML, CSV, and XML explorer that turns structured data into readable trees and interactive graphs.",
    fullGuide: "Paste or upload structured data to inspect complex payloads, validate formats, generate types, and export diagrams for documentation.",
    url: "https://jsoncrack.com/",
    tags: ["JSON", "API Debugging", "Data Visualizer", "Open Source"],
    icon: Layers
  },
  {
    id: "tool-20",
    name: "DevDocs",
    category: "Hacks & Cheat Sheets",
    badge: "OPEN SOURCE",
    description: "Fast, searchable API documentation browser that brings popular language and framework references into one interface.",
    fullGuide: "Save frequently used documentation sets and search APIs quickly when working across multiple languages and frameworks.",
    url: "https://devdocs.io/",
    tags: ["Documentation", "API Reference", "Developer Hack"],
    icon: BookOpen
  },
  {
    id: "tool-21",
    name: "Can I Use",
    category: "Hacks & Cheat Sheets",
    badge: "FREE",
    description: "Browser compatibility reference for checking whether HTML, CSS, and JavaScript features are ready for your audience.",
    fullGuide: "Check compatibility before shipping a browser feature, then choose fallbacks or progressive enhancement where needed.",
    url: "https://caniuse.com/",
    tags: ["Browser Support", "CSS", "JavaScript", "Frontend"],
    icon: Check
  },
  {
    id: "tool-22",
    name: "roadmap.sh",
    category: "Resume & Career",
    badge: "OPEN SOURCE",
    description: "Community learning roadmaps and practical guides for frontend, backend, DevOps, AI, and software engineering careers.",
    fullGuide: "Choose a role-based roadmap to turn broad learning goals into an ordered set of skills and projects to practise.",
    url: "https://roadmap.sh/",
    tags: ["Learning", "Career", "Developer Roadmaps", "Open Source"],
    icon: BookOpen
  }
];

const CATEGORIES = [
  "All",
  "Free Apps & Utilities",
  "Resume & Career",
  "Invoicing & Finance",
  "Coding & Dev Tools",
  "Hacks & Cheat Sheets"
] as const;

export function Education({ showAll = false }: { showAll?: boolean }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedTool, setSelectedTool] = useState<UsefulTool | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredTools = useMemo(() => {
    return TOOLS_CATALOG.filter((tool) => {
      const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.tags.some((t) => t.toLowerCase().includes(q)) ||
        tool.badge.toLowerCase().includes(q)
      );
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const visibleTools = showAll ? filteredTools : filteredTools.slice(0, 6);

  const handleCopyLink = (tool: UsefulTool) => {
    navigator.clipboard.writeText(tool.url);
    setCopiedId(tool.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="education" className="relative border-b border-white/[0.06] bg-[#050505]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-40">
        
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-[0.45fr_1fr]">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cyan-300/70">
              Education & Developer Hub
            </p>
          </div>

          <div>
            <h2 className="max-w-4xl text-[clamp(2.5rem,5vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.065em] text-white">
              Free tools, dev hacks &
              <br />
              <span className="text-white/40">curated web resources.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-7 text-white/45 sm:text-lg sm:leading-8">
              A hand-picked directory of free web applications, resume builders, invoicing tools, coding platforms, and engineering cheat sheets.
            </p>
          </div>
        </div>

        {/* Search Bar & Category Controls */}
        <div className="mt-16 space-y-8">
          
          {/* Search Input Box */}
          <div className="relative max-w-2xl">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-white/35">
              <Search size={18} />
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search free tools, resume makers, invoice apps, dev hacks..."
              className="w-full border border-white/10 bg-white/[0.03] py-4 pl-12 pr-10 text-sm text-white placeholder-white/30 focus:border-cyan-300/50 focus:outline-none transition-colors"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-white/40 hover:text-white"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-6">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={[
                    "relative px-4 py-2 text-xs uppercase tracking-[0.14em] transition-all duration-300",
                    isActive ? "text-cyan-200" : "text-white/45 hover:text-white/80"
                  ].join(" ")}
                >
                  {cat}
                  {isActive && (
                    <motion.div
                      layoutId="activeEduCategoryBorder"
                      className="absolute inset-0 border border-cyan-300/30 bg-cyan-300/[0.06]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

        </div>

        {/* Results Counter */}
        <div className="mt-6 flex items-center justify-between text-xs text-white/40">
          <span>
            Showing <strong className="text-white">{visibleTools.length}</strong>{!showAll && filteredTools.length > visibleTools.length ? <> of <strong className="text-white">{filteredTools.length}</strong></> : null} {filteredTools.length === 1 ? "resource" : "resources"}
          </span>

          {searchQuery && (
            <span>
              Search query: <span className="text-cyan-300">"{searchQuery}"</span>
            </span>
          )}
        </div>

        {/* Tools Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleTools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <motion.article
                  key={tool.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className="group relative flex flex-col justify-between border border-white/[0.08] bg-white/[0.02] p-7 transition-all duration-500 hover:border-white/20 hover:bg-white/[0.04]"
                >
                  <div>
                    {/* Top Info */}
                    <div className="flex items-center justify-between">
                      <span className={[
                        "px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em]",
                        tool.badge === "FREE" ? "border border-cyan-300/30 bg-cyan-300/10 text-cyan-300" :
                        tool.badge === "OPEN SOURCE" ? "border border-emerald-400/30 bg-emerald-400/10 text-emerald-300" :
                        "border border-purple-400/30 bg-purple-400/10 text-purple-300"
                      ].join(" ")}>
                        {tool.badge}
                      </span>

                      <div className="flex h-8 w-8 items-center justify-center border border-white/10 bg-white/[0.03] text-white/50 transition-colors group-hover:border-cyan-300/30 group-hover:text-cyan-300">
                        <Icon size={16} />
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 className="mt-5 text-xl font-medium tracking-[-0.03em] text-white group-hover:text-cyan-200 transition-colors">
                      {tool.name}
                    </h3>

                    <p className="mt-3 text-xs leading-relaxed text-white/50 line-clamp-3">
                      {tool.description}
                    </p>

                    {/* Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {tool.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] text-white/40"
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
                      onClick={() => setSelectedTool(tool)}
                      className="text-xs font-medium uppercase tracking-[0.14em] text-white/50 transition-colors group-hover:text-cyan-300"
                    >
                      Guide & Tips →
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyLink(tool)}
                        className="flex h-8 w-8 items-center justify-center border border-white/10 text-white/40 hover:border-white/20 hover:text-white transition-colors"
                        title="Copy Tool Link"
                      >
                        {copiedId === tool.id ? <Check size={14} className="text-cyan-300" /> : <Copy size={14} />}
                      </button>

                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center border border-white/10 text-white/50 transition-all hover:border-white/30 hover:bg-white hover:text-black"
                        title="Open Resource"
                      >
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>

                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {!showAll && filteredTools.length > visibleTools.length && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 border border-cyan-300/35 bg-cyan-300/[0.08] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200 transition-colors hover:bg-cyan-300 hover:text-black"
            >
              View More Resources
              <ExternalLink size={14} />
            </Link>
          </div>
        )}

        {/* Empty Search State */}
        {filteredTools.length === 0 && (
          <div className="mt-12 border border-white/[0.08] bg-white/[0.01] p-12 text-center">
            <Search size={32} className="mx-auto text-white/20 mb-4" />
            <h4 className="text-lg font-medium text-white">No matching tools found</h4>
            <p className="mt-2 text-xs text-white/40">Try searching for keywords like "resume", "invoice", "hosting", or "regex".</p>
            <button
              type="button"
              onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
              className="mt-6 border border-cyan-300/40 bg-cyan-300/10 px-4 py-2 text-xs uppercase tracking-[0.14em] text-cyan-200 hover:bg-cyan-300 hover:text-black transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Tool Detail Guide Modal */}
      <AnimatePresence>
        {selectedTool && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl"
            onClick={() => setSelectedTool(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl border border-white/15 bg-[#0a0a0c] p-7 sm:p-10 shadow-2xl text-white"
            >
              <button
                type="button"
                onClick={() => setSelectedTool(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/15 bg-white/[0.05] text-white/60 transition-all hover:bg-white hover:text-black"
              >
                <X size={18} />
              </button>

              <span className="inline-block border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-cyan-300">
                {selectedTool.badge}
              </span>

              <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em] sm:text-3xl text-white">
                {selectedTool.name}
              </h3>

              <p className="mt-3 text-xs uppercase tracking-[0.14em] text-cyan-300/70">
                Category: {selectedTool.category}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-white/60">
                {selectedTool.fullGuide}
              </p>

              <div className="mt-6 border-t border-b border-white/[0.08] py-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40 mb-2">
                  Direct Link
                </p>
                <code className="text-xs font-mono text-cyan-300 break-all">
                  {selectedTool.url}
                </code>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleCopyLink(selectedTool)}
                  className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-4 py-2 text-xs text-white hover:bg-white hover:text-black transition-colors"
                >
                  {copiedId === selectedTool.id ? <Check size={14} className="text-cyan-300" /> : <Copy size={14} />}
                  <span>{copiedId === selectedTool.id ? "Link Copied!" : "Copy Link"}</span>
                </button>

                <a
                  href={selectedTool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-cyan-300 bg-cyan-300 px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-black transition-all hover:bg-white"
                >
                  Launch App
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
