import { notFound } from "next/navigation";
import Breadcrumb from "@/components/sections/Breadcrumb";
import Detail from "@/components/sections/Detail";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

function template() {
  return siteData.categories.EventManagement.templateComponents["template-1"];
}

export function generateStaticParams() {
  return template().sections.events.items.map((item) => ({ slug: item.slug }));
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = template();
  const item = data.sections.events.items.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <>
      <Breadcrumb title={item.title} current={item.title} homeLabel="Home" />
      <Detail
        image={item.image}
        imageAlt={item.image_alt}
        kicker={item.badge}
        title={item.title}
        paragraphs={item.body}
        meta={[
          { label: item.date, icon: "date" },
          { label: item.location, icon: "place" },
        ]}
        backHref="/events"
        backLabel={data.sections.events.button_text}
        ctaText={data.sections.cta.button_text}
        ctaHref={data.sections.cta.button_href}
      />
    </>
  );
}
