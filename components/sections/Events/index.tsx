"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { EventsData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Events({ data }: { data: EventsData }) {
  const pathname = usePathname();

  return (
    <section id={data.id} className="relative overflow-hidden bg-white px-4 py-10 sm:px-6 sm:py-14">
      <span className="pointer-events-none absolute -top-16 -left-16 h-40 w-40 rounded-full border-[14px] border-[#800020]" aria-hidden />
      <span className="pointer-events-none absolute right-6 bottom-10 hidden h-16 w-16 bg-[radial-gradient(circle,_#C5A059_1.2px,_transparent_1.4px)] bg-[length:10px_10px] opacity-70 lg:block" aria-hidden />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#800020]" />
            <p className="text-xs font-bold tracking-[0.22em] text-[#800020] uppercase">{data.eyebrow}</p>
            <span className="h-px w-10 bg-[#800020]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06, ease }}
            className="mt-3 font-display text-4xl leading-tight text-[#151515] sm:text-5xl"
          >
            {data.title} <span className="text-[#800020] italic">{data.title_accent}</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 }} className="mt-4 text-sm leading-7 text-[#5c534c] sm:text-base">
            {data.description}
          </motion.p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: (index % 2) * 0.08, duration: 0.5, ease }}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-[28px] border-2 border-[#C5A059] bg-white shadow-[0_16px_36px_rgba(21,21,21,0.08)]"
            >
              <div className="relative h-52 sm:h-60">
                <Image src={item.image} alt={item.image_alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                <span className="absolute top-4 right-0 rounded-l-md bg-[#800020] px-4 py-1.5 text-xs font-bold tracking-wide text-white shadow-md">{item.badge}</span>
                <svg viewBox="0 0 600 70" preserveAspectRatio="none" className="absolute right-0 -bottom-px left-0 h-12 w-full sm:h-14" aria-hidden>
                  <path d="M0 46 C 140 8 250 62 360 30 C 460 6 530 18 600 8 L 600 70 L 0 70 Z" fill="#C5A059" />
                  <path d="M0 50 C 140 14 250 66 360 34 C 460 12 530 22 600 12 L 600 70 L 0 70 Z" fill="#ffffff" />
                </svg>
              </div>
              <div className="px-4 pt-2 pb-4 sm:px-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#800020]/30 text-[#800020]">
                    <Calendar className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-2xl text-[#800020] sm:text-[1.7rem]">{item.title}</h3>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <p className="flex items-center gap-2 text-sm font-medium text-[#151515]">
                    <Calendar className="h-4 w-4 text-[#800020]" />
                    {item.date}
                  </p>
                  <p className="flex min-w-0 items-center gap-2 text-sm font-medium text-[#151515]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#800020]" />
                    <span className="truncate">{item.location}</span>
                  </p>
                  <Link href={item.href} aria-label={item.title} className="group/arrow ml-auto grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#C5A059] bg-[#800020] text-[#C5A059]">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/arrow:rotate-45" />
                  </Link>
                </div>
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
