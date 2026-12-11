import Breadcrumb from "@/components/sections/Breadcrumb";
import Gallery from "@/components/sections/Gallery";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function GalleryPage() {
  const template = siteData.categories.EventManagement.templateComponents["template-1"];
  const { breadcrumb } = template.pages.gallery;

  return (
    <>
      <Breadcrumb title={breadcrumb!.title} current={breadcrumb!.current} homeLabel={breadcrumb!.home_label} />
      <Gallery data={template.sections.gallery} />
    </>
  );
}
