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
    <footer className="border-t border-white/[0.08] bg-[#030304] text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <Link href="/" className="group inline-flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center border border-cyan-300/25 bg-cyan-300/[0.06] text-xs font-semibold text-cyan-100">
            S
          </span>
          <span className="text-xs font-semibold tracking-[0.14em]">SILAS</span>
          <span className="text-xs text-white/30">· Full-stack engineer</span>
        </Link>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs text-white/40 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href="mailto:9shila@gmail.com"
          className="group inline-flex items-center gap-2 text-xs text-cyan-200/75 transition-colors hover:text-cyan-100"
        >
          9shila@gmail.com
          <ArrowUpRight
            size={13}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
      <div className="border-t border-white/[0.06] px-5 py-4 text-center text-[10px] tracking-wide text-white/30 sm:px-8 lg:px-10">
        © {new Date().getFullYear()} Silas. All rights reserved.
      </div>
    </footer>
  );
}
