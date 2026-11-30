import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageBanner } from "@/components/pages/PageBanner";
import { LegalPage, type LegalSection } from "@/components/pages/LegalPage";
import { buildMetadata } from "@/components/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacy.meta" });
  return buildMetadata({ locale, path: "/privacy", title: t("title"), description: t("description") });
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");
  const s = await getTranslations("pagesShared");
  return (
    <>
      <PageBanner
        crumbLabel={s("breadcrumb")} crumbs={[{ label: s("home"), href: "/" }, { label: t("h1") }]}
        eyebrow={t("eyebrow")} title={t("h1")} lead={t("lead")}
      />
      <LegalPage draftTitle={s("draftTitle")} draftText={s("draftText")} tocLabel={t("toc")} sections={t.raw("sections") as LegalSection[]} />
    </>
  );
}
