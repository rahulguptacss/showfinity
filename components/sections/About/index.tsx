"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AboutData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function About({ data }: { data: AboutData }) {
  const pathname = usePathname();
  const showButton = pathname !== "/about";

  return (
    <section id={data.id} className="overflow-hidden bg-white px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto w-full max-w-lg pl-4">
          <span className="absolute top-8 left-0 flex gap-1" aria-hidden>
            <span className="h-16 w-1.5 rounded-full bg-[#800020]" />
            <span className="mt-4 h-10 w-1.5 rounded-full bg-[#C5A059]" />
          </span>
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease }}
            className="relative ml-6 h-72 overflow-hidden rounded-[28px] shadow-[0_18px_40px_rgba(21,21,21,0.12)] sm:h-[380px]"
          >
            <Image src={data.image} alt={data.image_alt} fill sizes="480px" className="object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15, ease }}
            className="absolute -bottom-8 left-0 h-36 w-40 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:h-44 sm:w-48"
          >
            <Image src={data.image_secondary} alt={data.image_secondary_alt} fill sizes="220px" className="object-cover" />
          </motion.div>
        </div>

        <div className="pt-10 lg:pt-0">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center gap-3">
            <span className="h-0.5 w-6 bg-[#800020]" />
            <p className="text-xs font-bold tracking-[0.22em] text-[#800020] uppercase">{data.eyebrow}</p>
            <span className="h-0.5 w-6 bg-[#800020]" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.06 }} className="mt-3 font-display text-4xl leading-[1.1] text-[#151515] sm:text-5xl">
            {data.title_start} <span className="text-[#800020]">{data.title_highlight}</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 }} className="mt-4 max-w-xl text-sm leading-7 text-[#5c534c] sm:text-base">
            {data.description}
          </motion.p>

          {showButton ? (
            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-7 flex justify-start">
              <Link href={data.button_href} className="group inline-flex items-center rounded-full border border-[#C5A059]/80 bg-[#800020] py-1 pr-1 pl-4 text-sm font-semibold text-white">
                {data.button_text}
                <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
