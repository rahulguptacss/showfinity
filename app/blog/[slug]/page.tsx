import { notFound } from "next/navigation";
import PageView, { pageTemplate } from "@/components/sections/PageView";

export function generateStaticParams() {
  return pageTemplate().sections.blog.items.map((item) => ({ slug: item.slug }));
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = pageTemplate().sections.blog.items.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return <PageView pageKey="blog-detail" slug={slug} />;
}
