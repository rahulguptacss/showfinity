import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/sections/Breadcrumb";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

function template() {
  return siteData.categories.EventManagement.templateComponents["template-1"];
}

export function generateStaticParams() {
  return template().sections.team.members.map((member) => ({ slug: member.slug }));
}

export default async function TeamDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = template();
  const member = data.sections.team.members.find((entry) => entry.slug === slug);
  if (!member) notFound();

  return (
    <>
      <Breadcrumb title={member.name} current={member.name} homeLabel="Home" />
      <section className="bg-white px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="overflow-hidden rounded-[28px] border border-[#C5A059]/70 bg-[#111111] lg:sticky lg:top-28">
            <div className="relative h-[460px] sm:h-[560px]">
              <Image src={member.image} alt={member.image_alt} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-[center_18%]" />
            </div>
            <div className="border-t-4 border-[#C5A059] bg-[#800020] px-5 py-5 text-white">
              <p className="text-xs font-bold tracking-[0.18em] text-[#C5A059] uppercase">{member.role}</p>
              <h2 className="mt-2 font-display text-3xl">{member.name}</h2>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-[#800020] uppercase">{data.sections.team.eyebrow}</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-[#151515] sm:text-5xl">{member.role}</h2>
            <p className="mt-4 text-base leading-7 text-[#5c534c]">{member.bio}</p>
            <div className="mt-6 space-y-4">
              {member.body.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-7 text-[#5c534c] sm:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href={data.sections.cta.button_href} className="group inline-flex items-center rounded-full border border-[#C5A059]/80 bg-[#800020] py-1 pr-1 pl-4 text-sm font-semibold text-white">
                {data.sections.cta.button_text}
                <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
              <Link href="/about" className="text-sm font-semibold text-[#800020]">
                {data.sections.team.back_label}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
