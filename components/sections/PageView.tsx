import { notFound } from "next/navigation";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";
import About from "@/components/sections/About";
import Blog from "@/components/sections/Blog";
import BlogDetail from "@/components/sections/BlogDetail";
import Breadcrumb from "@/components/sections/Breadcrumb";
import Careers from "@/components/sections/Careers";
import Contact from "@/components/sections/Contact";
import Cta from "@/components/sections/Cta";
import EventDetail from "@/components/sections/EventDetail";
import Events from "@/components/sections/Events";
import Faq from "@/components/sections/Faq";
import Gallery from "@/components/sections/Gallery";
import Hero from "@/components/sections/Hero";
import Mission from "@/components/sections/Mission";
import NotFoundView from "@/components/sections/NotFound";
import Partners from "@/components/sections/Partners";
import PolicyView from "@/components/sections/Policy";
import Process from "@/components/sections/Process";
import PromiseBar from "@/components/sections/Promise";
import Quote from "@/components/sections/Quote";
import ServiceDetail from "@/components/sections/ServiceDetail";
import Services from "@/components/sections/Services";
import Sitemap from "@/components/sections/Sitemap";
import Statistics from "@/components/sections/Statistics";
import Team from "@/components/sections/Team";
import TeamProfile from "@/components/sections/TeamProfile";
import Testimonials from "@/components/sections/Testimonials";
import ThankYou from "@/components/sections/ThankYou";
import Vision from "@/components/sections/Vision";
import Why from "@/components/sections/Why";

const siteData = rawData as SiteData;

function template() {
  return siteData.categories.EventManagement.templateComponents["template-1"];
}

type Detail =
  | { kind: "event"; item: ReturnType<typeof template>["sections"]["events"]["items"][number] }
  | { kind: "service"; item: ReturnType<typeof template>["sections"]["services"]["items"][number] }
  | { kind: "blog"; item: ReturnType<typeof template>["sections"]["blog"]["items"][number] }
  | { kind: "team"; item: ReturnType<typeof template>["sections"]["team"]["members"][number] };

function detailTitle(detail: Detail) {
  return detail.kind === "team" ? detail.item.name : detail.item.title;
}

export function pageTemplate() {
  return template();
}

export default function PageView({ pageKey, slug }: { pageKey: string; slug?: string }) {
  const data = template();
  const page = data.pages[pageKey];
  if (!page) notFound();

  let detail: Detail | null = null;
  if (pageKey === "event-detail") {
    const item = data.sections.events.items.find((entry) => entry.slug === slug);
    if (!item) notFound();
    detail = { kind: "event", item };
  } else if (pageKey === "service-detail") {
    const item = data.sections.services.items.find((entry) => entry.slug === slug);
    if (!item) notFound();
    detail = { kind: "service", item };
  } else if (pageKey === "blog-detail") {
    const item = data.sections.blog.items.find((entry) => entry.slug === slug);
    if (!item) notFound();
    detail = { kind: "blog", item };
  } else if (pageKey === "team-detail") {
    const item = data.sections.team.members.find((entry) => entry.slug === slug);
    if (!item) notFound();
    detail = { kind: "team", item };
  }

  const policy = data.sections.policies.items.find((item) => item.slug === pageKey);

  return (
    <>
      {page.components.map((block) => {
        const key = block.key;
        switch (block.component) {
          case "Hero":
            return <Hero key={key} data={data.sections.hero} />;
          case "About":
            return <About key={key} data={data.sections.about} />;
          case "Statistics":
            return <Statistics key={key} data={data.sections.statistics} />;
          case "Services":
            return <Services key={key} data={data.sections.services} />;
          case "Events":
            return (
              <Events
                key={key}
                data={block.limit ? { ...data.sections.events, items: data.sections.events.items.slice(0, block.limit) } : data.sections.events}
              />
            );
          case "Process":
            return <Process key={key} data={data.sections.process} />;
          case "Testimonials":
            return <Testimonials key={key} data={data.sections.testimonials} />;
          case "Blog":
            return <Blog key={key} data={data.sections.blog} />;
          case "Cta":
            return <Cta key={key} data={data.sections.cta} />;
          case "Breadcrumb": {
            const crumb = page.breadcrumb;
            if (!crumb) return null;
            const title = detail ? detailTitle(detail) : crumb.title;
            const current = detail ? detailTitle(detail) : crumb.current;
            return <Breadcrumb key={key} title={title} current={current} homeLabel={crumb.home_label} />;
          }
          case "Mission":
            return <Mission key={key} data={data.sections.mission} />;
          case "Vision":
            return <Vision key={key} data={data.sections.vision} />;
          case "Why":
            return <Why key={key} data={data.sections.why} />;
          case "Promise":
            return <PromiseBar key={key} label={data.sections.why.promise_label} items={data.sections.why.promise} />;
          case "Faq":
            return <Faq key={key} data={data.sections.faq} />;
          case "Team":
            return <Team key={key} data={data.sections.team} />;
          case "Partners":
            return <Partners key={key} data={data.sections.partners} />;
          case "Sitemap":
            return (
              <Sitemap
                key={key}
                data={data.sections.sitemap}
                header={siteData.common.Header}
                services={data.sections.services.items.map((item) => ({ title: item.title, slug: item.slug }))}
              />
            );
          case "Gallery":
            return <Gallery key={key} data={data.sections.gallery} />;
          case "Quote":
            return <Quote key={key} data={data.sections.quote} />;
          case "Contact":
            return <Contact key={key} data={data.sections.contact} />;
          case "Policy":
            if (!policy) return null;
            return <PolicyView key={key} data={data.sections.policies} policy={policy} />;
          case "Careers":
            return <Careers key={key} data={data.sections.careers} />;
          case "ThankYou":
            return <ThankYou key={key} data={data.sections.thankYou} />;
          case "NotFound":
            return <NotFoundView key={key} data={data.sections.notFound} />;
          case "EventDetail":
            if (detail?.kind !== "event") return null;
            return <EventDetail key={key} events={data.sections.events} item={detail.item} />;
          case "ServiceDetail":
            if (detail?.kind !== "service") return null;
            return <ServiceDetail key={key} services={data.sections.services} item={detail.item} />;
          case "BlogDetail":
            if (detail?.kind !== "blog") return null;
            return <BlogDetail key={key} blog={data.sections.blog} item={detail.item} />;
          case "TeamProfile":
            if (detail?.kind !== "team") return null;
            return <TeamProfile key={key} member={detail.item} />;
          default:
            return null;
        }
      })}
    </>
  );
}
