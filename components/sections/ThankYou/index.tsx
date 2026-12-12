"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ThankYouData } from "../../types";

export default function ThankYou({ data }: { data: ThankYouData }) {
  return (
    <section id={data.id} className="bg-[#F8F5F0] px-4 py-20 sm:px-6 sm:py-28">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-xl rounded-[28px] border border-[#C5A059] bg-white px-6 py-12 text-center">
        <p className="text-xs font-bold tracking-[0.22em] text-[#C5A059] uppercase">Showfinity</p>
        <h2 className="mt-3 font-display text-4xl text-[#800020] sm:text-5xl">{data.title}</h2>
        <p className="mt-4 text-sm leading-7 text-[#5c534c]">{data.text}</p>
        <Link href={data.button_href} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#800020] px-5 py-3 text-sm font-semibold text-white">
          {data.button_text}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </section>
  );
}
