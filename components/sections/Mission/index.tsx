"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock3, Heart, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { MissionData, MissionPoint } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

const icons: Record<MissionPoint["icon"], typeof Heart> = {
  heart: Heart,
  spark: Sparkles,
  clock: Clock3,
};

export default function Mission({ data }: { data: MissionData }) {
  return (
    <section id={data.id} className="bg-white px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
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
          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="mt-4 text-sm leading-7 text-[#5c534c] sm:text-base">
            {data.description}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.16 }} className="mt-7">
            <Link href={data.button_href} className="group inline-flex items-center rounded-full border border-[#C5A059]/80 bg-[#800020] py-1 pr-1 pl-4 text-sm font-semibold text-white">
              {data.button_text}
              <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="relative h-72 overflow-hidden rounded-[28px] shadow-[0_18px_40px_rgba(21,21,21,0.12)] sm:h-[420px]"
        >
          <Image src={data.image} alt={data.image_alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </motion.div>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.points.map((point, index) => {
          const Icon = icons[point.icon];
          return (
            <motion.article
              key={point.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08, duration: 0.5, ease }}
              whileHover={{ y: -8 }}
              className="rounded-[28px] border border-[#C5A059]/50 bg-[#F8F5F0] p-6"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full border border-[#C5A059] bg-[#800020] text-[#C5A059]">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-2xl text-[#151515]">{point.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#5c534c]">{point.text}</p>
            </motion.article>
          );
        })}
      </div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mt-10 max-w-4xl rounded-[28px] bg-[#111111] px-6 py-8 text-center font-display text-2xl leading-snug text-white sm:text-3xl"
      >
        {data.statement}
      </motion.p>
    </section>
  );
}
