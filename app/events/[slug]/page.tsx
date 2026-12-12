import { notFound } from "next/navigation";
import PageView, { pageTemplate } from "@/components/sections/PageView";

export function generateStaticParams() {
  return pageTemplate().sections.events.items.map((item) => ({ slug: item.slug }));
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = pageTemplate().sections.events.items.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return <PageView pageKey="event-detail" slug={slug} />;
}
