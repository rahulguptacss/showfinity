import Breadcrumb from "@/components/sections/Breadcrumb";
import Quote from "@/components/sections/Quote";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function QuotePage() {
  const template = siteData.categories.EventManagement.templateComponents["template-1"];
  const { breadcrumb } = template.pages.quote;

  return (
    <>
      <Breadcrumb title={breadcrumb!.title} current={breadcrumb!.current} homeLabel={breadcrumb!.home_label} />
      <Quote data={template.sections.quote} />
    </>
  );
}
