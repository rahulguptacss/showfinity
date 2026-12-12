import { notFound } from "next/navigation";
import PageView, { pageTemplate } from "@/components/sections/PageView";

export function generateStaticParams() {
  return pageTemplate().sections.team.members.map((member) => ({ slug: member.slug }));
}

export default async function TeamDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = pageTemplate().sections.team.members.find((entry) => entry.slug === slug);
  if (!member) notFound();

  return <PageView pageKey="team-detail" slug={slug} />;
}
