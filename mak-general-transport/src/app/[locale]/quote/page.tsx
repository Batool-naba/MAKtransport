import type { Metadata } from "next";
import { buildMetadata } from "@/components/seo";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { company } from "@/data/company";
import { whatsappNumber } from "@/lib/whatsapp";
import QuoteForm from "@/components/forms/QuoteForm";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ service?: string | string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "quote.meta" });
  return buildMetadata({ locale, path: "/quote", title: t("title"), description: t("description") });
}

export default async function QuotePage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const sp = await searchParams;
  const service = Array.isArray(sp.service) ? sp.service[0] : sp.service;
  const t = await getTranslations({ locale, namespace: "quote.hero" });

  return (
    <main id="main" className="mode-light min-h-screen py-16 sm:py-24">
      <div className="container-mak max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--mak-green-500)]">{t("eyebrow")}</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold sm:text-5xl">{t("title")}</h1>
        <p className="mb-8 mt-4 text-lg text-[var(--mak-body)]">{t("lead")}</p>
        <QuoteForm initialService={service} phones={[...company.phones]} whatsapp={whatsappNumber()} />
      </div>
    </main>
  );
}
