"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, List, Lock } from "lucide-react";
import Link from "next/link";
import type { PoliciesData, PolicyItem } from "../../types";

function slugId(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function PolicyView({ data, policy }: { data: PoliciesData; policy: PolicyItem }) {
  const ids = policy.sections.map((section) => slugId(section.title));
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    const sectionIds = policy.sections.map((section) => slugId(section.title));
    const nodes = sectionIds.map((id) => document.getElementById(id)).filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.2, 0.6] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [policy]);

  return (
    <section className="bg-[#F8F5F0] px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-4 lg:sticky lg:top-24">
          <nav className="rounded-[22px] border border-[#C5A059]/70 bg-white p-4">
            <p className="flex items-center gap-2 font-display text-lg text-[#800020]">
              <List className="h-4 w-4" />
              {data.aside_title}
            </p>
            <ul className="mt-3">
              {policy.sections.map((section) => {
                const id = slugId(section.title);
                const on = active === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setActive(id)}
                      className={`block border-l-2 px-3 py-2 text-sm transition ${on ? "border-[#800020] bg-[#800020]/10 font-semibold text-[#800020]" : "border-transparent text-[#151515] hover:text-[#800020]"}`}
                    >
                      {section.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="rounded-[22px] bg-[#800020] p-5 text-center text-white">
            <span className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-[#C5A059] text-[#C5A059]">
              <Lock className="h-4 w-4" />
            </span>
            <h2 className="mt-3 font-display text-2xl">{policy.card_title}</h2>
            <p className="mt-2 text-sm leading-6 text-white/85">{policy.card_text}</p>
            <Link href={data.card_href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#C5A059]">
              {data.card_button}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>

        <motion.article initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-[#C5A059]/70 bg-white p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 className="font-display text-4xl text-[#800020] sm:text-5xl">{policy.title}</h2>
            <span className="rounded-full bg-[#F8F5F0] px-3 py-1 text-xs text-[#5c534c]">{data.badge}</span>
          </div>
          <p className="mt-2 text-sm text-[#5c534c]">{policy.updated}</p>
          <p className="mt-4 text-sm leading-7 text-[#151515]">{policy.intro}</p>

          <div className="mt-6 space-y-6">
            {policy.sections.map((section, index) => (
              <section key={section.title} id={slugId(section.title)} className="scroll-mt-28 border-t border-[#C5A059]/40 pt-5">
                <h3 className="font-display text-xl text-[#800020]">
                  {String(index + 1).padStart(2, "0")}. {section.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#5c534c]">{section.text}</p>
                {section.points?.length ? (
                  <ul className="mt-3 space-y-2">
                    {section.points.map((point) => (
                      <li key={point} className="flex gap-2 text-sm leading-6 text-[#151515]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A059]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-[#800020] p-5 text-white sm:flex-row sm:items-center">
            <div className="sm:max-w-xs">
              <p className="font-display text-2xl">{policy.bar_title}</p>
            </div>
            <p className="flex-1 border-[#C5A059]/40 text-sm leading-6 text-white/85 sm:border-l sm:pl-4">{policy.bar_text}</p>
            <Link href={data.bar_href} className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#C5A059] px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-[#151515]">
              {data.bar_button}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
