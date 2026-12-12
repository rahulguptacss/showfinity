"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { FaqData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Faq({ data }: { data: FaqData }) {
  const [open, setOpen] = useState(0);

  return (
    <section id={data.id} className="bg-white px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center gap-3">
            <span className="h-0.5 w-8 bg-[#C5A059]" />
            <p className="text-xs font-bold tracking-[0.22em] text-[#800020] uppercase">{data.eyebrow}</p>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06, ease }}
            className="mt-3 font-display text-4xl leading-tight text-[#151515] sm:text-5xl"
          >
            {data.title} <span className="text-[#800020]">{data.title_accent}</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="mt-4 max-w-md text-sm leading-7 text-[#5c534c] sm:text-base">
            {data.description}
          </motion.p>
        </div>

        <div className="space-y-3">
          {data.items.map((item, index) => {
            const expanded = open === index;
            const number = String(index + 1).padStart(2, "0");
            return (
              <motion.article
                key={item.question}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.05, ease }}
                className={`overflow-hidden rounded-[22px] border transition ${expanded ? "border-[#C5A059] bg-[#800020] shadow-[0_16px_32px_rgba(128,0,32,0.16)]" : "border-[#C5A059]/40 bg-[#F8F5F0]"}`}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? -1 : index)}
                  className="flex w-full items-center gap-3 px-4 py-4 text-left sm:gap-4 sm:px-5"
                >
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold ${expanded ? "bg-[#C5A059] text-[#151515]" : "bg-[#800020] text-[#C5A059]"}`}>
                    {number}
                  </span>
                  <span className={`flex-1 font-display text-lg leading-snug sm:text-xl ${expanded ? "text-white" : "text-[#151515]"}`}>{item.question}</span>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border ${expanded ? "border-[#C5A059] text-[#C5A059]" : "border-[#800020]/30 text-[#800020]"}`}>
                    <Plus className={`h-4 w-4 transition duration-300 ${expanded ? "rotate-45" : ""}`} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {expanded ? (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-5 pl-[4.25rem] text-sm leading-7 text-white/85 sm:px-5 sm:pb-5 sm:pl-[4.75rem] sm:text-base">{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
