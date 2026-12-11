export interface NavLink {
  name: string;
  href: string;
}

export interface HeaderData {
  logo_text: string;
  logo_tagline: string;
  logo_image: string;
  logo_image_top: string;
  links: NavLink[];
  button_text: string;
  button_href: string;
  menu_open: string;
  menu_close: string;
}

export interface HeroSlide {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  image_alt: string;
}

export interface HeroData {
  id: string;
  primary_text: string;
  primary_href: string;
  secondary_text: string;
  secondary_href: string;
  prev_label: string;
  next_label: string;
  interval_ms: number;
  slides: HeroSlide[];
}

export interface AboutStat {
  icon: "calendar" | "users" | "award" | "trophy";
  value: number;
  suffix: string;
  label: string;
}

export interface AboutHighlight {
  icon: "gem" | "users" | "settings" | "handshake";
  title: string;
}

export interface AboutData {
  id: string;
  eyebrow: string;
  title_start: string;
  title_highlight: string;
  description: string;
  highlights: AboutHighlight[];
  image: string;
  image_alt: string;
  image_secondary: string;
  image_secondary_alt: string;
  button_text: string;
  button_href: string;
}

export interface StatisticsData {
  id: string;
  items: AboutStat[];
}

export interface ServiceItem {
  slug: string;
  title: string;
  text: string;
  detail: string;
  body: string[];
  image: string;
  image_alt: string;
  icon: "rings" | "briefcase" | "music" | "gallery" | "rocket" | "star";
}

export interface ServicesData {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  read_more: string;
  read_less: string;
  view_details: string;
  items: ServiceItem[];
  button_text: string;
  button_href: string;
}

export interface EventItem {
  slug: string;
  title: string;
  date: string;
  location: string;
  badge: string;
  href: string;
  body: string[];
  image: string;
  image_alt: string;
  category: string;
  icon: "rings" | "music" | "users" | "rocket" | "glass";
}

export interface EventsData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  description: string;
  button_text: string;
  button_href: string;
  items: EventItem[];
}

export interface ProcessStep {
  title: string;
  text: string;
  icon: "plan" | "design" | "organize" | "execute";
}

export interface ProcessData {
  id: string;
  eyebrow: string;
  title: string;
  steps: ProcessStep[];
}

export interface GalleryItem {
  image: string;
  image_alt: string;
  title: string;
}

export interface GalleryData {
  id: string;
  eyebrow: string;
  title: string;
  close_label: string;
  items: GalleryItem[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  rating: number;
  image: string;
  image_alt: string;
}

export interface TestimonialsData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  description: string;
  note: string;
  review_value: string;
  review_label: string;
  photos: { image: string; image_alt: string }[];
  prev_label: string;
  next_label: string;
  items: TestimonialItem[];
}

export interface BlogItem {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string[];
  image: string;
  image_alt: string;
  href: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  bio: string;
  body: string[];
  image: string;
  image_alt: string;
}

export interface TeamData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  description: string;
  view_profile: string;
  back_label: string;
  members: TeamMember[];
}

export interface BlogData {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  read_more: string;
  button_text: string;
  button_href: string;
  items: BlogItem[];
}

export interface CtaData {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  button_text: string;
  button_href: string;
}

export interface ContactField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea" | "date" | "number";
  required: boolean;
  options?: string[];
}

export interface ContactData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  description: string;
  info_title: string;
  info_text: string;
  form_title: string;
  form_text: string;
  address_label: string;
  phone_label: string;
  email_label: string;
  hours_label: string;
  fields: ContactField[];
  submit_text: string;
  success_text: string;
  image: string;
  image_alt: string;
  phone: string;
  phone_href: string;
  email: string;
  email_href: string;
  address: string;
  hours: string;
  map_src: string;
  map_title: string;
}

export interface QuoteData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  description: string;
  points: string[];
  fields: ContactField[];
  submit_text: string;
  success_text: string;
}

export interface FooterData {
  logo_image: string;
  logo_alt: string;
  description: string;
  quick_title: string;
  quick_links: NavLink[];
  support_title: string;
  support_links: NavLink[];
  contact_title: string;
  phone: string;
  phone_href: string;
  email: string;
  email_href: string;
  address: string;
  hours: string;
  socials: { name: string; href: string }[];
  copyright: string;
}

export interface BackToTopData {
  aria_label: string;
}

export interface SiteData {
  common: {
    Header: HeaderData;
    Footer: FooterData;
    BackToTop: BackToTopData;
  };
  categories: {
    EventManagement: {
      templateComponents: {
        "template-1": {
          pages: Record<
            string,
            {
              title: string;
              pageName: string;
              breadcrumb?: { title: string; current: string; home_label: string };
              components: { key: string; component: string }[];
            }
          >;
          sections: {
            hero: HeroData;
            about: AboutData;
            statistics: StatisticsData;
            team: TeamData;
            services: ServicesData;
            events: EventsData;
            process: ProcessData;
            gallery: GalleryData;
            testimonials: TestimonialsData;
            blog: BlogData;
            cta: CtaData;
            contact: ContactData;
            quote: QuoteData;
          };
        };
      };
    };
  };
}
