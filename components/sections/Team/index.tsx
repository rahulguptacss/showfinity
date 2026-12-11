"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { TeamData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Team({ data }: { data: TeamData }) {
  return (
    <section id={data.id} className="bg-[#F8F5F0] px-4 py-10 sm:px-6 sm:py-14">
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
            {data.title} <span className="text-[#800020]">{data.title_accent}</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="mt-4 text-sm leading-7 text-[#5c534c] sm:text-base">
            {data.description}
          </motion.p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.members.map((member, index) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: (index % 4) * 0.08, duration: 0.5, ease }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-[28px] border border-[#C5A059]/70 bg-white shadow-[0_16px_36px_rgba(21,21,21,0.06)]"
            >
              <Link href={`/team/${member.slug}`} className="block">
                <div className="relative h-[420px] bg-[#111111]">
                  <Image src={member.image} alt={member.image_alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover object-[center_18%]" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#800020] via-[#800020]/90 to-transparent px-5 pt-16 pb-5">
                    <h3 className="font-display text-2xl text-white">{member.name}</h3>
                    <p className="mt-1 text-xs font-bold tracking-[0.16em] text-[#C5A059] uppercase">{member.role}</p>
                  </div>
                </div>
                <div className="border-t-4 border-[#C5A059] px-5 py-5">
                  <p className="text-sm leading-6 text-[#5c534c]">{member.bio}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#800020]">
                    {data.view_profile}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
