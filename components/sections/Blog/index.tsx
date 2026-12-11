"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { BlogData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Blog({ data }: { data: BlogData }) {
  const pathname = usePathname();

  return (
    <section id={data.id} className="bg-white px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center justify-center gap-3">
            <span className="h-0.5 w-6 bg-[#800020]" />
            <p className="text-xs font-bold tracking-[0.22em] text-[#800020] uppercase">{data.eyebrow}</p>
            <span className="h-0.5 w-6 bg-[#800020]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06, ease }}
            className="mt-3 font-display text-4xl text-[#151515] sm:text-5xl"
          >
            {data.title}
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 }} className="mt-4 text-sm leading-7 text-[#5c534c] sm:text-base">
            {data.description}
          </motion.p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08, duration: 0.5, ease }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-[28px] border border-[#C5A059]/30 bg-[#F8F5F0] shadow-[0_14px_32px_rgba(21,21,21,0.05)]"
            >
              <div className="relative h-52">
                <Image src={item.image} alt={item.image_alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="px-5 py-5">
                <p className="text-xs font-semibold tracking-wide text-[#800020] uppercase">{item.date}</p>
                <h3 className="mt-2 font-display text-2xl leading-tight text-[#151515]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5c534c]">{item.excerpt}</p>
                <Link href={item.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#800020]">
                  {data.read_more}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {pathname !== data.button_href ? (
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-10 flex justify-center">
            <Link href={data.button_href} className="group inline-flex items-center rounded-full border border-[#C5A059]/80 bg-[#800020] py-1 pr-1 pl-4 text-sm font-semibold text-white">
              {data.button_text}
              <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
