"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Cpu, ShieldCheck, Zap, Database, Terminal, Check, X } from "lucide-react";

export interface ProductItem {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  icon: any;
  metric: string;
  metricLabel: string;
  features: string[];
  techStack: string[];
  pricing: string;
}

const PRODUCTS: ProductItem[] = [
  {
    id: "prod-1",
    name: "Ashila Lead Engine",
    badge: "MICRO-SAAS",
    tagline: "Autonomous CRM & Pipeline Automation",
    description: "Plug-and-play contact tracking engine featuring real-time webhook triggers, automated segment tagging, and lead attribution analytics.",
    icon: Terminal, 
    metric: "< 15ms",
    metricLabel: "Webhook Delivery",
    features: [
      "Dynamic lead scoring algorithms",
      "Automated email & SMS webhook dispatchers",
      "Encrypted customer PII database tables",
      "Exportable CSV & JSON audit streams"
    ],
    techStack: ["Next.js", "MongoDB", "TypeScript", "REST Webhooks"],
    pricing: "Starter & Enterprise"
  },
  {
    id: "prod-2",
    name: "Vertex AI Vector Gateway",
    badge: "AI INFRASTRUCTURE",
    tagline: "High-Speed Retrieval Augmented Generation Middleware",
    description: "Unified vector retriever connecting Gemini/Vertex AI embeddings with Atlas Search for instant semantic context retrieval.",
    icon: Cpu,
    metric: "99.99%",
    metricLabel: "Semantic Match Accuracy",
    features: [
      "Automated document text chunking & indexing",
      "Hybrid keyword and vector similarity scoring",
      "Built-in token consumption throttling",
      "Fallback fallback memory store"
    ],
    techStack: ["Google Gemini SDK", "MongoDB Atlas Vector", "Node.js"],
    pricing: "API Pay-as-you-go"
  },
  {
    id: "prod-3",
    name: "EduPulse School System",
    badge: "EDTECH PLATFORM",
    tagline: "Unified Multi-School Management & Academic Portal",
    description: "Cloud-native platform for educational institutions managing multi-tier student records, grade processing, and automated tuition billing.",
    icon: Database,
    metric: "50,000+",
    metricLabel: "Active Student Records",
    features: [
      "Role-based portals (Admin, Teacher, Parent, Student)",
      "Automated PDF report card generator",
      "Attendance & timetable management",
      "Secure online fee processing engine"
    ],
    techStack: ["React", "PostgreSQL", "Node.js", "Redis"],
    pricing: "Institutional Licensing"
  },
  {
    id: "prod-4",
    name: "AllPilar Payment Gateway",
    badge: "FINTECH SCAFFOLD",
    tagline: "Multi-Tenant Payment Router & Receipt Automation",
    description: "Robust recurring payment processing layer supporting multi-tenant split billing, instant receipt generation, and subscription webhooks.",
    icon: ShieldCheck,
    metric: "$2.5M+",
    metricLabel: "Processed Transactions",
    features: [
      "Multi-provider fallback (Stripe, Paystack, Flutterwave)",
      "Automated tax and ledger accounting",
      "Instant PDF invoice generator",
      "PCI-compliant tokenized card vault"
    ],
    techStack: ["Node.js", "Express", "Stripe API", "Webhooks"],
    pricing: "Custom Integration"
  }
];

export function Products() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  return (
    <section id="products" className="relative border-b border-white/[0.06] bg-[#050505]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-40">
        
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-[0.45fr_1fr]">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cyan-300/70">
              03 / Products & Engines
            </p>
          </div>

          <div>
            <h2 className="max-w-4xl text-[clamp(2.5rem,5vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.065em] text-white">
              Turnkey digital platforms.
              <br />
              <span className="text-white/40">Ready to scale.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-7 text-white/45 sm:text-lg sm:leading-8">
              Explore software modules, API backends, and digital products engineered by Ashilaweb to accelerate your business operations.
            </p>
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-20 grid border-l border-t border-white/[0.08] md:grid-cols-2">
          {PRODUCTS.map((product, index) => {
            const Icon = product.icon;
            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative border-b border-r border-white/[0.08] p-7 sm:p-9 lg:p-12 transition-all duration-500 hover:bg-white/[0.02]"
              >
                {/* Background Glow */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(103,232,249,0.06),transparent_40%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Top Badge & Metric */}
                <div className="relative flex items-center justify-between">
                  <span className="border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                    {product.badge}
                  </span>

                  <div className="text-right">
                    <span className="text-base font-semibold tracking-tight text-white">
                      {product.metric}
                    </span>
                    <span className="block text-[9px] uppercase tracking-[0.12em] text-white/35">
                      {product.metricLabel}
                    </span>
                  </div>
                </div>

                {/* Main Content */}
                <div className="relative mt-8">
                  <div className="flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.03] text-cyan-300 transition-colors group-hover:border-cyan-300/30 group-hover:bg-cyan-300/10">
                    <Icon size={20} />
                  </div>

                  <h3 className="mt-6 text-2xl font-medium tracking-[-0.04em] text-white sm:text-3xl">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-cyan-300/80">
                    {product.tagline}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-white/45">
                    {product.description}
                  </p>
                </div>

                {/* Features List Mini */}
                <div className="relative mt-8 space-y-2 border-t border-white/[0.06] pt-6">
                  {product.features.slice(0, 3).map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs text-white/60">
                      <Zap size={12} className="text-cyan-300/70 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Footer Action */}
                <div className="relative mt-10 flex items-center justify-between border-t border-white/[0.06] pt-6">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-white/35">
                    {product.pricing}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-all hover:border-white/30 hover:bg-white hover:text-black"
                  >
                    View Product Details
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl border border-white/15 bg-[#0a0a0c] p-7 sm:p-10 shadow-2xl text-white"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/15 bg-white/[0.05] text-white/60 transition-all hover:bg-white hover:text-black"
              >
                <X size={18} />
              </button>

              <span className="inline-block border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-cyan-300">
                {selectedProduct.badge}
              </span>

              <h3 className="mt-4 text-3xl font-medium tracking-[-0.04em] text-white">
                {selectedProduct.name}
              </h3>

              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-cyan-300/80">
                {selectedProduct.tagline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-white/60">
                {selectedProduct.description}
              </p>

              <div className="mt-6 border-t border-b border-white/[0.08] py-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80 mb-3">
                  Core Capabilities
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {selectedProduct.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-white/75">
                      <Check size={14} className="text-cyan-300 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.techStack.map((tech) => (
                    <span key={tech} className="border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-white/50">
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => setSelectedProduct(null)}
                  className="inline-flex items-center gap-2 border border-cyan-300 bg-cyan-300 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-black transition-all hover:bg-white"
                >
                  Request Integration
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
