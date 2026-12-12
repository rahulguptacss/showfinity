"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import Image from "next/image";
import type { GalleryData, GalleryItem } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

function Photo({ item, index, viewLabel, onOpen, tall }: { item: GalleryItem; index: number; viewLabel: string; onOpen: () => void; tall?: boolean }) {
  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ delay: (index % 4) * 0.04, ease }}
      whileHover={{ y: -4 }}
      onClick={onOpen}
      className={`group relative overflow-hidden rounded-2xl ${tall ? "h-40 sm:h-56" : "h-36 sm:h-44"}`}
    >
      <Image src={item.image} alt={item.image_alt} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute inset-0 flex flex-col items-center justify-center bg-[#800020]/75 text-white opacity-0 transition duration-300 group-hover:opacity-100">
        <Search className="h-6 w-6" />
        <span className="mt-2 text-sm font-semibold">{viewLabel}</span>
      </span>
    </motion.button>
  );
}

export default function Gallery({ data }: { data: GalleryData }) {
  const [filter, setFilter] = useState(data.filters[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(data.initial_count);
  const [active, setActive] = useState<GalleryItem | null>(null);
  const all = filter === data.filters[0];
  const items = data.items.filter((item) => all || item.category === filter);
  const shown = items.slice(0, visible);

  const pick = (name: string) => {
    setFilter(name);
    setVisible(data.initial_count);
    setMenuOpen(false);
  };

  const index = active ? items.findIndex((item) => item.image === active.image && item.title === active.title) : -1;
  const step = (direction: number) => {
    if (!items.length || index < 0) return;
    setActive(items[(index + direction + items.length) % items.length]);
  };

  return (
    <section id={data.id} className="bg-[#F8F5F0] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl text-center">
        <motion.p initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xs font-semibold tracking-[0.28em] text-[#C5A059] uppercase">
          {data.eyebrow}
        </motion.p>
        <motion.h2 initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05, ease }} className="mt-3 font-display text-4xl text-[#800020] sm:text-5xl">
          {data.title}
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="mx-auto mt-3 max-w-2xl text-sm text-[#5c534c]">
          {data.description}
        </motion.p>

        <div className="relative mx-auto mt-6 w-full max-w-xs sm:hidden">
          <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} className="flex w-full items-center justify-between rounded-full border border-[#C5A059] bg-white px-4 py-2.5 text-sm font-semibold text-[#151515]">
            {filter}
            <ChevronDown className={`h-4 w-4 text-[#800020] transition ${menuOpen ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence>
            {menuOpen ? (
              <motion.ul initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-[#C5A059]/70 bg-white py-1 text-left shadow-lg">
                {data.filters.map((name) => {
                  const on = filter === name;
                  return (
                    <li key={name}>
                      <button type="button" onClick={() => pick(name)} className={`w-full px-4 py-2.5 text-left text-sm font-semibold ${on ? "bg-[#800020] text-white" : "text-[#151515]"}`}>
                        {name}
                      </button>
                    </li>
                  );
                })}
              </motion.ul>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="mt-6 hidden flex-wrap justify-center gap-2 sm:flex">
          {data.filters.map((name) => {
            const on = filter === name;
            return (
              <button key={name} type="button" onClick={() => pick(name)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${on ? "bg-[#800020] text-white" : "border border-[#C5A059] bg-white text-[#151515] hover:border-[#800020]"}`}>
                {name}
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.slice(0, 6).map((item, index) => (
              <Photo key={`${item.title}-${item.image}`} item={item} index={index} viewLabel={data.view_label} onOpen={() => setActive(item)} tall />
            ))}
          </AnimatePresence>
        </motion.div>
        {shown.length > 6 ? (
          <motion.div layout className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {shown.slice(6).map((item, index) => (
                <Photo key={`${item.title}-${item.image}`} item={item} index={index} viewLabel={data.view_label} onOpen={() => setActive(item)} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : null}

        {visible < items.length ? (
          <button type="button" onClick={() => setVisible((count) => count + data.initial_count)} className="mt-8 rounded-lg border border-[#800020] px-5 py-2.5 text-sm font-semibold text-[#800020] transition hover:bg-[#800020] hover:text-white">
            {data.load_more}
          </button>
        ) : null}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-[#151515]/80 p-4" onClick={() => setActive(null)}>
            <button type="button" aria-label={data.close_label} onClick={() => setActive(null)} className="absolute top-5 right-5 grid h-10 w-10 place-items-center rounded-full bg-white text-[#800020]">
              <X className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); step(-1); }} className="absolute top-1/2 left-4 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#800020] sm:left-8">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); step(1); }} className="absolute top-1/2 right-4 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#800020] sm:right-8">
              <ChevronRight className="h-5 w-5" />
            </button>
            <motion.div key={active.image} initial={{ opacity: 0.6 }} animate={{ opacity: 1 }} className="relative h-[70vh] w-full max-w-4xl overflow-hidden rounded-2xl" onClick={(event) => event.stopPropagation()}>
              <Image src={active.image} alt={active.image_alt} fill sizes="90vw" className="object-cover" />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
