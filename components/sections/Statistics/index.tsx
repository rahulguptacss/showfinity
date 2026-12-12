"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Calendar, Trophy, Users } from "lucide-react";
import type { AboutStat, StatisticsData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

const statIcons: Record<AboutStat["icon"], typeof Calendar> = {
  calendar: Calendar,
  users: Users,
  award: Award,
  trophy: Trophy,
};

function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 1300);
      setCurrent(Math.round(value * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, value]);

  return <span ref={ref}>{current}</span>;
}

export default function Statistics({ data }: { data: StatisticsData }) {
  return (
    <section id={data.id} className="bg-white px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-14">
      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.items.map((stat, index) => {
          const Icon = statIcons[stat.icon];
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, ease }}
              className="group relative overflow-hidden rounded-2xl border border-[#C5A059]/50 bg-[#800020] px-5 py-5 text-white shadow-[0_14px_30px_rgba(128,0,32,0.18)]"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-[#C5A059]" aria-hidden />
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#C5A059] bg-[#6b001a] text-[#C5A059]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-4xl leading-none">
                    <Count value={stat.value} />
                    {stat.suffix}
                  </p>
                  <p className="mt-2 text-sm text-[#F3E6C8]">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
