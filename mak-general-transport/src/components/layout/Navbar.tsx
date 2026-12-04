"use client";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { lockScroll } from "@/lib/scrollLock";
import { cn } from "@/lib/utils";
import { PRIMARY_NAV, SECONDARY_NAV, SERVICE_LINKS, isActivePath } from "./nav-config";

function Brand({ light }: { light: boolean }) {
  const t = useTranslations("nav");
  return (
    <Link href="/" aria-label={t("homeAria")} className="group inline-flex min-h-11 items-center gap-2.5 rounded-xl">
      <span aria-hidden className="h-9 w-1.5 rounded-full bg-red-500" />
      <span dir="ltr" className={cn("font-display text-lg font-bold leading-none tracking-tight transition-colors", light ? "text-ink" : "text-white")}>
        M.A.K <span className={cn("block text-[0.62rem] font-semibold uppercase tracking-[0.2em]", light ? "text-green-500" : "text-green-400")}>General Transport</span>
      </span>
    </Link>
  );
}

function LanguageSwitcher({ light, className }: { light: boolean; className?: string }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const next = locale === "ar" ? "en" : "ar";
  return (
    <Link
      href={pathname}
      locale={next}
      lang={next}
      hrefLang={next}
      aria-label={locale === "ar" ? t("switchTo") : "التبديل إلى العربية (Switch to Arabic)"}
      className={cn(
        "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border px-3 text-sm font-bold transition-colors",
        light ? "border-line text-ink hover:bg-tint" : "border-white/30 text-white hover:bg-white/15",
        className,
      )}
    >
      {next === "ar" ? "العربية" : "EN"}
    </Link>
  );
}

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [darkHero, setDarkHero] = useState(pathname === "/");
  const [drawer, setDrawer] = useState(false);
  const [svc, setSvc] = useState(false);
  const svcRef = useRef<HTMLDivElement>(null);
  const svcBtn = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // Transparent state only when the page declares a dark hero: <section data-hero="dark">
  useEffect(() => {
    const raf = requestAnimationFrame(() => setDarkHero(!!document.querySelector('[data-hero="dark"]')));
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // close overlays on navigation
  useEffect(() => {
    const id = requestAnimationFrame(() => { setDrawer(false); setSvc(false); });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => (drawer ? lockScroll() : undefined), [drawer]);
  useFocusTrap(drawerRef, drawer, () => setDrawer(false));

  // close drawer when resizing to desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => mq.matches && setDrawer(false);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // services dropdown: outside click / Escape
  useEffect(() => {
    if (!svc) return;
    const down = (e: MouseEvent) => { if (!svcRef.current?.contains(e.target as Node)) setSvc(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setSvc(false); svcBtn.current?.focus(); } };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [svc]);

  const light = scrolled || !darkHero || drawer;
  const linkCls = (active: boolean) =>
    cn("relative inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.95rem] font-semibold transition-colors",
      light
        ? active ? "text-green-500" : "text-ink hover:text-green-500"
        : active ? "text-white" : "text-white/85 hover:text-white");

  const underline = (active: boolean) => (
    <span aria-hidden className={cn("absolute inset-x-3.5 bottom-1.5 h-0.5 origin-center rounded-full transition-transform duration-300",
      light ? "bg-hiviz-500" : "bg-hiviz-400", active ? "scale-x-100" : "scale-x-0")} />
  );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[var(--z-nav)] transition-[background-color,box-shadow,backdrop-filter] duration-300",
          light
            ? "border-b border-line/80 bg-white/85 shadow-[0_6px_28px_rgba(16,24,32,.07)] backdrop-blur-[16px] backdrop-saturate-150"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[76px]">
          <Brand light={light} />

          <nav aria-label={t("primaryLabel")} className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {PRIMARY_NAV.map(({ key, href }) => {
                const active = isActivePath(pathname, href);
                if (key !== "services") {
                  return (
                    <li key={key}>
                      <Link href={href} aria-current={active ? "page" : undefined} className={linkCls(active)}>
                        {t(key)}{underline(active)}
                      </Link>
                    </li>
                  );
                }
                return (
                  <li key={key} ref={svcRef as unknown as React.RefObject<HTMLLIElement>} className="relative flex items-center"
                    onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setSvc(true)}
                    onMouseLeave={() => setSvc(false)}>
                    <Link href={href} aria-current={active ? "page" : undefined} className={cn(linkCls(active), "pe-1")}>
                      {t(key)}{underline(active)}
                    </Link>
                    <button
                      ref={svcBtn} type="button" aria-expanded={svc} aria-controls="services-menu" aria-label={t("servicesMenu")}
                      onClick={() => setSvc((v) => !v)}
                      className={cn("grid size-9 place-items-center rounded-full", light ? "text-ink" : "text-white")}
                    >
                      <ChevronDown aria-hidden className={cn("size-4 transition-transform", svc && "rotate-180")} />
                    </button>
                    <div
                      id="services-menu"
                      hidden={!svc}
                      className="absolute start-0 top-full z-10 w-72 pt-2"
                    >
                      <ul className="flex flex-col gap-1.5">
                        {[{ key: "allServices" as const, href: "/services" }, ...SERVICE_LINKS].map((s) => (
                          <li key={s.key}>
                            <Link href={s.href} className="flex min-h-11 items-center rounded-xl bg-white px-4 text-sm font-semibold text-ink shadow-[0_4px_16px_rgba(16,24,32,.18)] transition-colors hover:bg-hiviz-500 hover:text-ink focus-visible:bg-hiviz-500">
                              {t(s.key)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher light={light} className="max-sm:!hidden" />
            <Button href="/quote" variant="cta" size="sm" className="max-sm:!hidden">{t("quote")}</Button>
            <button
              ref={menuBtn} type="button" onClick={() => setDrawer(true)} aria-label={t("openMenu")}
              aria-expanded={drawer} aria-controls="mobile-drawer"
              className={cn("grid size-11 place-items-center rounded-full border lg:hidden",
                light ? "border-line text-ink" : "border-white/30 text-white")}
            >
              <Menu aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={cn("fixed inset-0 z-[var(--z-drawer)] lg:hidden", !drawer && "pointer-events-none")} inert={!drawer}>
        <div
          aria-hidden onClick={() => setDrawer(false)}
          className={cn("absolute inset-0 bg-ink/60 transition-opacity duration-300 motion-reduce:transition-none", drawer ? "opacity-100" : "opacity-0")}
        />
        <div
          ref={drawerRef} id="mobile-drawer" role="dialog" aria-modal="true" aria-label={t("mobileLabel")} tabIndex={-1}
          className={cn(
            "absolute inset-y-0 end-0 flex w-[min(88vw,380px)] flex-col overflow-y-auto bg-ink text-white shadow-2xl outline-none transition-transform duration-300 ease-out motion-reduce:transition-none",
            drawer ? "translate-x-0" : "translate-x-full rtl:-translate-x-full",
          )}
        >
          <div className="flex h-16 items-center justify-between px-5">
            <Brand light={false} />
            <button type="button" onClick={() => setDrawer(false)} aria-label={t("closeMenu")}
              className="grid size-11 place-items-center rounded-full border border-white/25">
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <nav aria-label={t("mobileLabel")} className="flex-1 px-5 py-4">
            <ul className="space-y-1">
              {[...PRIMARY_NAV, ...SECONDARY_NAV].map(({ key, href }) => {
                const active = isActivePath(pathname, href);
                return (
                  <li key={key}>
                    <Link
                      href={href} aria-current={active ? "page" : undefined}
                      className={cn("flex min-h-12 items-center rounded-xl px-3 text-lg font-semibold",
                        active ? "bg-white/10 text-green-400" : "text-white/90 hover:bg-white/5")}
                    >
                      {t(key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="space-y-3 border-t border-white/10 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <Button href="/quote" variant="cta" fullWidth>{t("quote")}</Button>
            <LanguageSwitcher light={false} className="w-full" />
          </div>
        </div>
      </div>
    </>
  );
}
