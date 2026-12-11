"use client";

import { motion } from "framer-motion";
import { ClipboardList, PenLine, Settings, Users } from "lucide-react";
import type { ProcessData, ProcessStep } from "../../types";

const icons: Record<ProcessStep["icon"], typeof ClipboardList> = {
  plan: ClipboardList,
  design: PenLine,
  organize: Settings,
  execute: Users,
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function Process({ data }: { data: ProcessData }) {
  return (
    <section id={data.id} className="relative overflow-hidden bg-[#111111] px-4 py-10 text-white sm:px-6 sm:py-12">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "linear-gradient(180deg, #0d0d0d 0%, #1a1a1a 48%, #111111 100%), repeating-linear-gradient(115deg, transparent 0 14px, rgba(255,255,255,0.04) 14px 15px)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl text-center">
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-white/70" />
          <p className="text-xs font-semibold tracking-[0.28em] uppercase">{data.eyebrow}</p>
          <span className="h-px w-10 bg-white/70" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.06, ease }}
          className="mt-3 font-display text-4xl sm:text-5xl"
        >
          {data.title}
        </motion.h2>
        <div className="relative mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.1, ease, delay: 0.15 }}
            className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-px origin-left bg-white/70 lg:block"
            aria-hidden
          />
          {data.steps.map((step, index) => {
            const Icon = icons[step.icon];
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: 0.2 + index * 0.16, duration: 0.55, ease }}
                className="relative"
              >
                <motion.span
                  initial={{ scale: 0.4, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.28 + index * 0.16, type: "spring", stiffness: 260, damping: 16 }}
                  whileHover={{ scale: 1.08, rotate: 8 }}
                  className="relative z-10 mx-auto grid h-16 w-16 place-items-center rounded-full border border-white/80 bg-[#111111]"
                >
                  <Icon className="h-6 w-6 text-white" strokeWidth={1.75} />
                </motion.span>
                <motion.h3
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.16, ease }}
                  className="mt-4 text-lg font-semibold"
                >
                  {step.title}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.16 }}
                  className="mt-1 text-sm text-white/80"
                >
                  {step.text}
                </motion.p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
