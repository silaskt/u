"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, BookOpen, Calendar, Clock, Tag, X, User } from "lucide-react";

export interface Article {
  id: string;
  title: string;
  category: "Architecture" | "Performance" | "AI & LLM" | "Engineering";
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  codeSnippet?: string;
  author: string;
}

const ARTICLES: Article[] = [
  {
    id: "art-1",
    title: "Building Sub-50ms Vector Search with MongoDB Atlas & Gemini Embeddings",
    category: "AI & LLM",
    date: "August 2026",
    readTime: "6 min read",
    author: "Ashilaweb Engineering",
    excerpt: "How we configured vector indexing, batch embedding generation, and cosine similarity aggregation for instant semantic doc retrieval.",
    content: [
      "In modern LLM applications, retrieval latency is often the primary bottleneck for user experience. Standard document search relies on exact keyword matching, which fails when users ask natural questions with varied terminology.",
      "To resolve this, we integrated Google Vertex / Gemini embedding models with MongoDB Atlas Search. By computing 768-dimensional embedding vectors for knowledge base documents and storing them alongside document payloads, we enable vector KNN search directly inside database pipelines.",
      "Key optimization steps implemented:",
      "1. Asynchronous batching of missing embeddings during document creation to prevent request timeouts.",
      "2. Utilizing Atlas $search KNN beta pipeline stages for indexed vector distance queries.",
      "3. Applying strict score thresholds before feeding context documents into generative prompts."
    ],
    codeSnippet: `const pipeline = [
  {
    $search: {
      knnBeta: {
        vector: queryVector,
        path: 'embedding',
        k: 5
      }
    }
  }
];`
  },
  {
    id: "art-2",
    title: "Design Systems for High-Density Dark Operational Dashboards",
    category: "Architecture",
    date: "July 2026",
    readTime: "8 min read",
    author: "Ashilaweb Design",
    excerpt: "A deep dive into typography scales, HSL token contrast ratios, and glassmorphism techniques tailored for real-time monitoring tools.",
    content: [
      "Operational dashboards demand clarity above all else. When monitoring live server metrics, sales conversions, or real-time event logs, visual clutter introduces cognitive friction.",
      "Our design methodology centers around dark mode canvas base colors (#050505 to #0a0a0c) paired with subtle, high-contrast border tokens (white/[0.08]) rather than heavy background fills.",
      "By standardizing fluid monospace typography for numerical telemetry and using focused accent colors (such as cyan-300 for active states), operators can digest multi-dimensional data at a glance."
    ]
  },
  {
    id: "art-3",
    title: "Multi-Tenant Access Control Patterns in Next.js App Router",
    category: "Engineering",
    date: "June 2026",
    readTime: "5 min read",
    author: "Ashilaweb Engineering",
    excerpt: "Securing server components, API routes, and database sessions across multi-organizational SaaS platforms.",
    content: [
      "Building SaaS platforms requires strict isolation between customer organizations. A single leaked tenant identifier can result in severe data compliance violations.",
      "We implement a triple-layer validation pattern:",
      "1. NextAuth / JWT session cookie decryption at the middleware edge boundary.",
      "2. Server-side session verification inside route handlers with granular RBAC checks.",
      "3. Enforcing tenant organization scoping directly at the database query level (e.g. { orgId: session.orgId })."
    ]
  },
  {
    id: "art-4",
    title: "Optimizing Web Vitals & Lighthouse Telemetry for Web Applications",
    category: "Performance",
    date: "May 2026",
    readTime: "7 min read",
    author: "Ashilaweb Devops",
    excerpt: "Strategies for achieving 100/100 Lighthouse scores through image optimization, dynamic imports, and lightweight client state.",
    content: [
      "Page load speed directly impacts conversion rates. Modern web applications frequently suffer from bloated client bundles caused by unoptimized third-party libraries.",
      "Through selective dynamic code splitting, optimizing font loading with Next.js font display strategies, and relying on pure CSS layout calculations over JavaScript layout math, we consistently deliver web platforms that load in under 500 milliseconds."
    ]
  }
];

const JOURNAL_CATEGORIES = ["All", "Architecture", "Performance", "AI & LLM", "Engineering"] as const;

export function Journal() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const filteredArticles = activeCategory === "All"
    ? ARTICLES
    : ARTICLES.filter((a) => a.category === activeCategory);

  return (
    <section id="journal" className="relative border-b border-white/[0.06] bg-[#050505]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-40">
        
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-[0.45fr_1fr]">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cyan-300/70">
              04 / Journal & Insights
            </p>
          </div>

          <div>
            <h2 className="max-w-4xl text-[clamp(2.5rem,5vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.065em] text-white">
              Engineering thoughts.
              <br />
              <span className="text-white/40">Architectural notes.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-7 text-white/45 sm:text-lg sm:leading-8">
              Technical articles, system design breakdowns, and development logs written by the engineering team at Ashilaweb.
            </p>
          </div>
        </div>

        {/* Categories */}
        <div className="mt-16 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-6">
          {JOURNAL_CATEGORIES.map((cat) => {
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
                    layoutId="activeJournalCategoryBorder"
                    className="absolute inset-0 border border-cyan-300/30 bg-cyan-300/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Articles List */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {filteredArticles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => setSelectedArticle(article)}
              className="group relative cursor-pointer border border-white/[0.08] bg-white/[0.02] p-8 transition-all duration-500 hover:border-white/20 hover:bg-white/[0.04]"
            >
              <div className="flex items-center justify-between">
                <span className="border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-cyan-300">
                  {article.category}
                </span>

                <div className="flex items-center gap-4 text-[11px] text-white/40">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} />
                    {article.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} />
                    {article.readTime}
                  </span>
                </div>
              </div>

              <h3 className="mt-6 text-xl font-medium tracking-[-0.03em] text-white group-hover:text-cyan-200 transition-colors sm:text-2xl">
                {article.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-white/45">
                {article.excerpt}
              </p>

              <div className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-5">
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-cyan-300/80 group-hover:text-cyan-200">
                  Read Article →
                </span>

                <div className="flex h-8 w-8 items-center justify-center border border-white/10 text-white/40 transition-colors group-hover:border-white/30 group-hover:bg-white group-hover:text-black">
                  <BookOpen size={14} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl"
            onClick={() => setSelectedArticle(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto border border-white/15 bg-[#0a0a0c] p-7 sm:p-10 shadow-2xl text-white"
            >
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/15 bg-white/[0.05] text-white/60 transition-all hover:bg-white hover:text-black"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-3">
                <span className="border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-cyan-300">
                  {selectedArticle.category}
                </span>
                <span className="text-xs text-white/40">{selectedArticle.date}</span>
                <span className="text-xs text-white/40">•</span>
                <span className="text-xs text-white/40">{selectedArticle.readTime}</span>
              </div>

              <h3 className="mt-5 text-2xl font-medium tracking-[-0.04em] sm:text-3xl text-white">
                {selectedArticle.title}
              </h3>

              <div className="mt-3 flex items-center gap-2 text-xs text-cyan-300/70">
                <User size={14} />
                <span>By {selectedArticle.author}</span>
              </div>

              <div className="mt-8 space-y-5 border-t border-white/[0.08] pt-6 text-sm sm:text-base leading-relaxed text-white/70">
                {selectedArticle.content.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}

                {selectedArticle.codeSnippet && (
                  <div className="mt-6 border border-white/10 bg-black/80 p-5 text-xs font-mono text-cyan-300 overflow-x-auto">
                    <pre>{selectedArticle.codeSnippet}</pre>
                  </div>
                )}
              </div>

              <div className="mt-10 flex justify-end border-t border-white/[0.08] pt-6">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="border border-white/20 bg-white/10 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-all hover:bg-white hover:text-black"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
