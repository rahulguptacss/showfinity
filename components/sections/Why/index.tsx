"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Coins, Gem, Heart, Settings, Users } from "lucide-react";
import Image from "next/image";
import type { WhyData, WhyPoint } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

const icons: Record<WhyPoint["icon"], typeof Gem> = {
  gem: Gem,
  users: Users,
  settings: Settings,
  badge: BadgeCheck,
  coins: Coins,
  heart: Heart,
};

export default function Why({ data }: { data: WhyData }) {
  return (
    <section id={data.id} className="relative overflow-hidden bg-[#F8F5F0] px-4 py-10 sm:px-6 sm:py-14">
      <svg viewBox="0 0 280 140" className="pointer-events-none absolute -top-6 -left-10 h-28 w-56 text-[#800020]" aria-hidden>
        <path d="M-20 20 C 80 0 120 90 280 24" fill="none" stroke="currentColor" strokeWidth="10" />
        <path d="M-10 42 C 90 18 140 100 270 46" fill="none" stroke="#C5A059" strokeWidth="4" />
      </svg>
      <svg viewBox="0 0 280 140" className="pointer-events-none absolute right-0 -bottom-8 h-28 w-56 text-[#800020]" aria-hidden>
        <path d="M0 110 C 120 70 180 130 300 80" fill="none" stroke="#C5A059" strokeWidth="5" />
        <path d="M20 128 C 140 88 200 140 310 96" fill="none" stroke="currentColor" strokeWidth="10" />
      </svg>

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto inline-flex rounded-full border border-[#C5A059] bg-white px-5 py-1.5 text-xs font-bold tracking-[0.22em] text-[#800020] uppercase"
          >
            {data.eyebrow}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06, ease }}
            className="mt-4 font-display text-4xl leading-tight text-[#151515] sm:text-5xl"
          >
            {data.title} <span className="text-[#800020] italic">{data.title_accent}</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 }} className="mt-3 text-sm leading-7 text-[#5c534c] sm:text-base">
            {data.description}
          </motion.p>
        </div>

        <div className="mt-10 grid items-center gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
            className="bg-[#C5A059] p-1.5 [filter:drop-shadow(0_18px_28px_rgba(21,21,21,0.18))]"
            style={{ clipPath: "polygon(0% 0%, 90% 0%, 100% 100%, 0% 100%)" }}
          >
            <div className="relative h-64 sm:h-[380px]" style={{ clipPath: "polygon(0.6% 0.8%, 89.4% 0.8%, 98.8% 99%, 0.6% 99%)" }}>
              <Image src={data.image} alt={data.image_alt} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover object-[center_30%]" />
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {data.points.map((point, index) => {
              const Icon = icons[point.icon];
              return (
                <motion.article
                  key={point.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: (index % 2) * 0.08, duration: 0.45, ease }}
                  whileHover={{ y: -6 }}
                  className="flex items-center gap-3 rounded-[22px_46px_46px_22px] border border-[#C5A059] bg-[#fffdfb] py-3 pr-5 pl-3 shadow-[0_10px_24px_rgba(128,0,32,0.08)]"
                >
                  <span className="grid h-[58px] w-[58px] shrink-0 place-items-center rounded-[16px] border border-[#C5A059] bg-[#800020] text-white shadow-[inset_0_0_0_1px_rgba(197,160,89,0.35)]">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <span>
                    <h3 className="font-display text-[1.15rem] leading-tight font-semibold text-[#800020]">{point.title}</h3>
                    <p className="mt-0.5 text-[13px] leading-5 text-[#3a3a3a]">{point.text}</p>
                  </span>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
