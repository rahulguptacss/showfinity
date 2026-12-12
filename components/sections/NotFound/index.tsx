"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { NotFoundData } from "../../types";

export default function NotFoundView({ data }: { data: NotFoundData }) {
  return (
    <section id={data.id} className="bg-[#F8F5F0] px-4 py-24 sm:px-6 sm:py-32">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-xl text-center">
        <p className="font-display text-8xl leading-none text-[#800020] sm:text-9xl">{data.code}</p>
        <div className="mx-auto mt-4 flex max-w-[8rem] items-center gap-3" aria-hidden>
          <span className="h-px flex-1 bg-[#C5A059]" />
          <span className="h-2 w-2 rotate-45 bg-[#C5A059]" />
          <span className="h-px flex-1 bg-[#C5A059]" />
        </div>
        <h1 className="mt-5 font-display text-4xl text-[#151515]">{data.title}</h1>
        <p className="mt-3 text-sm leading-7 text-[#5c534c]">{data.text}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href={data.home_href} className="inline-flex items-center gap-2 rounded-full bg-[#800020] px-5 py-3 text-sm font-semibold text-white">
            {data.home_text}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href={data.contact_href} className="inline-flex items-center rounded-full border border-[#C5A059] bg-white px-5 py-3 text-sm font-semibold text-[#800020]">
            {data.contact_text}
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
