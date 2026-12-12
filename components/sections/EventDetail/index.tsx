"use client";

import { type FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, Bell, BriefcaseBusiness, Calendar, Camera, ChevronDown,
  ChevronLeft, ChevronRight, Download, Gem, Mail, MapPin, Music,
  Phone, Sparkles, SquarePen, User, Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { EventFeature, EventItem, EventsData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;
const icons: Record<EventFeature["icon"], typeof Gem> = {
  gem: Gem,
  users: Users,
  bell: Bell,
  camera: Camera,
  music: Music,
  spark: Sparkles,
};

const heading = "font-display text-[24px] leading-[1.12] font-bold tracking-[-0.035em] text-[#800020] sm:text-[29px] xl:text-[32px]";
const burgundy = "bg-[#800020]";
const sidebarCard = "overflow-hidden rounded-[16px] border border-[#C5A059]/50 bg-[#F8F5F0] shadow-[0_5px_12px_rgba(128,0,32,0.08)]";

const fields = [
  { name: "name", label: "Your Name", type: "text", icon: User },
  { name: "phone", label: "Phone Number", type: "tel", icon: Phone },
  { name: "email", label: "Email Address", type: "email", icon: Mail },
  { name: "date", label: "Event Date", type: "date", icon: Calendar },
] as const;

function GoldRule() {
  return (
    <div aria-hidden="true" className="relative mt-2 h-2 w-24">
      <span className="absolute top-1 left-0 h-px w-full bg-[#C5A059]" />
      <span className="absolute top-[2px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-[#C5A059]" />
      <span className="absolute top-[3px] left-[38%] h-1 w-1 rotate-45 bg-[#C5A059]" />
      <span className="absolute top-[3px] right-[38%] h-1 w-1 rotate-45 bg-[#C5A059]" />
    </div>
  );
}

export default function EventDetail({
  events,
  item,
}: {
  events: EventsData;
  item: EventItem;
}) {
  const router = useRouter();
  const [faq, setFaq] = useState(0);
  const [shot, setShot] = useState(0);
  const [slideInstant, setSlideInstant] = useState(false);
  const [perView, setPerView] = useState(4);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [eventDate, setEventDate] = useState("");
  const [dateFocused, setDateFocused] = useState(false);
  const [minDate, setMinDate] = useState("");

  const related = events.items.filter((entry) => entry.slug !== item.slug).slice(0, 3);
  const photos = item.gallery;
  const loop = photos.length > 1 ? [...photos, ...photos] : photos;

  useEffect(() => {
    const sync = () => setPerView(window.innerWidth < 640 ? 2 : 4);
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  useEffect(() => {
    if (shot === photos.length && photos.length > 1) {
      const timer = window.setTimeout(() => {
        setSlideInstant(true);
        setShot(0);
      }, 700);
      return () => window.clearTimeout(timer);
    }
    if (slideInstant) {
      const frame = window.requestAnimationFrame(() => setSlideInstant(false));
      return () => window.cancelAnimationFrame(frame);
    }
  }, [shot, slideInstant, photos.length]);

  useEffect(() => {
    if (photos.length < 2 || galleryPaused) return;
    const timer = window.setTimeout(() => setShot((value) => value + 1), 4000);
    return () => window.clearTimeout(timer);
  }, [shot, photos.length, galleryPaused]);

  const moveGallery = (direction: number) => {
    if (photos.length < 2) return;
    if (direction < 0 && shot === 0) {
      setSlideInstant(true);
      setShot(photos.length);
      window.setTimeout(() => {
        setSlideInstant(false);
        setShot(photos.length - 1);
      }, 30);
      return;
    }
    setShot((value) => value + direction);
  };

  // Existing local form behavior; connect your enquiry API here for real submission.
  useEffect(() => {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    setMinDate(`${now.getFullYear()}-${month}-${day}`);
  }, []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (minDate && eventDate < minDate) return;
    router.push("/thank-you");
  };

  const details = [
    { icon: Calendar, label: events.date_label, value: item.date },
    { icon: MapPin, label: events.location_label, value: item.location },
    { icon: BriefcaseBusiness, label: events.type_label, value: item.event_type },
    { icon: Users, label: events.guests_label, value: item.guests },
  ];

  return (
    <section className="relative isolate overflow-clip bg-[radial-gradient(ellipse_at_top_left,#fffdfb_0%,#faf6f3_60%,#fffdfb_100%)] px-4 py-6 text-[#171313] sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto grid max-w-[1320px] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(260px,26%)] xl:gap-8">
        {/* MAIN CONTENT */}
        <div className="min-w-0 space-y-6">
          {/* EVENT OVERVIEW */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            className="grid items-start gap-5 sm:grid-cols-2"
          >
            <div className="relative aspect-[1.58] overflow-hidden rounded-[13px]">
              <Image
                src={item.image}
                alt={item.image_alt}
                fill
                priority
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 36vw"
                className="object-cover"
              />
            </div>

            <div className="min-w-0">
              <h2 className={heading}>{item.overview_title}</h2>
              <p className="mt-2 text-[13px] leading-[1.55] text-[#262020] sm:text-[14px] xl:text-[15px]">
                {item.overview}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2 min-[440px]:grid-cols-4">
                {item.features.map((feature) => {
                  const Icon = icons[feature.icon];
                  return (
                    <div
                      key={feature.title}
                      className="flex min-w-0 flex-col items-center justify-center gap-2 rounded-[13px] bg-[#faeeeb] px-1.5 py-3 text-center transition-colors hover:bg-[#f5dfdc]"
                    >
                      <Icon aria-hidden="true" className="h-7 w-7 text-[#85001e] xl:h-8 xl:w-8" strokeWidth={1.6} />
                      <p className="break-words text-[11px] font-semibold leading-[1.2] xl:text-[12px]">{feature.title}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* EVENT HIGHLIGHTS */}
          <div className="border-b border-[#f0dfd9] pb-5">
            <h3 className={heading}>{item.highlights_title}</h3>
            <div className="mt-3 grid grid-cols-2 gap-y-4 sm:grid-cols-5">
              {item.highlights.map((highlight, index) => {
                const Icon = icons[highlight.icon];
                return (
                  <motion.div
                    key={highlight.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.06 }}
                    className="relative flex min-w-0 flex-col items-center gap-2 px-2 text-center sm:border-r sm:border-[#eac98f] sm:last:border-r-0"
                  >
                    <span className={`${burgundy} grid h-10 w-10 place-items-center rounded-full text-[#C5A059] shadow-sm xl:h-12 xl:w-12`}>
                      <Icon aria-hidden="true" className="h-5 w-5 xl:h-6 xl:w-6" strokeWidth={1.6} />
                    </span>
                    <p className="max-w-[125px] text-[12px] font-semibold leading-tight xl:text-[13px]">{highlight.title}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* EVENT GALLERY */}
          <div>
            <h3 className={heading}>{item.gallery_title}</h3>
            <GoldRule />
            {photos.length > 0 && (
              <div
                className="mt-3 flex items-center gap-2 sm:gap-3"
                onMouseEnter={() => setGalleryPaused(true)}
                onMouseLeave={() => setGalleryPaused(false)}
              >
                <button
                  type="button"
                  aria-label="Previous photos"
                  onClick={() => moveGallery(-1)}
                  disabled={photos.length < 2}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#800020] text-white transition hover:bg-[#800020]/80 disabled:opacity-40"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0 flex-1 overflow-hidden">
                  <motion.div
                    className="flex"
                    animate={{ x: `-${shot * (100 / (loop.length || 1))}%` }}
                    transition={slideInstant ? { duration: 0 } : { duration: 0.7, ease }}
                    style={{ width: `${(loop.length / Math.min(perView, loop.length || 1)) * 100}%` }}
                  >
                    {loop.map((photo, index) => (
                      <div key={`${photo.image}-${index}`} className="px-1 sm:px-1.5" style={{ width: `${100 / (loop.length || 1)}%` }}>
                        <div className="group relative aspect-[1.46] overflow-hidden rounded-[12px]">
                          <Image
                            src={photo.image}
                            alt={photo.image_alt}
                            fill
                            sizes="(max-width: 639px) 40vw, 18vw"
                            className="object-cover transition duration-500 group-hover:scale-105"
                          />
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </div>
                <button
                  type="button"
                  aria-label="Next photos"
                  onClick={() => moveGallery(1)}
                  disabled={photos.length < 2}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#800020] text-white transition hover:bg-[#800020]/80 disabled:opacity-40"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>

          {/* SCHEDULE AND FAQ */}
          <div className="grid min-w-0 gap-6 border-b border-[#f0dfd9] pb-5 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-5">
            <div className="min-w-0 md:border-r md:border-[#f0dfd9] md:pr-4">
              <h3 className={heading}>{item.schedule_title}</h3>
              <ol className="relative ml-3 mt-4 space-y-3.5 border-l-2 border-[#800020] pl-5">
                {item.schedule.map((row, index) => (
                  <li key={`${row.time}-${index}`} className="relative flex min-w-0 items-center gap-2.5">
                    <span aria-hidden="true" className="absolute top-1/2 -left-[25px] h-[11px] w-[11px] -translate-y-1/2 rounded-full bg-[#800020]" />
                    <span className="shrink-0 rounded-[7px] bg-[#F8F5F0] px-2 py-1 text-[12px] font-bold leading-tight text-[#800020] xl:text-[13px]">{row.time}</span>
                    <p className="min-w-0 text-[12px] font-medium leading-snug xl:text-[13px]">{row.title}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="min-w-0">
              <h3 className={heading}>{item.faq_title}</h3>
              <div className="mt-3 space-y-1.5">
                {item.faqs.map((entry, index) => {
                  const open = faq === index;
                  return (
                    <div key={entry.question} className="overflow-hidden rounded-[9px] bg-[#faefeb]">
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setFaq(open ? -1 : index)}
                        className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-[12px] font-semibold leading-snug xl:text-[13px] ${open ? "text-[#800020]" : "text-[#171313]"}`}
                      >
                        <span>{entry.question}</span>
                        <ChevronDown className={`h-4 w-4 shrink-0 text-[#800020] transition-transform ${open ? "" : "-rotate-90"}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease }} className="overflow-hidden">
                            <p className="px-4 pb-3 text-[12px] leading-relaxed text-[#302727] xl:text-[13px]">{entry.answer}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RELATED EVENTS */}
          {related.length > 0 && (
            <div className="min-w-0">
              <h3 className={heading}>{events.related_title}</h3>
              <GoldRule />
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {related.map((entry) => (
                  <article key={entry.slug} className="group flex min-w-0 items-center gap-3 rounded-[13px] border border-[#f0d5d1] bg-[#fff9f6] p-2 shadow-[0_3px_7px_rgba(117,0,24,0.09)] transition hover:-translate-y-0.5 hover:shadow-md">
                    <Link href={entry.href} className="relative aspect-[1.2] w-[42%] shrink-0 overflow-hidden rounded-[10px]">
                      <Image src={entry.image} alt={entry.image_alt} fill sizes="(max-width: 639px) 40vw, 140px" className="object-cover transition duration-500 group-hover:scale-105" />
                    </Link>
                    <div className="min-w-0 flex-1 pr-1">
                      <h4 className="font-display text-[17px] font-bold leading-[1.08] text-[#800020] xl:text-[19px]">{entry.title}</h4>
                      <Link href={entry.href} className="mt-2 inline-flex items-center gap-1.5 border-t border-[#f1dfd6] pt-2 text-[11px] font-semibold text-[#800020] hover:underline xl:text-[12px]">
                        {events.view_details}<ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* STICKY RIGHT SIDEBAR */}
        <aside className="min-w-0 space-y-5 lg:sticky lg:top-28">
          <div className={sidebarCard}>
            <h3 className={`${burgundy} px-5 py-3 font-display text-[23px] font-bold leading-tight text-white`}>{events.details_title}</h3>
            <div className="p-3.5">
              <ul className="divide-y divide-[#efd8d2]">
                {details.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-center gap-3 py-2.5 first:pt-1">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[9px] bg-[#faefe7] text-[#800020]">
                      <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold leading-tight xl:text-sm">{label}</p>
                      <p className="mt-0.5 break-words text-[12px] leading-snug text-[#302727]">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-2.5 space-y-2">
                <Link href={events.book_href} className="flex items-center justify-center gap-3 rounded-[12px] bg-[#C5A059] px-3 py-2.5 text-center text-sm font-bold text-[#151515] transition hover:brightness-105">
                  {events.book_text}<ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
                <a href={events.brochure_href} download className="flex w-full items-center justify-center gap-2 rounded-[12px] border border-[#C5A059] bg-white px-3 py-2.5 text-center text-[12px] font-semibold text-[#800020] transition hover:bg-[#F8F5F0]">
                  <Download className="h-4 w-4 shrink-0" />{events.brochure_text}
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={onSubmit} className={sidebarCard}>
            <h3 className={`${burgundy} flex items-center gap-2.5 px-5 py-3 font-display text-[23px] font-bold leading-tight text-white`}>
              <SquarePen aria-hidden="true" className="h-5 w-5 shrink-0 text-[#C5A059]" />{events.enquiry_title}
            </h3>
            <div className="space-y-2 p-3.5">
              {fields.map(({ name, label, type, icon: Icon }) => (
                <label key={name} className="flex min-h-[38px] items-center gap-2.5 rounded-[10px] border border-[#e4d8d5] bg-white px-3 py-2 shadow-[0_2px_4px_rgba(117,0,24,0.05)] focus-within:border-[#800020]">
                  <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#800020]" strokeWidth={1.8} />
                  <span className="sr-only">{label}</span>
                  {type === "date" ? (
                    <span className="relative min-w-0 flex-1">
                      {!eventDate && !dateFocused && <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center text-[12px] text-[#6e6663]">{label}</span>}
                      <input
                        name={name}
                        type="date"
                        required
                        min={minDate || undefined}
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        onFocus={() => setDateFocused(true)}
                        onBlur={() => setDateFocused(false)}
                        className={`w-full min-w-0 bg-transparent text-[12px] outline-none ${!eventDate && !dateFocused ? "text-transparent" : "text-[#171313]"}`}
                      />
                    </span>
                  ) : (
                  <input
                    name={name}
                    type={type}
                    required
                    placeholder={label}
                    className="min-w-0 w-full bg-transparent text-[12px] text-[#171313] outline-none placeholder:text-[#6e6663]"
                  />
                  )}
                </label>
              ))}
              <label className="flex items-start gap-2.5 rounded-[10px] border border-[#e4d8d5] bg-white px-3 py-2.5 shadow-[0_2px_4px_rgba(117,0,24,0.05)] focus-within:border-[#800020]">
                <SquarePen aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#800020]" strokeWidth={1.8} />
                <span className="sr-only">Your Message</span>
                <textarea name="message" required rows={3} placeholder="Your Message" className="min-w-0 w-full resize-y bg-transparent text-[12px] outline-none placeholder:text-[#6e6663]" />
              </label>
              <button type="submit" className={`${burgundy} flex w-full items-center justify-center gap-3 rounded-[12px] px-3 py-2.5 text-sm font-semibold text-white transition hover:brightness-110`}>
                {events.enquiry_button}<ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </aside>


      </div>
    </section>
  );
}
