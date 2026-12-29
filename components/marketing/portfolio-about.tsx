"use client";

import { motion } from "motion/react";
import { ArrowUpRight, BriefcaseBusiness, Code2, GraduationCap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const skills = [
  {
    label: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Nest.js", "Express", "PHP", "Laravel", "Java", "Spring Boot"],
  },
  {
    label: "Data & tools",
    items: ["MySQL", "MongoDB", "PostgreSQL", "Git", "Docker", "Jest", "Postman"],
  },
];

const experience = [
  {
    period: "Sep 2025 — Dec 2025",
    role: "Software Engineering Intern",
    company: "Xaltius Academy · Singapore",
    details: [
      "Built a Library Management application with Spring Boot and MySQL, including CRUD workflows, role-based access, REST endpoints, and database schema.",
      "Developed an e-commerce REST API and prepared database migrations.",
      "Created JUnit and Mockito test suites for API smoke testing and deployment validation.",
    ],
  },
  {
    period: "Jan 2023 — Aug 2025",
    role: "Frontend Developer Intern",
    company: "OiknoNigeria",
    details: [
      "Led checkout flow development and introduced Jest, React Testing Library, ESLint, pre-commit hooks, and GitHub Actions CI.",
      "Created reusable components and improved consistency, accessibility, and client-side performance.",
      "Collaborated with backend teams to streamline data flows and reduce frontend load times.",
    ],
  },
];

const education = [
   {
    name: "Benue State Polytechnic, Ugbokolo",
    award: "Higher National Diploma in Telecom. Tech. Engineering",
    year: "2024 — 2026",
  },
  {
    name: "Benue State Polytechnic, Ugbokolo",
    award: "National Diploma in Computer Engineering",
    year: "2021 — 2023",
  },
  {
    name: "Benue State Polytechnic, Ugbokolo",
    award: "Higher National Diploma in Telecom. Tech. Engineering",
    year: "2024 — 2026",
  },
  {
    name: "Xaltius Academy",
    award: "Software Engineering Certificate",
    year: "2025",
  },
  {
    name: "IBM",
    award: "Cybersecurity Fundamentals · Digital Mindset · Web Development Fundamentals",
    year: "2026",
  },
  {
    name: "AI IX",
    award: "Python for AI",
    year: "2026",
  },
];

export function PortfolioAbout() {
  return (
    <section id="about" className="relative border-b border-slate-200 bg-[#f1f3f8] text-slate-900">
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="grid gap-8 lg:grid-cols-[0.4fr_1fr]"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#153a59]/75">
            02 / A little about me
          </p>
          <div>
            <h2 className="max-w-4xl text-[clamp(2.6rem,5.5vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.065em]">
              Curious by nature.
              <br />
              <span className="text-slate-400">Careful by design.</span>
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              I’m a full-stack software engineer who enjoys building scalable,
              reliable web applications. I started with JavaScript, then
              explored React and TypeScript before moving deeper into PHP,
              Laravel, and MySQL to bring solo projects to production. Studying
              C++ and object-oriented programming gave me a stronger foundation
              in software design.
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-500 sm:text-base">
              I enjoy owning features end to end: shaping APIs and data models,
              building clear interfaces, and adding tests and observability so
              products stay dependable as they grow.
            </p>
          </div>
        </motion.div>

        <div id="skills" className="mt-20 scroll-mt-28">
          <SectionLabel icon={Code2} label="Technical toolkit" />
          <div className="mt-6 grid border-l border-t border-slate-200 md:grid-cols-3">
            {skills.map((group, index) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="border-b border-r border-slate-200 bg-white/40 p-6 sm:p-8"
              >
                <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#153a59]">
                  {group.label}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600 transition-colors hover:border-[#153a59]/30 hover:text-[#153a59]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div id="experience" className="mt-24 grid gap-16 scroll-mt-28 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionLabel icon={BriefcaseBusiness} label="Experience" />
            <div className="mt-7 border-l border-slate-200">
              {experience.map((job, index) => (
                <motion.article
                  key={job.company}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative border-b border-slate-200 py-6 pl-6 first:pt-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[7px] top-1/2 flex h-3.5 w-3.5 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#153a59] bg-[#f1f3f8]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#153a59]" />
                  </span>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-slate-400">
                    {job.period}
                  </p>
                  <h3 className="mt-2 text-lg font-medium tracking-[-0.025em] text-slate-900">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-sm text-[#153a59]">{job.company}</p>
                  <ul className="mt-4 space-y-2.5">
                    {job.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex gap-3 text-sm leading-6 text-slate-600"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-300" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>

          <div id="education" className="scroll-mt-28">
            <SectionLabel icon={GraduationCap} label="Education & certifications" />
            <div className="mt-7 border-l border-slate-200">
              {education.map((item, index) => (
                <motion.article
                  key={`${item.name}-${item.award}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  className="relative flex items-start justify-between gap-5 border-b border-slate-200 py-5 pl-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[7px] top-1/2 flex h-3.5 w-3.5 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#153a59] bg-[#f1f3f8]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#153a59]" />
                  </span>
                  <div>
                    <h3 className="text-sm font-medium text-slate-900">{item.name}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-slate-600">
                      {item.award}
                    </p>
                  </div>
                  <span className="shrink-0 pt-0.5 text-[10px] uppercase tracking-[0.12em] text-slate-400">
                    {item.year}
                  </span>
                </motion.article>
              ))}
            </div>
            <a
              href="mailto:9shila@gmail.com?subject=Silas%20resume%20request"
              className="group mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-slate-500 transition-colors hover:text-[#153a59]"
            >
              Request my resume
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionLabel({
  icon: Icon,
  label,
}: {
  icon: LucideIcon;
  label: string;
}) {
  return (
    <h3 className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
      <Icon size={15} strokeWidth={1.6} className="text-[#153a59]" />
      {label}
    </h3>
  );
}
