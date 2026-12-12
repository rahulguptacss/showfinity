"use client";

import { motion } from "framer-motion";
import { CalendarDays, ChevronRight, Landmark, Scale, Ticket } from "lucide-react";
import Link from "next/link";
import type { HeaderData, NavLink, SitemapData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

const icons = {
  building: Landmark,
  calendar: CalendarDays,
  ticket: Ticket,
  scale: Scale,
};

type LinkItem = { name: string; href: string };

function collect(links: NavLink[], into: LinkItem[]) {
  links.forEach((link) => {
    if (link.href) into.push({ name: link.name, href: link.href });
    if (link.children?.length) collect(link.children, into);
  });
}

function LinkTree({ items }: { items: LinkItem[] }) {
  return (
    <ul className="mt-4 grid gap-2">
      {items.map((item, index) => (
        <li key={item.href}>
          <Link href={item.href} className="group flex items-center gap-3 rounded-xl border border-transparent bg-[#F8F5F0] px-3 py-2.5 text-sm text-[#151515] transition hover:border-[#C5A059] hover:bg-white hover:text-[#800020]">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-[11px] font-semibold text-[#C5A059] group-hover:bg-[#800020] group-hover:text-white">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="flex-1">{item.name}</span>
            <ChevronRight className="h-3.5 w-3.5 text-[#C5A059] opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Card({ title, icon, items, index, className = "" }: { title: string; icon: keyof typeof icons; items: LinkItem[]; index: number; className?: string }) {
  const Icon = icons[icon];
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, ease }}
      className={`flex h-full flex-col rounded-[28px] border border-[#C5A059]/70 bg-white p-5 ${className}`}
    >
      <h3 className="flex items-center gap-3 font-display text-2xl text-[#800020]">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#800020]/10 text-[#800020]">
          <Icon className="h-5 w-5" />
        </span>
        {title}
      </h3>
      <LinkTree items={items} />
    </motion.article>
  );
}

export default function Sitemap({
  data,
  header,
  services,
}: {
  data: SitemapData;
  header: HeaderData;
  services: { title: string; slug: string }[];
}) {
  const nav: LinkItem[] = [];
  collect(header.links, nav);
  nav.push({ name: header.button_text, href: header.button_href });

  const used = new Set<string>();
  const grouped = data.groups.map((group) => {
    const items: LinkItem[] = [];
    (group.match ?? []).forEach((href) => {
      const found = nav.find((item) => item.href === href);
      if (found && !used.has(found.href)) {
        items.push(found);
        used.add(found.href);
      }
    });
    if (group.from === "services") {
      services.forEach((service) => {
        const href = `/services/${service.slug}`;
        if (!used.has(href)) {
          items.push({ name: service.title, href });
          used.add(href);
        }
      });
    }
    return { ...group, items };
  });

  const fallback = grouped.find((group) => group.title === data.fallback_group) ?? grouped[0];
  nav.forEach((item) => {
    if (!used.has(item.href)) {
      fallback.items.push(item);
      used.add(item.href);
    }
  });

  return (
    <section id={data.id} className="bg-[#F8F5F0] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
          <h2 className="font-display text-4xl text-[#800020] sm:text-5xl">{data.title}</h2>
          <p className="mt-2 text-sm text-[#5c534c] sm:text-base">{data.description}</p>
          <div className="mx-auto mt-4 flex max-w-[10rem] items-center gap-3" aria-hidden>
            <span className="h-px flex-1 bg-[#C5A059]" />
            <span className="h-2 w-2 rotate-45 bg-[#C5A059]" />
            <span className="h-px flex-1 bg-[#C5A059]" />
          </div>
        </motion.div>

        <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2">
          {grouped.map((group, index) => (
            <Card key={group.title} title={group.title} icon={group.icon} items={group.items} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
