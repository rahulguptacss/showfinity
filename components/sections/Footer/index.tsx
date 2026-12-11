"use client";

import { motion } from "framer-motion";
import { ChevronRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { FooterData, NavLink } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

const socialIcons: Record<string, string> = {
  Facebook: "M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.2l.8-3H13V9c0-.6.4-1 1-1z",
  Instagram: "M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4zm8 1.6H8A2.4 2.4 0 0 0 5.6 8v8A2.4 2.4 0 0 0 8 18.4h8a2.4 2.4 0 0 0 2.4-2.4V8A2.4 2.4 0 0 0 16 5.6zM12 8.4A3.6 3.6 0 1 1 8.4 12 3.6 3.6 0 0 1 12 8.4zm0 1.6a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm4.15-2.35a.85.85 0 1 1-.85.85.85.85 0 0 1 .85-.85z",
  LinkedIn: "M6.5 9H4V20h2.5zM5.2 4A1.6 1.6 0 1 0 5.2 7.2 1.6 1.6 0 0 0 5.2 4zM20 20h-2.5v-5.6c0-1.6-.6-2.6-2-2.6a2.1 2.1 0 0 0-2 1.4 2 2 0 0 0-.1.9V20H11V9h2.4v1.5a3.3 3.3 0 0 1 3-1.7c2.2 0 3.6 1.4 3.6 4.5z",
  YouTube: "M21 8.2a3 3 0 0 0-2.1-2.1C17.2 5.6 12 5.6 12 5.6s-5.2 0-6.9.5A3 3 0 0 0 3 8.2 31 31 0 0 0 2.5 12a31 31 0 0 0 .5 3.8 3 3 0 0 0 2.1 2.1c1.7.5 6.9.5 6.9.5s5.2 0 6.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-3.8 31 31 0 0 0-.5-3.8zM10.4 15.1V8.9L15.2 12z",
};

function Column({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div>
      <h2 className="font-display text-2xl text-white">{title}</h2>
      <span className="mt-2 block h-0.5 w-10 bg-[#E10600]" />
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.name}>
            <Link href={link.href} className="inline-flex items-center gap-1.5 text-sm text-white/85 transition hover:text-[#E10600]">
              <ChevronRight className="h-3.5 w-3.5 text-[#E10600]" />
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer({ data }: { data: FooterData }) {
  return (
    <footer className="relative overflow-hidden bg-[#0d0d0d] px-4 pt-12 pb-6 text-[#F8F5F0] sm:px-6">
      <svg viewBox="0 0 280 160" className="pointer-events-none absolute -top-6 -left-8 h-36 w-56 text-[#E10600]" aria-hidden>
        <path d="M-10 20 C 80 10 120 80 260 30" fill="none" stroke="currentColor" strokeWidth="10" />
        <path d="M-20 48 C 70 40 140 110 250 58" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.7" />
      </svg>
      <svg viewBox="0 0 280 160" className="pointer-events-none absolute right-0 -bottom-8 h-36 w-64 text-[#E10600]" aria-hidden>
        <path d="M20 140 C 80 40 160 150 300 70" fill="none" stroke="currentColor" strokeWidth="12" />
        <path d="M40 150 C 110 70 190 160 300 100" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.7" />
      </svg>

      <div className="relative mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ ease }}>
          <Link href="/" aria-label={data.logo_alt}>
            <Image src={data.logo_image} alt={data.logo_alt} width={280} height={90} className="-mt-2 mb-1 h-20 w-auto object-contain object-left" />
          </Link>
          <p className="mt-1 max-w-xs text-sm leading-6 text-white/80">{data.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {data.socials.map((social) => (
              <a key={social.name} href={social.href} target="_blank" rel="noreferrer" aria-label={social.name} className="grid h-9 w-9 place-items-center rounded-full border border-[#E10600] text-[#E10600] transition hover:bg-[#E10600] hover:text-white">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                  <path d={socialIcons[social.name] ?? socialIcons.Facebook} />
                </svg>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08, ease }}>
          <Column title={data.quick_title} links={data.quick_links} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.14, ease }}>
          <Column title={data.support_title} links={data.support_links} />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2, ease }}>
          <h2 className="font-display text-2xl">{data.contact_title}</h2>
          <span className="mt-2 block h-0.5 w-10 bg-[#E10600]" />
          <ul className="mt-4 space-y-3 text-sm text-white/85">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E10600]" />
              {data.address}
            </li>
            <li>
              <a href={data.phone_href} className="flex items-center gap-2 transition hover:text-[#E10600]">
                <Phone className="h-4 w-4 shrink-0 text-[#E10600]" />
                {data.phone}
              </a>
            </li>
            <li>
              <a href={data.email_href} className="flex items-center gap-2 break-all transition hover:text-[#E10600]">
                <Mail className="h-4 w-4 shrink-0 text-[#E10600]" />
                {data.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E10600]" />
              {data.hours}
            </li>
          </ul>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-10 flex max-w-6xl items-center gap-4">
        <span className="h-px flex-1 bg-[#E10600]/70" />
        <p className="text-center text-xs text-white/70">
          {data.copyright.includes("Lestow") ? (
            <>
              {data.copyright.split("Lestow")[0]}
              <a href="https://lestow.com/" target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-2 transition hover:text-[#E10600]">
                Lestow
              </a>
              {data.copyright.split("Lestow")[1]}
            </>
          ) : (
            data.copyright
          )}
        </p>
        <span className="h-px flex-1 bg-[#E10600]/70" />
      </div>
    </footer>
  );
}
