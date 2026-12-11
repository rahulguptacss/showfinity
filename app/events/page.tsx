import Breadcrumb from "@/components/sections/Breadcrumb";
import Events from "@/components/sections/Events";
import Process from "@/components/sections/Process";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function EventsPage() {
  const template = siteData.categories.EventManagement.templateComponents["template-1"];
  const { breadcrumb } = template.pages.events;

  return (
    <>
      <Breadcrumb title={breadcrumb!.title} current={breadcrumb!.current} homeLabel={breadcrumb!.home_label} />
      <Events data={template.sections.events} />
      <Process data={template.sections.process} />
    </>
  );
}
