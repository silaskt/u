"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Shield, Zap, Cpu, Code2, Server, Globe2, Layers, CheckCircle2 } from "lucide-react";

const STATS = [
  { value: "50+", label: "Digital Systems Built" },
  { value: "99.99%", label: "Platform Uptime SLA" },
  { value: "< 50ms", label: "Average Response Time" },
  { value: "24 / 7", label: "Autonomous Monitoring" },
];

const PRINCIPLES = [
  {
    icon: Code2,
    title: "Architecture Over Hype",
    description: "We write clean, modular TypeScript with predictable data flows and strict boundary enforcement."
  },
  {
    icon: Zap,
    title: "Sub-Second Latency",
    description: "Every asset, query, and network payload is optimized for fast load times and instant interaction feedback."
  },
  {
    icon: Shield,
    title: "Zero-Trust Security",
    description: "Multi-layer session verification, encrypted storage, and strict tenant isolation in all database schemas."
  },
  {
    icon: Cpu,
    title: "Autonomous AI Integration",
    description: "Vector search, Gemini LLM middleware, and intelligent webhooks embedded directly into core product flows."
  }
];

const TECH_MATRIX = {
  Frontend: [
    "HTML5 & CSS3",
    "JavaScript (ESNext)",
    "TypeScript",
    "React 19",
    "Next.js (App Router)",
    "Vue.js & Nuxt.js",
    "Angular",
    "Svelte & SvelteKit",
    "Tailwind CSS v4",
    "shadcn/ui & Radix UI",
    "Framer Motion / Motion",
    "React Hook Form",
    "TanStack Query",
    "Chart.js & Recharts",
    "Vite",
  ],
  Backend: [
    "Node.js",
    "TypeScript",
    "Python",
    "PHP",
    "Java",
    "Express.js",
    "NestJS",
    "Laravel",
    "FastAPI",
    "Django & Django REST Framework",
    "Flask",
    "Next.js Route Handlers",
    "REST APIs",
    "GraphQL",
    "tRPC",
    "NextAuth.js / Auth.js",
    "JWT & OAuth 2.0",
    "Zod Validation",
    "Nodemailer",
  ],
  "Database & AI": [
    "MongoDB Atlas",
    "PostgreSQL",
    "MySQL",
    "Redis",
    "Mongoose ORM",
    "Prisma ORM",
    "Supabase",
    "Atlas Vector Search",
    "Google Gemini API",
    "OpenAI API",
    "Vertex AI Embeddings",
    "LangChain",
  ],
  DevOps: [
    "Git & GitHub",
    "GitHub Actions CI/CD",
    "Docker",
    "Kubernetes",
    "Vercel",
    "AWS",
    "Google Cloud Platform",
    "Terraform",
    "Nginx",
    "Sentry Monitoring",
    "Postman & Insomnia",
    "ESLint & Prettier",
  ],
};

export function About() {
  const [activeStackTab, setActiveStackTab] = useState<keyof typeof TECH_MATRIX>("Frontend");

  return (
    <section id="about" className="relative border-b border-white/[0.06] bg-[#050505]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-40">
        
        {/* Section Header */}
        <div className="grid gap-10 lg:grid-cols-[0.45fr_1fr]">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cyan-300/70">
              05 / About & Philosophy
            </p>
          </div>

          <div>
            <h2 className="max-w-4xl text-[clamp(2.5rem,5vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.065em] text-white">
              Engineering solutions.
              <br />
              <span className="text-white/40">Driven by precision.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-7 text-white/45 sm:text-lg sm:leading-8">
              Ashilaweb is a software engineering studio specializing in high-performance web platforms, SaaS product architectures, and AI-driven workflow automation.
            </p>
          </div>
        </div>

        {/* Telemetry Stats Ticker */}
        <div className="mt-20 grid border-l border-t border-b border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="border-r border-white/[0.08] p-8"
            >
              <p className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-cyan-300/80">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Engineering Principles */}
        <div className="mt-24">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-10">
            Core Engineering Principles
          </h3>

          <div className="grid border-l border-t border-white/[0.08] md:grid-cols-2">
            {PRINCIPLES.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="border-b border-r border-white/[0.08] p-8 sm:p-10 transition-all duration-500 hover:bg-white/[0.02]"
                >
                  <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.03] text-cyan-300">
                    <Icon size={18} />
                  </div>

                  <h4 className="mt-6 text-xl font-medium text-white tracking-[-0.03em]">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-white/45">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Technology Matrix */}
        <div className="mt-24 border border-white/[0.08] bg-white/[0.01] p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Technology Stack
              </p>
              <h3 className="mt-2 text-2xl font-medium tracking-tight text-white">
                Battle-Tested Modern Stack
              </h3>
            </div>

            {/* Matrix Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-2 md:border-b-0 md:pb-0">
              {(Object.keys(TECH_MATRIX) as Array<keyof typeof TECH_MATRIX>).map((tab) => {
                const isActive = activeStackTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveStackTab(tab)}
                    className={[
                      "px-4 py-2 text-xs uppercase tracking-[0.14em] transition-all duration-300",
                      isActive
                        ? "border border-cyan-300/30 bg-cyan-300/10 text-cyan-200"
                        : "border border-transparent text-white/40 hover:text-white/80"
                    ].join(" ")}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Matrix Items */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_MATRIX[activeStackTab].map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="flex items-center gap-3 border border-white/[0.08] bg-white/[0.02] p-4 text-xs font-medium text-white/80"
              >
                <CheckCircle2 size={16} className="text-cyan-300 shrink-0" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
