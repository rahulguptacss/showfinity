import Breadcrumb from "@/components/sections/Breadcrumb";
import Blog from "@/components/sections/Blog";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function BlogPage() {
  const template = siteData.categories.EventManagement.templateComponents["template-1"];
  const { breadcrumb } = template.pages.blog;

  return (
    <>
      <Breadcrumb title={breadcrumb!.title} current={breadcrumb!.current} homeLabel={breadcrumb!.home_label} />
      <Blog data={template.sections.blog} />
    </>
  );
}
