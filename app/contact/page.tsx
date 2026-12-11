import Breadcrumb from "@/components/sections/Breadcrumb";
import Contact from "@/components/sections/Contact";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function ContactPage() {
  const template = siteData.categories.EventManagement.templateComponents["template-1"];
  const { breadcrumb } = template.pages.contact;

  return (
    <>
      <Breadcrumb title={breadcrumb!.title} current={breadcrumb!.current} homeLabel={breadcrumb!.home_label} />
      <Contact data={template.sections.contact} />
    </>
  );
}
