"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import type { GalleryData, GalleryItem } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Gallery({ data }: { data: GalleryData }) {
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <section id={data.id} className="bg-white px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center justify-center gap-3">
            <span className="h-0.5 w-6 bg-[#E10600]" />
            <p className="text-xs font-bold tracking-[0.22em] text-[#E10600] uppercase">{data.eyebrow}</p>
            <span className="h-0.5 w-6 bg-[#E10600]" />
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
        </div>

        <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-4 sm:auto-rows-[170px] lg:auto-rows-[210px] lg:grid-cols-3">
          {data.items.map((item, index) => {
            const featured = index === 0;
            return (
              <motion.button
                key={item.title}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: (index % 3) * 0.08, duration: 0.5, ease }}
                whileHover={{ y: -6 }}
                onClick={() => setActive(item)}
                className={`group relative overflow-hidden rounded-[24px] text-left shadow-[0_14px_30px_rgba(21,21,21,0.08)] ${
                  featured ? "col-span-2 row-span-2 h-full lg:col-span-2" : "h-full"
                }`}
              >
              <Image src={item.image} alt={item.image_alt} fill sizes="(max-width: 1024px) 50vw, 33vw" className="object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#111]/80 via-[#111]/10 to-transparent opacity-80 transition group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="block h-0.5 w-8 bg-[#E10600]" />
                <span className="mt-2 block font-display text-xl text-white sm:text-2xl">{item.title}</span>
              </span>
            </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div className="fixed inset-0 z-[70] grid place-items-center bg-[#111]/90 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <button type="button" aria-label={data.close_label} className="absolute top-5 right-5 grid h-10 w-10 place-items-center rounded-full bg-[#E10600] text-white" onClick={() => setActive(null)}>
              <X className="h-5 w-5" />
            </button>
            <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }} className="w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
              <div className="relative h-[62vh] overflow-hidden rounded-[28px]">
                <Image src={active.image} alt={active.image_alt} fill sizes="900px" className="object-cover" />
              </div>
              <p className="mt-4 text-center font-display text-2xl text-white">{active.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
