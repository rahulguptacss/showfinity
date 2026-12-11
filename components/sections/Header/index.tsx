"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import type { HeaderData } from "../../types";

export default function Header({ data }: { data: HeaderData }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const glass = onHome && !scrolled && !open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex h-[64px] max-w-6xl items-center gap-2 rounded-full border px-2.5 shadow-[0_8px_24px_rgba(21,21,21,0.12)] backdrop-blur-md transition-colors sm:px-3 ${
          glass ? "border-[#C5A059]/70 bg-[#1a1a1a]/55" : "border-[#C5A059]/45 bg-[#F8F5F0]/95"
        }`}
      >
        <Link href="/" aria-label={data.logo_text} onClick={() => setOpen(false)} className="shrink-0">
          <Image src={glass ? data.logo_image_top : data.logo_image} alt={data.logo_text} width={320} height={96} className="h-[57px] w-auto max-w-[203px] object-contain" />
        </Link>
        <span className={`mx-2 hidden h-8 w-px lg:block ${glass ? "bg-[#C5A059]/70" : "bg-[#800020]/25"}`} aria-hidden />

        <nav className="mx-auto hidden items-center gap-1 lg:flex" aria-label="Primary">
          {data.links.map((link) => {
            const on = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium tracking-wide ${
                  on ? "text-[#151515]" : glass ? "text-white/90 hover:text-[#C5A059]" : "text-[#151515]/80 hover:text-[#800020]"
                }`}
              >
                {on && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-[#C5A059]" />}
                <span className="relative">{link.name}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          href={data.button_href}
          className="group ml-auto hidden items-center rounded-full border border-[#C5A059]/80 bg-[#800020] py-1 pr-1 pl-4 text-sm font-semibold text-[#F8F5F0] lg:inline-flex"
        >
          {data.button_text}
          <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>

        <button
          type="button"
          className={`ml-auto inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden ${glass ? "bg-white/10 text-white" : "bg-[#800020] text-white"}`}
          aria-label={open ? data.menu_close : data.menu_open}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-[#800020]/10 bg-[#F8F5F0] p-3 shadow-xl lg:hidden"
          >
            {data.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block rounded-2xl px-4 py-3 text-sm font-semibold ${pathname === link.href ? "bg-[#800020] text-white" : "text-[#151515]"}`}
              >
                {link.name}
              </Link>
            ))}
            <Link href={data.button_href} onClick={() => setOpen(false)} className="group mt-1 flex items-center justify-between rounded-full border border-[#C5A059]/80 bg-[#800020] py-1.5 pr-1.5 pl-4 text-sm font-semibold text-white">
              {data.button_text}
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
