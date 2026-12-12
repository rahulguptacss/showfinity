"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Check, ClipboardList, Megaphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { BlogData, BlogItem } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function BlogDetail({ blog, item }: { blog: BlogData; item: BlogItem }) {
  const recent = blog.items.filter((entry) => entry.slug !== item.slug);

  return (
    <section className="bg-[#F8F5F0] px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[1fr_300px]">
        <motion.article initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }} className="min-w-0">
          <div className="relative h-64 overflow-hidden rounded-[22px] sm:h-80">
            <Image src={item.image} alt={item.image_alt} fill priority sizes="(max-width: 1024px) 100vw, 70vw" className="object-cover" />
          </div>
          <p className="mt-5 text-xs font-bold tracking-[0.16em] text-[#800020] uppercase">{item.date}</p>
          <h2 className="mt-2 font-display text-3xl leading-tight text-[#151515] sm:text-4xl">{item.title}</h2>
          <p className="mt-3 text-sm leading-7 text-[#5c534c] sm:text-base">{item.excerpt}</p>
          <p className="mt-4 text-sm leading-7 text-[#5c534c] sm:text-base">{item.intro}</p>

          <div className="mt-8 space-y-4">
            {item.sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, ease }}
                whileHover={{ y: -4 }}
                className="grid items-center gap-4 rounded-[24px] border border-[#C5A059]/35 bg-white p-4 shadow-[0_10px_24px_rgba(21,21,21,0.04)] sm:grid-cols-[1.15fr_0.85fr] sm:p-5"
              >
                <div className="border-l-2 border-[#C5A059] pl-4">
                  <h3 className="font-display text-2xl leading-tight text-[#800020]">{section.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#5c534c]">{section.text}</p>
                </div>
                <div className="group relative h-40 overflow-hidden rounded-[18px] shadow-[0_10px_22px_rgba(21,21,21,0.12)] sm:h-44">
                  <Image src={section.image} alt={section.image_alt} fill sizes="320px" className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-8 flex gap-3 rounded-2xl bg-white px-4 py-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#800020] text-[#C5A059]">
              <Megaphone className="h-5 w-5" />
            </span>
            <p className="text-sm leading-6 text-[#151515]"><span className="font-bold text-[#800020]">{item.tip_label}</span> {item.tip}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-4 rounded-2xl border border-[#C5A059]/40 bg-white px-4 py-4">
            <p className="flex items-center gap-2 font-display text-xl text-[#800020]">
              <ClipboardList className="h-5 w-5" />
              {item.takeaways_title}
            </p>
            <ul className="mt-3 space-y-2">
              {item.takeaways.map((line) => (
                <li key={line} className="flex items-start gap-2 text-sm text-[#151515]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#800020] text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.article>

        <aside className="space-y-4 lg:sticky lg:top-28">
          <div className="rounded-[22px] border border-[#C5A059]/40 bg-white p-4">
            <h3 className="font-display text-xl text-[#800020]">{blog.recent_title}</h3>
            <ul className="mt-3 space-y-3">
              {recent.map((entry) => (
                <li key={entry.slug}>
                  <Link href={entry.href} className="group flex items-center gap-3">
                    <span className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl">
                      <Image src={entry.image} alt={entry.image_alt} fill sizes="64px" className="object-cover transition duration-500 group-hover:scale-105" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold leading-snug text-[#151515] transition group-hover:text-[#800020]">{entry.title}</span>
                      <span className="mt-1 block text-[11px] font-semibold tracking-wide text-[#800020] uppercase">{entry.date}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[22px] bg-[#800020] p-5 text-white">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-[#C5A059] text-[#C5A059]">
              <Calendar className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-2xl leading-tight">{blog.promo_title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/80">{blog.promo_text}</p>
            <Link href={blog.promo_href} className="group mt-4 inline-flex items-center rounded-full bg-[#C5A059] py-1 pr-1 pl-4 text-sm font-semibold text-[#151515]">
              {blog.promo_button}
              <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#800020] text-[#C5A059] transition-transform duration-300 group-hover:rotate-45">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
