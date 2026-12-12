"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Breadcrumb({ title, current, homeLabel }: { title: string; current: string; homeLabel: string }) {
  return (
    <section className="relative overflow-hidden bg-[#111111] px-4 pt-28 pb-12 text-white sm:px-6 sm:pt-32 sm:pb-14">
      <svg viewBox="0 0 220 120" className="pointer-events-none absolute -top-4 -left-6 h-24 w-40 text-[#C5A059]" aria-hidden>
        <path d="M-10 24 C 60 8 90 70 210 28" fill="none" stroke="currentColor" strokeWidth="8" />
      </svg>
      <div className="relative mx-auto max-w-6xl text-center">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ ease }} className="flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#C5A059]" />
          <p className="text-xs font-bold tracking-[0.22em] text-[#C5A059] uppercase">{current}</p>
          <span className="h-px w-8 bg-[#C5A059]" />
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06, ease }} className="mt-3 font-display text-4xl sm:text-5xl">
          {title}
        </motion.h1>
        <motion.nav initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} aria-label="Breadcrumb" className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm">
          <Link href="/" className="text-white/80 transition hover:text-[#C5A059]">
            {homeLabel}
          </Link>
          <ChevronRight className="h-4 w-4 text-[#C5A059]" />
          <span className="font-medium text-white">{current}</span>
        </motion.nav>
      </div>
    </section>
  );
}
