"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import Image from "next/image";
import type { TestimonialsData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

function Card({ item, indexLabel }: { item: TestimonialsData["items"][number]; indexLabel?: string }) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-[#C5A059]/50 bg-white p-6 shadow-[0_18px_40px_rgba(21,21,21,0.08)] sm:p-8">
      <span className="absolute top-0 left-0 h-full w-1.5 bg-[#800020]" aria-hidden />
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-1 text-[#C5A059]">
          {Array.from({ length: item.rating }).map((_, star) => (
            <Star key={star} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-full bg-[#F8F5F0] text-[#C5A059]">
          <Quote className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-5 flex-1 font-display text-2xl leading-snug text-[#151515] sm:text-[1.7rem]">&ldquo;{item.quote}&rdquo;</p>
      <div className="mt-8 flex items-center gap-4 rounded-2xl bg-[#F8F5F0] px-4 py-3">
        <Image src={item.image} alt={item.image_alt} width={52} height={52} className="h-14 w-14 rounded-full border-2 border-[#C5A059] object-cover" />
        <span className="min-w-0">
          <span className="block truncate font-semibold text-[#151515]">{item.name}</span>
          <span className="block text-sm text-[#800020]">{item.role}</span>
        </span>
        {indexLabel ? <span className="ml-auto shrink-0 rounded-full bg-[#800020] px-3 py-1 text-xs font-semibold text-white">{indexLabel}</span> : null}
      </div>
    </article>
  );
}

export default function Testimonials({ data, layout = "slider" }: { data: TestimonialsData; layout?: "slider" | "grid" }) {
  const [index, setIndex] = useState(0);
  const item = data.items[index];
  const prev = () => setIndex((value) => (value - 1 + data.items.length) % data.items.length);
  const next = () => setIndex((value) => (value + 1) % data.items.length);

  useEffect(() => {
    if (layout !== "slider" || data.items.length < 2) return;
    const timer = window.setInterval(next, 5000);
    return () => window.clearInterval(timer);
  }, [data.items.length, index, layout]);

  return (
    <section id={data.id} className="bg-[#f5f5f5] px-4 py-10 sm:px-6 sm:py-14">
      <div className={layout === "grid" ? "mx-auto max-w-6xl" : "mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]"}>
        <div className={layout === "grid" ? "mx-auto max-w-2xl text-center" : ""}>
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`flex items-center gap-3 ${layout === "grid" ? "justify-center" : ""}`}>
            <span className="h-0.5 w-6 bg-[#800020]" />
            <p className="text-xs font-bold tracking-[0.22em] text-[#800020] uppercase">{data.eyebrow}</p>
            {layout === "grid" ? <span className="h-0.5 w-6 bg-[#800020]" /> : null}
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.06, ease }} className="mt-3 font-display text-4xl leading-tight text-[#151515] sm:text-5xl">
            {data.title} <span className="text-[#800020] italic">{data.title_accent}</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 }} className="mt-4 text-sm leading-7 text-[#5c534c]">
            {data.description}
          </motion.p>
          {layout === "slider" ? (
            <div className="mt-6 flex gap-3">
              <button type="button" aria-label={data.prev_label} onClick={prev} className="grid h-11 w-11 place-items-center rounded-full border border-[#C5A059] bg-[#800020] text-[#C5A059]">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button type="button" aria-label={data.next_label} onClick={next} className="grid h-11 w-11 place-items-center rounded-full border border-[#C5A059] bg-[#800020] text-[#C5A059]">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : null}
        </div>

        {layout === "grid" ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((card, cardIndex) => (
              <motion.div key={card.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (cardIndex % 2) * 0.08, ease }}>
                <Card item={card} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div key={item.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35, ease }}>
                <Card item={item} indexLabel={`${String(index + 1).padStart(2, "0")} / ${String(data.items.length).padStart(2, "0")}`} />
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
