export function scrollToId(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  const next = `${window.location.pathname}${href}`;
  if (`${window.location.pathname}${window.location.hash}` !== next) {
    window.history.pushState(null, "", next);
  }
  if (!el) return;
  const header = document.querySelector("header");
  const offset = header instanceof HTMLElement ? header.offsetHeight : 72;
  window.scrollTo({
    top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset),
    behavior: "smooth",
  });
}
