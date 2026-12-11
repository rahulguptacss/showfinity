import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Statistics from "@/components/sections/Statistics";
import Services from "@/components/sections/Services";
import Events from "@/components/sections/Events";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Blog from "@/components/sections/Blog";
import Cta from "@/components/sections/Cta";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function HomePage() {
  const sections = siteData.categories.EventManagement.templateComponents["template-1"].sections;

  return (
    <>
      <Hero data={sections.hero} />
      <About data={sections.about} />
      <Statistics data={sections.statistics} />
      <Services data={sections.services} />
      <Process data={sections.process} />
      <Events data={{ ...sections.events, items: sections.events.items.slice(0, 3) }} />
      <Testimonials data={sections.testimonials} />
      <Blog data={sections.blog} />
      <Cta data={sections.cta} />
    </>
  );
}
