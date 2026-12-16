"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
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
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-white/[0.08] bg-[#050505]/75 backdrop-blur-2xl"
            : "bg-transparent",
        ].join(" ")}
      >
        <div
          className={[
            "mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 transition-all duration-500 sm:px-8 lg:px-10",
            scrolled ? "h-[64px]" : "h-[76px]",
          ].join(" ")}
        >
          <Link
            href="/"
            aria-label="Silas home"
            className="group flex items-center gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center border border-cyan-300/25 bg-cyan-300/[0.06] text-xs font-semibold tracking-[-0.05em] text-cyan-100 transition-all duration-300 group-hover:border-cyan-200/50 group-hover:bg-cyan-300/10">
              S
            </div>

            <span className="text-sm font-semibold tracking-[0.12em]">
              SILAS
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <NavLink key={item.href} href={item.href}>
                {item.label}
              </NavLink>
            ))}

            <Link
              href="/contact"
              className="
                group ml-2 inline-flex items-center gap-2
                border border-white/15
                bg-white/[0.05]
                px-4 py-2.5
                text-sm font-medium
                transition-all duration-300
                hover:border-white/30
                hover:bg-white/10
              "
            >
              Let’s talk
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
              border border-white/10
              bg-white/[0.04]
              md:hidden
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
            className="fixed inset-0 z-40 bg-[#050505] md:hidden"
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
                        border-b border-white/[0.08]
                        py-5
                        text-3xl font-medium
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
                    border border-white/15
                    bg-white/[0.05]
                    px-5 py-4
                    text-sm font-medium
                  "
                >
                  Let’s talk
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
        group relative text-sm text-white/60
        transition-colors duration-300
        hover:text-white
      "
    >
      {children}

      <span
        className="
          absolute -bottom-1 left-0 h-px w-full
          origin-left scale-x-0
          bg-white
          transition-transform duration-300
          group-hover:scale-x-100
        "
      />
    </Link>
  );
}
