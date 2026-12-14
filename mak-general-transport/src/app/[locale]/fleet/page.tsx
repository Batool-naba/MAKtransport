import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui";
import { PageBanner } from "@/components/pages/PageBanner";
import { CtaBand } from "@/components/pages/CtaBand";
import { FleetExplorer, type FleetTab } from "@/components/pages/FleetExplorer";
import { buildMetadata } from "@/components/seo";
import { visibleFleet } from "@/data/fleet";
import { visibleServices } from "@/data/services";
import { PickDrop } from "@/components/sections/PickDrop";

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
  const services = visibleServices();

  const tabs: FleetTab[] = visibleFleet().map((f) => ({
    id: f.id, variant: f.variant,
    title: t(`items.${f.id}.title`), summary: t(`items.${f.id}.summary`),
    specs: f.specs.map((sp) => ({ label: t(`specLabels.${sp.labelKey}`), value: sp.value })),
    pending: !f.published,
    serviceSlug: services.find((sv) => sv.vehicles.includes(f.id))?.slug,
  }));

  return (
    <>
      <PageBanner
        crumbLabel={s("breadcrumb")} crumbs={[{ label: s("home"), href: "/" }, { label: t("eyebrow") }]}
        eyebrow={t("eyebrow")} title={t("h1")} lead={t("lead")}
      />
      <section className="mode-light section-pad">
        <Container>
          <FleetExplorer
            tabs={tabs} tabsLabel={t("tabsLabel")} specsTitle={t("specsTitle")} noSpecs={t("noSpecs")}
            illustrative={t("illustrative")} quoteLabel={s("requestQuote")} pendingLabel={s("pending")}
          />
          <p className="mt-8 text-sm text-muted">{t("disclaimer")}</p>
        </Container>
      </section>
      <PickDrop />
      <CtaBand title={s("ctaTitle")} text={s("ctaText")} quoteLabel={s("requestQuote")} callLabel={s("callUs")} />
    </>
  );
}
