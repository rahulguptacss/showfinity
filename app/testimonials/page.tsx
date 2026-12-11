import Breadcrumb from "@/components/sections/Breadcrumb";
import Testimonials from "@/components/sections/Testimonials";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function TestimonialsPage() {
  const template = siteData.categories.EventManagement.templateComponents["template-1"];
  const { breadcrumb } = template.pages.testimonials;

  return (
    <>
      <Breadcrumb title={breadcrumb!.title} current={breadcrumb!.current} homeLabel={breadcrumb!.home_label} />
      <Testimonials data={template.sections.testimonials} layout="grid" />
    </>
  );
}
