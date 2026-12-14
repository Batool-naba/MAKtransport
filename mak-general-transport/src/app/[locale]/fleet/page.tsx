import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container, SectionHeading } from "@/components/ui";
import { PageBanner } from "@/components/pages/PageBanner";
import { CtaBand } from "@/components/pages/CtaBand";
import { VehicleCards } from "@/components/pages/VehicleCards";
import { buildMetadata } from "@/components/seo";
import { getFleetItems } from "@/lib/fleet";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "fleet.meta" });
  return buildMetadata({ locale, path: "/fleet", title: t("title"), description: t("description") });
}

export default async function FleetPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("fleet");
  const s = await getTranslations("pagesShared");
  const hasConstruction = (await getFleetItems("construction")).length > 0;

  return (
    <>
      <PageBanner
        crumbLabel={s("breadcrumb")} crumbs={[{ label: s("home"), href: "/" }, { label: t("eyebrow") }]}
        eyebrow={t("eyebrow")} title={t("h1")} lead={t("lead")}
      />
      <section className="mode-light section-pad">
        <Container>
          <SectionHeading title={t("carsTitle")} lead={t("carsLead")} />
          <div className="mt-8"><VehicleCards group="cars" /></div>
          <div className="mt-16">
            <SectionHeading title={t("trucksTitle")} lead={t("trucksLead")} />
            <div className="mt-8"><VehicleCards group="trucks" /></div>
          </div>
          {hasConstruction && (
            <div className="mt-16">
              <SectionHeading title={t("constructionTitle")} lead={t("constructionLead")} />
              <div className="mt-8"><VehicleCards group="construction" /></div>
            </div>
          )}
          <p className="mt-8 text-sm text-muted">{t("disclaimer")}</p>
        </Container>
      </section>
      <CtaBand title={s("ctaTitle")} text={s("ctaText")} quoteLabel={s("requestQuote")} callLabel={s("callUs")} />
    </>
  );
}
