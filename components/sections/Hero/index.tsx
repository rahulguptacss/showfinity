"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Images } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { HeroData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero({ data }: { data: HeroData }) {
  const count = data.slides.length;
  const [index, setIndex] = useState(0);
  const slide = data.slides[index];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % count);
    }, data.interval_ms);
    return () => window.clearInterval(timer);
  }, [count, data.interval_ms, index]);

  const go = (next: number) => setIndex((next + count) % count);

  return (
    <section id={data.id} className="relative min-h-[92vh] overflow-hidden bg-[#151515] text-white">
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.image}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.8 }, scale: { duration: 6, ease: "linear" } }}
        >
          <Image src={slide.image} alt={slide.image_alt} fill priority={index === 0} sizes="100vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-[#151515]/88 via-[#151515]/55 to-[#151515]/15" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl items-center px-4 pt-28 pb-24 sm:px-6">
        <div className="max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.title}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.55, ease }}
              className="min-h-[250px] sm:min-h-[270px]"
            >
              <p className="text-xs font-semibold tracking-[0.35em] text-[#C5A059] uppercase">{slide.eyebrow}</p>
              <h1 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">{slide.title}</h1>
              <p className="mt-5 max-w-md text-sm leading-7 text-white/85 sm:text-base">{slide.description}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={data.primary_href} className="group inline-flex items-center rounded-full border border-[#C5A059]/80 bg-[#800020] py-1 pr-1 pl-4 text-sm font-semibold text-white">
              {data.primary_text}
              <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
            <Link href={data.secondary_href} className="inline-flex items-center gap-2 rounded-full border border-white/70 px-5 py-3 text-sm font-semibold text-white">
              <Images className="h-4 w-4" />
              {data.secondary_text}
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 flex w-full items-center justify-between px-4 sm:px-8">
        <div className="flex gap-2">
          {data.slides.map((item, dot) => (
            <button
              key={item.title}
              type="button"
              aria-label={item.title}
              onClick={() => go(dot)}
              className={`h-1.5 rounded-full transition-all ${dot === index ? "w-8 bg-[#C5A059]" : "w-3 bg-white/50"}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label={data.prev_label} onClick={() => go(index - 1)} className="grid h-11 w-11 place-items-center rounded-full border border-[#C5A059] bg-[#800020] text-[#C5A059] transition hover:bg-[#6b001a]">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" aria-label={data.next_label} onClick={() => go(index + 1)} className="grid h-11 w-11 place-items-center rounded-full border border-[#C5A059] bg-[#800020] text-[#C5A059] transition hover:bg-[#6b001a]">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
