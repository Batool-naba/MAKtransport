import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Phone, Mail, MapPin } from "lucide-react";
import { routing, Link } from "@/i18n/routing";
import { company } from "@/data/company";
import ContactForm from "@/components/forms/ContactForm";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "contact.meta" });
  return { title: t("title"), description: t("description") };
}

const cardCls = "glass-light flex min-h-11 items-center gap-4 p-5 transition-transform hover:-translate-y-0.5";

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });
  const phones = [...company.phones];

  return (
    <main id="main" className="mode-light min-h-screen py-16 sm:py-24">
      <div className="container-mak">
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--mak-green-500)]">{t("hero.eyebrow")}</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold sm:text-5xl">{t("hero.title")}</h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--mak-body)]">{t("hero.lead")}</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="grid content-start gap-4">
            {phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className={cardCls}>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--mak-tint)] text-[var(--mak-green-500)]"><Phone aria-hidden="true" /></span>
                <span>
                  <span className="block text-sm text-[var(--mak-muted)]">{t("cards.phone")} · {t("cards.phoneHint")}</span>
                  <span className="block text-lg font-bold" dir="ltr">{p}</span>
                </span>
              </a>
            ))}
            {company.emails.map((e) => (
              <a key={e} href={`mailto:${e}`} className={cardCls}>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--mak-tint)] text-[var(--mak-green-500)]"><Mail aria-hidden="true" /></span>
                <span className="min-w-0">
                  <span className="block text-sm text-[var(--mak-muted)]">{t("cards.email")} · {t("cards.emailHint")}</span>
                  <span className="block break-all text-lg font-bold" dir="ltr">{e}</span>
                </span>
              </a>
            ))}
            <div className="glass-light flex items-center gap-4 p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--mak-tint)] text-[var(--mak-green-500)]"><MapPin aria-hidden="true" /></span>
              <span>
                <span className="block text-sm text-[var(--mak-muted)]">{t("cards.location")}</span>
                <span className="block text-lg font-bold">{t("cards.locationText")}</span>
                <span className="block text-sm text-[var(--mak-muted)]">{t("cards.locationNote")}</span>
              </span>
            </div>
            <Link href="/quote" className="btn btn-green min-h-11 justify-self-start !px-8 !py-2.5">{t("quoteCta")}</Link>
          </div>
          <ContactForm phones={phones} />
        </div>
      </div>
    </main>
  );
}
