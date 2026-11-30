import { useTranslations } from "next-intl";
import { Mail, MapPin, Phone, Truck } from "lucide-react";
import { Link } from "@/i18n/routing";
import { company } from "@/data/company";
import { PRIMARY_NAV, SECONDARY_NAV, SERVICE_LINKS } from "./nav-config";

const telHref = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;
const linkCls =
  "inline-flex min-h-11 items-center rounded text-[0.95rem] text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline";

export function Footer() {
  const t = useTranslations("footer");
  const n = useTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#0b2a1d] bg-[radial-gradient(120%_100%_at_0%_0%,#0f3a28_0%,#101820_70%)] text-white">
      <div className="mx-auto max-w-[1280px] px-5 pb-28 pt-16 sm:px-8 lg:pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Link href="/" className="inline-flex min-h-11 items-center gap-2.5">
              <span className="grid size-10 place-items-center rounded-xl bg-[#087c41]"><Truck aria-hidden className="size-5" /></span>
              <span dir="ltr" className="font-display text-lg font-bold">M.A.K <span className="text-white/80">General Transport</span></span>
            </Link>
            <p className="mt-4 font-display text-lg font-semibold text-[#27ba73]">{t("tagline")}</p>
            <p className="mt-2 max-w-sm text-[0.95rem] leading-relaxed text-white/75">{t("about")}</p>
          </div>

          <nav aria-label={t("navLabel")}>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-white rtl:tracking-normal">{t("quickLinks")}</h2>
            <ul className="mt-3">
              {[...PRIMARY_NAV, ...SECONDARY_NAV].filter((l) => l.key !== "services").map((l) => (
                <li key={l.key}><Link href={l.href} className={linkCls}>{n(l.key)}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-white rtl:tracking-normal">{t("servicesTitle")}</h2>
            <ul className="mt-3">
              <li><Link href="/services" className={linkCls}>{n("allServices")}</Link></li>
              {SERVICE_LINKS.map((s) => (
                <li key={s.key}><Link href={s.href} className={linkCls}>{n(s.key)}</Link></li>
              ))}
              <li><Link href="/quote" className={linkCls}>{n("quote")}</Link></li>
            </ul>
          </div>

          <address className="not-italic">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-white rtl:tracking-normal">{t("contactTitle")}</h2>
            <ul className="mt-3 space-y-1">
              {company.phones.map((p) => (
                <li key={p}>
                  <a href={telHref(p)} className={linkCls} aria-label={`${t("call")} ${p}`}>
                    <Phone aria-hidden className="me-2 size-4 text-[#27ba73]" />
                    <span dir="ltr">{p}</span>
                  </a>
                </li>
              ))}
              {company.emails.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`} className={`${linkCls} break-all`}>
                    <Mail aria-hidden className="me-2 size-4 shrink-0 text-[#27ba73]" />
                    <span dir="ltr">{e}</span>
                  </a>
                </li>
              ))}
              <li className="flex min-h-11 items-center text-[0.95rem] text-white/80">
                <MapPin aria-hidden className="me-2 size-4 shrink-0 text-[#27ba73]" />
                <span>{company.address}</span>
              </li>
            </ul>
          </address>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} <span dir="ltr">M.A.K General Transport</span>. {t("rights")}
          </p>
          <ul className="flex flex-wrap gap-x-5">
            <li><Link href="/privacy" className={linkCls}>{t("privacy")}</Link></li>
            <li><Link href="/terms" className={linkCls}>{t("terms")}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
