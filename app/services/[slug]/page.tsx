import { notFound } from "next/navigation";
import PageView, { pageTemplate } from "@/components/sections/PageView";

export function generateStaticParams() {
  return pageTemplate().sections.services.items.map((item) => ({ slug: item.slug }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = pageTemplate().sections.services.items.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return <PageView pageKey="service-detail" slug={slug} />;
}
