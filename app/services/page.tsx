import Breadcrumb from "@/components/sections/Breadcrumb";
import Services from "@/components/sections/Services";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function ServicesPage() {
  const template = siteData.categories.EventManagement.templateComponents["template-1"];
  const { breadcrumb } = template.pages.services;

  return (
    <>
      <Breadcrumb title={breadcrumb!.title} current={breadcrumb!.current} homeLabel={breadcrumb!.home_label} />
      <Services data={template.sections.services} />
    </>
  );
}
