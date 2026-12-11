"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Detail({
  image,
  imageAlt,
  kicker,
  title,
  paragraphs,
  meta,
  backHref,
  backLabel,
  ctaText,
  ctaHref,
}: {
  image: string;
  imageAlt: string;
  kicker: string;
  title: string;
  paragraphs: string[];
  meta?: { label: string; icon: "date" | "place" }[];
  backHref: string;
  backLabel: string;
  ctaText: string;
  ctaHref: string;
}) {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[1.4fr_0.7fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ ease }} className="relative h-64 overflow-hidden rounded-[28px] sm:h-96">
            <Image src={image} alt={imageAlt} fill sizes="(max-width: 1024px) 100vw, 70vw" className="object-cover" priority />
          </motion.div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="mt-6 text-xs font-bold tracking-[0.22em] text-[#800020] uppercase">
            {kicker}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, ease }} className="mt-2 font-display text-4xl text-[#151515] sm:text-5xl">
            {title}
          </motion.h2>
          {meta && meta.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-3">
              {meta.map((item) => (
                <span key={item.label} className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/60 bg-[#F8F5F0] px-3 py-1.5 text-sm text-[#151515]">
                  {item.icon === "date" ? <Calendar className="h-4 w-4 text-[#800020]" /> : <MapPin className="h-4 w-4 text-[#800020]" />}
                  {item.label}
                </span>
              ))}
            </div>
          ) : null}
          <div className="mt-6 space-y-4">
            {paragraphs.map((paragraph, index) => (
              <motion.p key={paragraph} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * index }} className="text-sm leading-7 text-[#5c534c] sm:text-base">
                {paragraph}
              </motion.p>
            ))}
          </div>
        </div>
        <motion.aside initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="rounded-[28px] border border-[#C5A059]/40 bg-[#111111] p-6 text-white lg:sticky lg:top-28">
          <p className="text-xs font-bold tracking-[0.2em] text-[#C5A059] uppercase">Showfinity</p>
          <h3 className="mt-3 font-display text-3xl">Plan this with us</h3>
          <p className="mt-3 text-sm leading-6 text-white/75">Share the date, the room, and the feeling you want. We will come back with a clear plan.</p>
          <Link href={ctaHref} className="group mt-6 inline-flex items-center rounded-full border border-[#C5A059]/80 bg-[#800020] py-1 pr-1 pl-4 text-sm font-semibold text-white">
            {ctaText}
            <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
          <Link href={backHref} className="mt-4 block text-sm font-semibold text-[#C5A059]">
            {backLabel}
          </Link>
        </motion.aside>
      </div>
    </section>
  );
}
