import Breadcrumb from "@/components/sections/Breadcrumb";
import About from "@/components/sections/About";
import Statistics from "@/components/sections/Statistics";
import Team from "@/components/sections/Team";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function AboutPage() {
  const template = siteData.categories.EventManagement.templateComponents["template-1"];
  const { breadcrumb } = template.pages.about;

  return (
    <>
      <Breadcrumb title={breadcrumb!.title} current={breadcrumb!.current} homeLabel={breadcrumb!.home_label} />
      <About data={template.sections.about} />
      <Statistics data={template.sections.statistics} />
      <Team data={template.sections.team} />
    </>
  );
}
