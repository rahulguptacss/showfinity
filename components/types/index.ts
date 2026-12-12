export interface NavLink {
  name: string;
  href?: string;
  children?: NavLink[];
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

export interface ServiceHighlight {
  icon: "flower" | "users" | "calendar" | "bell";
  title: string;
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
  highlights: ServiceHighlight[];
  included_title: string;
  included: string[];
  gallery_title: string;
  gallery: { image: string; image_alt: string }[];
  aside_image: string;
  aside_image_alt: string;
  cta_title: string;
  cta_text: string;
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
  detail_label: string;
  help_title: string;
  help_text: string;
  help_button: string;
  help_href: string;
  cta_button: string;
  cta_href: string;
}

export interface EventFeature {
  icon: "gem" | "users" | "bell" | "camera" | "music" | "spark";
  title: string;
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
  overview_title: string;
  overview: string;
  features: EventFeature[];
  event_type: string;
  guests: string;
  price: string;
  highlights_title: string;
  highlights: EventFeature[];
  gallery_title: string;
  gallery: { image: string; image_alt: string }[];
  schedule_title: string;
  schedule: { time: string; title: string }[];
  faq_title: string;
  faqs: { question: string; answer: string }[];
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
  details_title: string;
  date_label: string;
  location_label: string;
  type_label: string;
  guests_label: string;
  price_label: string;
  book_text: string;
  book_href: string;
  brochure_text: string;
  brochure_href: string;
  related_title: string;
  view_details: string;
  enquiry_title: string;
  enquiry_button: string;
  enquiry_success: string;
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
  category: string;
  featured?: boolean;
}

export interface GalleryData {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  filters: string[];
  view_label: string;
  load_more: string;
  initial_count: number;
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

export interface BlogSection {
  title: string;
  text: string;
  image: string;
  image_alt: string;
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
  intro: string;
  sections: BlogSection[];
  tip_label: string;
  tip: string;
  takeaways_title: string;
  takeaways: string[];
}

export interface MissionPoint {
  icon: "heart" | "spark" | "clock";
  title: string;
  text: string;
}

export interface MissionData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  description: string;
  image: string;
  image_alt: string;
  statement: string;
  points: MissionPoint[];
  button_text: string;
  button_href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  description: string;
  items: FaqItem[];
}

export interface WhyPoint {
  icon: "gem" | "users" | "settings" | "badge" | "coins" | "heart";
  title: string;
  text: string;
}

export interface PromiseItem {
  icon: "handshake" | "calendar" | "award" | "leaf";
  title: string;
  text: string;
}

export interface WhyData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  description: string;
  image: string;
  image_alt: string;
  points: WhyPoint[];
  promise_label: string;
  promise: PromiseItem[];
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  bio: string;
  body: string[];
  image: string;
  image_alt: string;
  meet_label: string;
  headline: string;
  email: string;
  linkedin: string;
  instagram: string;
  plan_text: string;
  plan_href: string;
  expertise_title: string;
  approach_title: string;
  expertise: { icon: "idea" | "flower" | "layers" | "camera"; title: string; text: string }[];
  approach_image: string;
  approach_image_alt: string;
  approach: string[];
  skills_title: string;
  skills_note: string;
  skills: { name: string; value: number }[];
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
  search_title: string;
  search_placeholder: string;
  categories_title: string;
  categories: { name: string; count: string }[];
  recent_title: string;
  promo_title: string;
  promo_text: string;
  promo_button: string;
  promo_href: string;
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
  placeholder?: string;
  group?: string;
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

export interface PolicySection {
  title: string;
  text: string;
  points?: string[];
}

export interface PolicyItem {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  card_title: string;
  card_text: string;
  bar_title: string;
  bar_text: string;
  sections: PolicySection[];
}

export interface PoliciesData {
  id: string;
  aside_title: string;
  badge: string;
  card_button: string;
  card_href: string;
  bar_button: string;
  bar_href: string;
  items: PolicyItem[];
}

export interface SitemapGroup {
  title: string;
  icon: "building" | "calendar" | "ticket" | "scale";
  match?: string[];
  from?: "services";
}

export interface SitemapData {
  id: string;
  title: string;
  description: string;
  fallback_group: string;
  groups: SitemapGroup[];
}

export interface PartnersData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  description: string;
  cta_text: string;
  cta_button: string;
  cta_href: string;
  items: { name: string; role: string; image: string; image_alt: string }[];
}

export interface QuoteData {
  id: string;
  eyebrow: string;
  title: string;
  title_accent: string;
  description: string;
  points: string[];
  form_text: string;
  groups: { id: string; number: string; title: string }[];
  image: string;
  image_alt: string;
  image_caption: string;
  next_title: string;
  steps: { title: string; text: string }[];
  privacy: string;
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

export interface CareerField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select";
  required: boolean;
  placeholder: string;
  options?: string[];
  wide?: boolean;
}

export interface CareersData {
  id: string;
  eyebrow: string;
  description: string;
  image: string;
  image_alt: string;
  perks_title: string;
  perks: { icon: "spark" | "users" | "chart" | "scale"; title: string; text: string }[];
  openings_title: string;
  openings_note: string;
  apply_label: string;
  roles: { id: string; title: string; category: string; icon: "briefcase" | "palette" | "megaphone"; text: string }[];
  form_title: string;
  form_text: string;
  form_badge: string;
  applying_label: string;
  fields: CareerField[];
  resume_label: string;
  resume_action: string;
  resume_hint: string;
  cover_label: string;
  cover_placeholder: string;
  consent_before: string;
  consent_link: string;
  consent_after: string;
  privacy_href: string;
  submit_text: string;
  success_text: string;
  side_image: string;
  side_image_alt: string;
  process_title: string;
  process_text: string;
  steps: { title: string; text: string }[];
}

export interface NotFoundData {
  id: string;
  code: string;
  title: string;
  text: string;
  home_text: string;
  home_href: string;
  contact_text: string;
  contact_href: string;
}

export interface ThankYouData {
  id: string;
  title: string;
  text: string;
  button_text: string;
  button_href: string;
}

export interface BackToTopData {
  aria_label: string;
}

export interface SiteData {
  common: {
    meta: { title: string; description: string };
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
              components: { key: string; component: string; limit?: number }[];
            }
          >;
          sections: {
            hero: HeroData;
            about: AboutData;
            mission: MissionData;
            vision: MissionData;
            why: WhyData;
            faq: FaqData;
            statistics: StatisticsData;
            team: TeamData;
            partners: PartnersData;
            sitemap: SitemapData;
            policies: PoliciesData;
            careers: CareersData;
            thankYou: ThankYouData;
            notFound: NotFoundData;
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
