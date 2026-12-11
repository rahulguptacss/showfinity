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
  return template().sections.services.items.map((item) => ({ slug: item.slug }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = template();
  const item = data.sections.services.items.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <>
      <Breadcrumb title={item.title} current={item.title} homeLabel="Home" />
      <Detail
        image={item.image}
        imageAlt={item.image_alt}
        kicker={data.sections.services.eyebrow}
        title={item.title}
        paragraphs={[item.text, item.detail, ...item.body]}
        backHref="/services"
        backLabel={data.sections.services.button_text}
        ctaText={data.sections.cta.button_text}
        ctaHref={data.sections.cta.button_href}
      />
    </>
  );
}
