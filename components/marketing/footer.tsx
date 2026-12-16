import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const links = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#f8f9fc] text-slate-900">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <Link href="/" className="group inline-flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-semibold text-[#153a59]">
            S
          </span>
          <span className="text-xs font-semibold tracking-[0.14em]">SILAS</span>
          <span className="text-xs text-slate-400">· Full-stack engineer</span>
        </Link>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs text-slate-500 transition-colors hover:text-slate-950"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href="mailto:9shila@gmail.com"
          className="group inline-flex items-center gap-2 text-xs text-[#153a59] transition-colors hover:text-black"
        >
          9shila@gmail.com
          <ArrowUpRight
            size={13}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
      <div className="border-t border-slate-200 px-5 py-4 text-center text-[10px] tracking-wide text-slate-400 sm:px-8 lg:px-10">
        © {new Date().getFullYear()} Silas. All rights reserved.
      </div>
    </footer>
  );
}
