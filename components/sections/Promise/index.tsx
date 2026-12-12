"use client";

import { motion } from "framer-motion";
import { Award, CalendarCheck, Handshake, Leaf } from "lucide-react";
import type { PromiseItem } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

const icons: Record<PromiseItem["icon"], typeof Handshake> = {
  handshake: Handshake,
  calendar: CalendarCheck,
  award: Award,
  leaf: Leaf,
};

export default function PromiseBar({ label, items }: { label: string; items: PromiseItem[] }) {
  return (
    <section className="bg-[#F8F5F0] px-4 pb-12 sm:px-6 sm:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease }}
        className="relative mx-auto max-w-6xl"
      >
        <div className="rounded-[32px] bg-gradient-to-r from-[#C5A059] via-[#f3e6c4] to-[#C5A059] p-[2px] shadow-[0_18px_40px_rgba(128,0,32,0.16)]">
          <div className="relative rounded-[30px] bg-[#800020] px-4 pt-10 pb-7 sm:px-8">
            <div className="absolute top-0 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3">
              <span className="hidden h-px w-10 bg-[#C5A059] sm:block" />
              <p className="rounded-full border border-[#C5A059] bg-[#800020] px-5 py-1.5 text-[11px] font-bold tracking-[0.24em] text-[#C5A059] uppercase">
                {label}
              </p>
              <span className="hidden h-px w-10 bg-[#C5A059] sm:block" />
            </div>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((item, index) => {
                const Icon = icons[item.icon];
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 * index, ease }}
                    whileHover={{ y: -4 }}
                    className="relative px-2 text-center text-white"
                  >
                    {index > 0 ? <span className="absolute top-1 bottom-1 left-0 hidden w-px bg-[#C5A059]/60 lg:block" aria-hidden /> : null}
                    <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-[#C5A059]/80 text-[#C5A059]">
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-3 text-sm font-bold tracking-wide">{item.title}</h3>
                    <p className="mx-auto mt-1 max-w-[16rem] text-xs leading-5 text-white/80">{item.text}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
