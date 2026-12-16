"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Journey", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#work" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 transition-all duration-500",
          scrolled
            ? "bg-[#f8f9fc]/95 shadow-[0_8px_24px_rgba(15,23,42,0.04)] backdrop-blur-2xl"
            : "bg-[#f8f9fc]/90 backdrop-blur-xl",
        ].join(" ")}
      >
        <div
          className={[
            "mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-5 px-5 transition-all duration-500 sm:px-8 lg:h-[78px] lg:px-10",
            scrolled ? "lg:h-[68px]" : "",
          ].join(" ")}
        >
          <Link
            href="/"
            aria-label="Silas home"
            className="group flex shrink-0 items-center gap-2"
          >
            <span className="text-[20px] font-extrabold tracking-[-0.075em] text-slate-950 sm:text-[22px]">
              Silas
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-900/[0.035] p-1.5 xl:flex">
            {navigation.map((item) => (
              <NavLink key={item.href} href={item.href}>
                {item.label}
              </NavLink>
            ))}

            <Link
              href="/contact"
              className="group ml-2 inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_5px_12px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#153a59]"
            >
              Hire me
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </nav>

          {/* Mobile trigger */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
            className="
              flex h-10 w-10 items-center justify-center
              rounded-full border border-slate-200
              bg-white text-slate-700 shadow-sm
              xl:hidden
            "
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#f1f3f8] xl:hidden"
          >
            <div className="flex h-full flex-col px-6 pb-8 pt-32">
              <nav className="flex flex-col">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: index * 0.06,
                      duration: 0.4,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="
                        flex items-center justify-between
                        border-b border-slate-200
                        py-5
                        text-3xl font-medium text-slate-900
                        tracking-[-0.04em]
                      "
                    >
                      {item.label}
                      <ArrowUpRight size={22} />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-auto">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="
                    flex w-full items-center justify-between
                    rounded-full bg-black
                    px-5 py-4
                    text-sm font-medium text-white
                  "
                >
                  Hire me
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="
        group relative rounded-full px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-600
        transition-colors duration-300
        hover:bg-white hover:text-slate-950
      "
    >
      {children}

      <span
        className="
          absolute -bottom-1 left-0 h-px w-full
          origin-left scale-x-0
          bg-[#153a59]
          transition-transform duration-300
          group-hover:scale-x-100
        "
      />
    </Link>
  );
}
