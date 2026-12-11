"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Briefcase, Gem, Music, Rocket, Star, Store } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ServiceItem, ServicesData } from "../../types";

const icons: Record<ServiceItem["icon"], typeof Gem> = {
  rings: Gem,
  briefcase: Briefcase,
  music: Music,
  gallery: Store,
  rocket: Rocket,
  star: Star,
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function Services({ data }: { data: ServicesData }) {
  const pathname = usePathname();

  return (
    <section id={data.id} className="bg-[#f5f5f5] px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center justify-center gap-3">
            <span className="h-0.5 w-6 bg-[#800020]" />
            <p className="text-xs font-bold tracking-[0.22em] text-[#800020] uppercase">{data.eyebrow}</p>
            <span className="h-0.5 w-6 bg-[#800020]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06, ease }}
            className="mt-3 font-display text-4xl leading-tight text-[#151515] sm:text-5xl"
          >
            {data.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12, ease }}
            className="mt-4 text-sm leading-7 text-[#5c534c] sm:text-base"
          >
            {data.description}
          </motion.p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: (index % 3) * 0.08, duration: 0.55, ease }}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-[28px] border border-transparent bg-white shadow-[0_16px_40px_rgba(21,21,21,0.06)] transition-shadow duration-300 hover:border-[#C5A059]/70 hover:shadow-[0_22px_40px_rgba(128,0,32,0.14)]"
              >
                <div className="relative h-52 overflow-hidden sm:h-56">
                  <Image src={item.image} alt={item.image_alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/55 to-transparent" />
                  <span className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded-full border border-[#C5A059] bg-[#800020] text-[#C5A059]">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="px-5 pt-5 pb-6">
                  <h3 className="font-display text-2xl text-[#151515] transition-colors duration-300 group-hover:text-[#800020]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5c534c]">{item.text}</p>
                  <Link href={`/services/${item.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#800020]">
                    {data.view_details}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
        {pathname !== data.button_href ? (
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-10 flex justify-center">
            <Link href={data.button_href} className="group/btn inline-flex items-center rounded-full border border-[#C5A059]/80 bg-[#800020] py-1 pr-1 pl-4 text-sm font-semibold text-white">
              {data.button_text}
              <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover/btn:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
