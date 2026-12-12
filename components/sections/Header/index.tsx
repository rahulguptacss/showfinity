"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import Image from "next/image";
import type { HeaderData, NavLink } from "../../types";

function branchActive(link: NavLink, pathname: string): boolean {
  if (link.href && pathname === link.href) return true;
  return link.children?.some((child) => branchActive(child, pathname)) ?? false;
}

function MobileBranch({
  links,
  pathname,
  depth,
  onNavigate,
}: {
  links: NavLink[];
  pathname: string;
  depth: number;
  onNavigate: () => void;
}) {
  const [openName, setOpenName] = useState<string | null>(null);

  return (
    <motion.ul
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: depth === 0 ? 0.08 : 0 } } }}
      className="flex flex-col"
      role="list"
    >
      {links.map((link) => {
        const hasChildren = Boolean(link.children?.length);
        const expanded = openName === link.name;
        const active = branchActive(link, pathname);
        const panelId = `mobile-nav-${depth}-${link.name.replace(/\s+/g, "-").toLowerCase()}`;
        const rowClass = `flex min-h-11 flex-1 items-center rounded-xl px-3 text-[15px] font-medium ${
          active ? "bg-[#800020]/10 text-[#800020]" : "text-[#151515]"
        }`;

        return (
          <motion.li
            key={`${depth}-${link.name}`}
            variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.28 } } }}
            className="relative"
          >
            <div className="flex items-center gap-1">
              {link.href ? (
                <Link href={link.href} onClick={onNavigate} className={rowClass} aria-current={pathname === link.href ? "page" : undefined}>
                  {link.name}
                </Link>
              ) : (
                <button
                  type="button"
                  className={`${rowClass} text-left`}
                  aria-expanded={hasChildren ? expanded : undefined}
                  aria-controls={hasChildren ? panelId : undefined}
                  onClick={() => hasChildren && setOpenName(expanded ? null : link.name)}
                >
                  {link.name}
                </button>
              )}
              {hasChildren ? (
                <button
                  type="button"
                  aria-label={`${expanded ? "Collapse" : "Expand"} ${link.name}`}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpenName(expanded ? null : link.name)}
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${active ? "text-[#800020]" : "text-[#151515]/70"}`}
                >
                  <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.28 }} className="grid place-items-center">
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>
              ) : null}
            </div>
            <AnimatePresence initial={false}>
              {hasChildren && expanded ? (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="relative mt-1 mb-1 ml-5 border-l border-[#C5A059]/70 pl-3">
                    <MobileBranch links={link.children!} pathname={pathname} depth={depth + 1} onNavigate={onNavigate} />
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}

export default function Header({ data }: { data: HeaderData }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const glass = onHome && !scrolled && !open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex h-[64px] max-w-6xl items-center gap-2 rounded-full border px-2.5 shadow-[0_8px_24px_rgba(21,21,21,0.12)] backdrop-blur-md transition-colors sm:px-3 ${
          glass ? "border-[#C5A059]/70 bg-[#1a1a1a]/55" : "border-[#C5A059]/45 bg-[#F8F5F0]/95"
        }`}
      >
        <Link href="/" aria-label={data.logo_text} onClick={() => setOpen(false)} className="shrink-0">
          <Image src={glass ? data.logo_image_top : data.logo_image} alt={data.logo_text} width={320} height={96} className="h-[57px] w-auto max-w-[203px] object-contain" />
        </Link>
        <span className={`mx-2 hidden h-8 w-px lg:block ${glass ? "bg-[#C5A059]/70" : "bg-[#800020]/25"}`} aria-hidden />

        <nav className="mx-auto hidden items-center gap-1 lg:flex" aria-label="Primary">
          {data.links.map((link) => {
            const on = branchActive(link, pathname);
            const itemClass = `relative inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13px] font-medium tracking-wide ${
              on ? "text-[#151515]" : glass ? "text-white/90 hover:text-[#C5A059]" : "text-[#151515]/80 hover:text-[#800020]"
            }`;
            const label = (
              <>
                {on && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-[#C5A059]" />}
                <span className="relative">{link.name}</span>
                {link.children ? <ChevronDown className="relative h-3.5 w-3.5" /> : null}
              </>
            );
            return (
              <div key={link.name} className="group/nav relative">
                {link.href ? (
                  <Link href={link.href} className={itemClass}>
                    {label}
                  </Link>
                ) : (
                  <span className={itemClass}>{label}</span>
                )}
                {link.children ? (
                  <div className="invisible absolute top-full left-0 z-20 min-w-52 pt-3 opacity-0 transition group-hover/nav:visible group-hover/nav:opacity-100">
                    <div className="flex flex-col gap-1.5 rounded-2xl border border-[#C5A059]/50 bg-[#F8F5F0] p-2 shadow-lg">
                      {link.children.map((child) => {
                        const childActive = branchActive(child, pathname);
                        const childClass = `flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-medium ${childActive ? "bg-[#800020] text-white" : "text-[#151515] hover:bg-[#800020]/10 hover:text-[#800020]"}`;
                        return (
                          <div key={child.name} className="group/sub relative">
                            {child.href ? (
                              <Link href={child.href} className={childClass}>
                                {child.name}
                              </Link>
                            ) : (
                              <span className={childClass}>
                                {child.name}
                                {child.children ? <ChevronRight className="h-3.5 w-3.5" /> : null}
                              </span>
                            )}
                            {child.children ? (
                              <div className="invisible absolute top-0 left-full z-30 min-w-56 pl-2 opacity-0 transition group-hover/sub:visible group-hover/sub:opacity-100">
                                <div className="flex flex-col gap-1.5 rounded-2xl border border-[#C5A059]/50 bg-[#F8F5F0] p-2 shadow-lg">
                                  {child.children.map((nested) => (
                                    <Link
                                      key={nested.href}
                                      href={nested.href ?? "#"}
                                      className={`block rounded-xl px-3 py-2 text-sm font-medium ${pathname === nested.href ? "bg-[#800020] text-white" : "text-[#151515] hover:bg-[#800020]/10 hover:text-[#800020]"}`}
                                    >
                                      {nested.name}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <Link
          href={data.button_href}
          className="group ml-auto hidden items-center rounded-full border border-[#C5A059]/80 bg-[#800020] py-1 pr-1 pl-4 text-sm font-semibold text-[#F8F5F0] lg:inline-flex"
        >
          {data.button_text}
          <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-1.5 lg:hidden">
          <Link
            href={data.button_href}
            onClick={() => setOpen(false)}
            className="inline-flex items-center rounded-full border border-[#C5A059]/80 bg-[#800020] py-1 pr-1 pl-2.5 text-[11px] font-semibold whitespace-nowrap text-[#F8F5F0] sm:pl-3 sm:text-xs"
          >
            {data.button_text}
            <span className="ml-1.5 grid h-7 w-7 place-items-center rounded-full bg-[#C5A059] text-[#151515]">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${glass ? "bg-white/10 text-white" : "bg-[#800020] text-white"}`}
            aria-label={open ? data.menu_close : data.menu_open}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label={data.menu_close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-[#151515]/45 lg:hidden"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Primary"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[70] flex w-[min(100%,22.5rem)] flex-col border-l border-[#C5A059]/50 bg-[#F8F5F0] shadow-[-16px_0_40px_rgba(21,21,21,0.16)] lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#C5A059]/40 px-4 py-3">
                <Link href="/" aria-label={data.logo_text} onClick={() => setOpen(false)}>
                  <Image src={data.logo_image} alt={data.logo_text} width={320} height={96} className="h-14 w-auto max-w-[180px] object-contain" />
                </Link>
                <button
                  type="button"
                  aria-label={data.menu_close}
                  onClick={() => setOpen(false)}
                  className="grid h-11 w-11 place-items-center rounded-full bg-[#800020] text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto overscroll-contain px-3 py-3" aria-label="Mobile">
                <MobileBranch links={data.links} pathname={pathname} depth={0} onNavigate={() => setOpen(false)} />
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
