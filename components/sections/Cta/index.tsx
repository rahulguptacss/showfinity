"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { CtaData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Cta({ data }: { data: CtaData }) {
  return (
    <section id={data.id} className="bg-white px-4 pb-10 sm:px-6 sm:pb-14">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-[#111111] px-6 py-12 text-center text-white sm:px-12 sm:py-16"
      >
        <span className="pointer-events-none absolute -top-16 -left-10 h-40 w-40 rounded-full border-[12px] border-[#C5A059]/40" aria-hidden />
        <span className="pointer-events-none absolute -right-8 -bottom-12 h-32 w-32 rounded-full border-[10px] border-white/15" aria-hidden />
        <motion.p initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xs font-bold tracking-[0.22em] text-[#C5A059] uppercase">
          {data.eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08, ease }}
          className="mx-auto mt-3 max-w-2xl font-display text-3xl leading-tight sm:text-5xl"
        >
          {data.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base"
        >
          {data.description}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="mt-8">
          <Link href={data.button_href} className="group inline-flex items-center rounded-full border border-[#C5A059]/80 bg-[#800020] py-1 pr-1 pl-4 text-sm font-semibold text-white">
            {data.button_text}
            <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
