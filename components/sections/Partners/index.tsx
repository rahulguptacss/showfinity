"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { PartnersData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Partners({ data }: { data: PartnersData }) {
  return (
    <section id={data.id} className="bg-[#F8F5F0] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl text-center">
        <motion.p initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xs font-semibold tracking-[0.28em] text-[#C5A059] uppercase">
          {data.eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05, ease }}
          className="mt-3 font-display text-5xl text-[#800020] sm:text-6xl"
        >
          {data.title} {data.title_accent}
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="mx-auto mt-3 max-w-2xl text-sm text-[#800020] sm:text-base">
          {data.description}
        </motion.p>
        <div className="mx-auto mt-4 flex max-w-xs items-center gap-3" aria-hidden>
          <span className="h-px flex-1 bg-[#C5A059]" />
          <span className="h-2 w-2 rotate-45 bg-[#C5A059]" />
          <span className="h-px flex-1 bg-[#C5A059]" />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {data.items.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 6) * 0.05, ease }}
              whileHover={{ y: -6 }}
              className="flex flex-col items-center rounded-2xl border border-[#C5A059]/80 bg-white px-3 py-5"
            >
              <div className="relative h-20 w-full">
                <Image src={item.image} alt={item.image_alt} fill sizes="160px" className="object-contain" />
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <p className="font-display text-xl text-[#800020] italic sm:text-2xl">{data.cta_text}</p>
          <Link href={data.cta_href} className="group inline-flex items-center gap-2 rounded-full bg-[#800020] px-5 py-3 text-sm font-semibold whitespace-nowrap text-white">
            {data.cta_button}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
