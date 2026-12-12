"use client";

import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Camera, Flower2, Layers, Lightbulb, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { TeamMember } from "../../types";
import SocialIcon from "../../ui/SocialIcon";

const ease = [0.22, 1, 0.36, 1] as const;

const expertiseIcons = {
  idea: Lightbulb,
  flower: Flower2,
  layers: Layers,
  camera: Camera,
} as const;

function SkillBar({ name, value, delay }: { name: string; value: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2.2,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, delay]);

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between text-sm font-semibold text-[#151515]">
        <span>{name}</span>
        <span>{count}%</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#800020]/10">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 2.2, delay, ease }}
          className="h-full rounded-full bg-gradient-to-r from-[#800020] to-[#C5A059]"
        />
      </div>
    </div>
  );
}

export default function TeamProfile({ member }: { member: TeamMember }) {
  return (
    <section className="bg-[#F8F5F0] px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, ease }} className="overflow-hidden rounded-[28px] border border-[#C5A059] bg-[#800020] shadow-[0_16px_36px_rgba(128,0,32,0.12)]">
            <div className="relative h-[420px] sm:h-[480px]">
              <Image src={member.image} alt={member.image_alt} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-[center_15%]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#800020] via-[#800020]/85 to-transparent px-5 pt-16 pb-5 text-white">
                <p className="font-display text-3xl">{member.name}</p>
                <p className="mt-1 text-xs font-bold tracking-[0.16em] text-[#C5A059] uppercase">{member.role}</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, ease }}>
            <p className="text-xs font-bold tracking-[0.2em] text-[#C5A059] uppercase">{member.meet_label}</p>
            <h2 className="mt-2 font-display text-4xl text-[#800020] sm:text-5xl">{member.name}</h2>
            <p className="mt-1 text-sm font-bold tracking-[0.14em] text-[#800020] uppercase">{member.role}</p>
            <p className="mt-3 text-sm leading-7 font-medium text-[#151515] italic">{member.headline}</p>
            <div className="my-4 flex items-center gap-3" aria-hidden>
              <span className="h-px flex-1 bg-[#C5A059]/70" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A059]" />
              <span className="h-px flex-1 bg-[#C5A059]/70" />
            </div>
            <div className="space-y-3">
              {member.body.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-7 text-[#5c534c]">{paragraph}</p>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href={`mailto:${member.email}`} aria-label="Email" className="grid h-9 w-9 place-items-center rounded-full border border-[#800020]/30 text-[#800020] transition hover:bg-[#800020] hover:text-white">
                <Mail className="h-4 w-4" />
              </a>
              <span className="h-4 w-px bg-[#C5A059]" />
              <a href={member.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-full border border-[#800020]/30 text-[#800020] transition hover:bg-[#800020] hover:text-white">
                <SocialIcon name="LinkedIn" />
              </a>
              <span className="h-4 w-px bg-[#C5A059]" />
              <a href={member.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full border border-[#800020]/30 text-[#800020] transition hover:bg-[#800020] hover:text-white">
                <SocialIcon name="Instagram" />
              </a>
              <Link href={member.plan_href} className="group ml-auto inline-flex items-center gap-2 rounded-full bg-[#800020] px-4 py-2.5 text-sm font-semibold text-white">
                {member.plan_text}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-2">
          <div className="flex flex-col">
            <h3 className="font-display text-3xl text-[#800020]">{member.expertise_title}</h3>
            <div className="mt-4 grid flex-1 gap-3 sm:grid-cols-2">
              {member.expertise.map((item, index) => {
                const Icon = expertiseIcons[item.icon];
                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06 }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-[#C5A059]/50 bg-white p-4"
                  >
                    <Icon className="h-5 w-5 text-[#800020]" />
                    <h4 className="mt-2 font-display text-lg text-[#800020]">{item.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-[#5c534c]">{item.text}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
          <div className="flex flex-col">
            <h3 className="font-display text-3xl text-[#800020]">{member.approach_title}</h3>
            <div className="mt-4 grid min-h-0 flex-1 items-stretch gap-4 sm:grid-cols-[0.9fr_1.1fr]">
              <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative h-56 overflow-hidden rounded-2xl sm:h-full sm:min-h-[260px]">
                <Image src={member.approach_image} alt={member.approach_image_alt} fill sizes="280px" className="object-cover" />
              </motion.div>
              <div className="flex flex-col justify-center space-y-3">
                {member.approach.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-7 text-[#5c534c]">{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="font-display text-3xl text-[#800020]">{member.skills_title}</h3>
          <div className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {member.skills.map((skill, index) => (
              <SkillBar key={skill.name} name={skill.name} value={skill.value} delay={index * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
