"use client";

import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Calendar, Check, ConciergeBell, Flower2, Gem, Headset, Music, Rocket, Star, Store, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ServiceHighlight, ServiceItem, ServicesData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

const navIcons = {
  rings: Gem,
  briefcase: Briefcase,
  music: Music,
  gallery: Store,
  rocket: Rocket,
  star: Star,
} as const;

const highlightIcons: Record<ServiceHighlight["icon"], typeof Flower2> = {
  flower: Flower2,
  users: Users,
  calendar: Calendar,
  bell: ConciergeBell,
};

export default function ServiceDetail({ services, item }: { services: ServicesData; item: ServiceItem }) {
  return (
    <section className="bg-[#F8F5F0] px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[270px_1fr]">
        <aside className="order-2 space-y-5 lg:sticky lg:top-28 lg:order-1">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="overflow-hidden rounded-[24px] border border-[#C5A059]/50 bg-white">
            <p className="bg-[#800020] px-5 py-4 font-display text-2xl text-white">{services.eyebrow}</p>
            <ul className="space-y-1 p-3">
              {services.items.map((entry) => {
                const Icon = navIcons[entry.icon];
                const active = entry.slug === item.slug;
                return (
                  <li key={entry.slug}>
                    <Link
                      href={`/services/${entry.slug}`}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold ${active ? "bg-[#C5A059] text-[#151515]" : "text-[#800020] hover:bg-[#F8F5F0]"}`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="flex-1">{entry.title}</span>
                      {active ? <ArrowRight className="h-4 w-4" /> : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-[24px] border border-[#C5A059]/50 bg-white px-5 py-6 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-[#C5A059] text-[#800020]">
              <Headset className="h-6 w-6" />
            </span>
            <h2 className="mt-3 font-display text-2xl text-[#800020]">{services.help_title}</h2>
            <p className="mt-2 text-sm leading-6 text-[#5c534c]">{services.help_text}</p>
            <Link href={services.help_href} className="group mt-4 inline-flex items-center rounded-full bg-[#800020] py-1 pr-1 pl-4 text-sm font-semibold text-white">
              {services.help_button}
              <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover:rotate-45">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>
        </aside>

        <div className="order-1 space-y-5 lg:order-2">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ ease }} className="rounded-[28px] bg-white p-4 sm:p-6">
            <div className="grid items-center gap-5 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative h-56 overflow-hidden rounded-[22px] sm:h-72">
                <Image src={item.image} alt={item.image_alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" priority />
              </div>
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[#C5A059] uppercase">{services.detail_label}</p>
                <h2 className="mt-2 font-display text-3xl leading-tight text-[#151515] sm:text-4xl">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[#5c534c]">{item.detail}</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {item.highlights.map((highlight, index) => {
                const Icon = highlightIcons[highlight.icon];
                return (
                  <motion.div
                    key={highlight.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.07, ease }}
                    whileHover={{ y: -6 }}
                    className="group rounded-2xl bg-[#F8F5F0] px-3 py-5 text-center shadow-[0_8px_18px_rgba(128,0,32,0.06)] transition-colors duration-300 hover:bg-[#800020]"
                  >
                    <Icon className="mx-auto h-8 w-8 text-[#800020] transition-colors duration-300 group-hover:text-[#C5A059]" strokeWidth={1.4} />
                    <p className="mx-auto mt-2 max-w-[8rem] text-sm leading-5 font-semibold text-[#151515] transition-colors duration-300 group-hover:text-white">{highlight.title}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid items-center gap-5 rounded-[28px] bg-white p-4 sm:p-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h3 className="font-display text-3xl text-[#800020]">{item.included_title}</h3>
              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 sm:gap-x-8">
                {item.included.map((line) => (
                  <li key={line} className="flex items-center gap-2.5 text-sm font-medium text-[#151515]">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#800020] text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-48 overflow-hidden rounded-[22px] sm:h-56">
              <Image src={item.aside_image} alt={item.aside_image_alt} fill sizes="320px" className="object-cover" />
            </div>
          </motion.div>

          <div className="px-1 pt-1">
            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
              <h3 className="font-display text-4xl text-[#800020]">{item.gallery_title}</h3>
              <span className="mx-auto mt-3 flex items-center justify-center gap-2" aria-hidden>
                <span className="h-px w-8 bg-[#C5A059]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />
                <span className="h-px w-8 bg-[#C5A059]" />
              </span>
            </motion.div>
            <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {item.gallery.map((photo, index) => (
                <motion.div
                  key={photo.image}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                  whileHover={{ y: -6 }}
                  className="relative h-36 overflow-hidden rounded-[22px] shadow-[0_12px_24px_rgba(21,21,21,0.12)] sm:h-44"
                >
                  <Image src={photo.image} alt={photo.image_alt} fill sizes="(max-width: 1024px) 50vw, 220px" className="object-cover" />
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col items-start justify-between gap-4 rounded-[24px] bg-[#800020] px-5 py-5 text-white sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#C5A059] text-[#C5A059]">
                <Calendar className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-2xl">{item.cta_title}</h3>
                <p className="mt-1 text-sm text-white/80">{item.cta_text}</p>
              </div>
            </div>
            <Link href={services.cta_href} className="group inline-flex shrink-0 items-center rounded-full bg-[#C5A059] py-1 pr-1 pl-4 text-sm font-semibold text-[#151515]">
              {services.cta_button}
              <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#800020] text-[#C5A059] transition-transform duration-300 group-hover:rotate-45">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
