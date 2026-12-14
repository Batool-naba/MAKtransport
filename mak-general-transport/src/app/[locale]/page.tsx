import { buildMetadata } from "@/components/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Hero, TrustStrip, About, Services, Fleet, Industries, Coverage, Safety, QuoteCTA, PickDrop, Clients } from "@/components/sections";
import { coveragePublished } from "@/components/sections/data";
import { SlidePanel } from "@/components/motion";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "home.meta" });
  const title = t("title");
  return { ...buildMetadata({ locale, title, description: t("description") }), title: { absolute: title } };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <>
      {/* Slide-over stack: each panel pins and the next one slides up over it (see SlidePanel). */}
      <div>
        <SlidePanel index={0} className="bg-ink">
          <Hero />
          <TrustStrip />
        </SlidePanel>
        <SlidePanel index={1}><About /></SlidePanel>
        <SlidePanel index={2}><Services /></SlidePanel>
        <SlidePanel index={3}><PickDrop /></SlidePanel>
        <SlidePanel index={4}><Fleet /></SlidePanel>
        <SlidePanel index={5}><Clients /></SlidePanel>
        <SlidePanel index={6}><Industries /></SlidePanel>
        {coveragePublished && <SlidePanel index={7}><Coverage /></SlidePanel>}
        <SlidePanel index={8}><Safety /></SlidePanel>
        <SlidePanel index={9}><QuoteCTA /></SlidePanel>
      </div>
    </>
  );
}
