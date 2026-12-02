import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Hero, TrustStrip, About, Services, Fleet, Industries, Coverage, Safety, QuoteCTA } from "@/components/sections";
import { coveragePublished } from "@/components/sections/data";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "home.meta" });
  return {
    title: { absolute: `M.A.K General Transport | ${t("title")}` },
    description: t("description"),
    alternates: { canonical: `/${locale}`, languages: { en: "/en", ar: "/ar" } },
    openGraph: { title: `M.A.K General Transport | ${t("title")}`, description: t("description"), locale: locale === "ar" ? "ar_AE" : "en_AE" },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <>
      <Hero />
      <TrustStrip />
      <About />
      <Services />
      <Fleet />
      <Industries />
      {coveragePublished && <Coverage />}
      <Safety />
      <QuoteCTA />
    </>
  );
}
