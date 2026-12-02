import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button, Container, GlassCard, ImageFrame } from "@/components/ui";
import { PageBanner } from "@/components/pages/PageBanner";
import { EmptyState } from "@/components/pages/EmptyState";
import { PendingBadge } from "@/components/pages/PendingBadge";
import { buildMetadata } from "@/components/seo";
import { visibleProjects, hasPublishedProjects } from "@/data/projects";
import { isDev } from "@/data/gate";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects.meta" });
  return buildMetadata({ locale, path: "/projects", title: t("title"), description: t("description") });
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  // No approved content yet: the page does not exist in production (hidden from nav and sitemap too).
  if (!hasPublishedProjects() && !isDev) notFound();
  const t = await getTranslations("projects");
  const s = await getTranslations("pagesShared");
  const lang = locale === "ar" ? "ar" : "en";
  const items = visibleProjects();

  return (
    <>
      <PageBanner
        crumbLabel={s("breadcrumb")} crumbs={[{ label: s("home"), href: "/" }, { label: t("eyebrow") }]}
        eyebrow={t("eyebrow")} title={t("h1")} lead={t("lead")}
      />
      {items.length === 0 ? (
        <EmptyState title={t("emptyTitle")} text={t("emptyText")}>
          <Button href="/quote" variant="cta">{s("requestQuote")}</Button>
          <Button href="/contact" variant="glass-light">{s("contactUs")}</Button>
        </EmptyState>
      ) : (
        <section className="mode-light section-pad">
          <Container>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <li key={p.id}>
                  <GlassCard variant="light" className="h-full">
                    <PendingBadge label={s("pending")} show={!p.published} className="mb-3" />
                    {p.images[0] && <ImageFrame src={p.images[0].src} alt={p.images[0].alt[lang]} width={800} height={600} ratio="4/3" rounded="2xl" className="mb-4" />}
                    <h2 className="text-xl font-bold text-[#101820]">{p.title[lang]}</h2>
                    <p className="mt-2 text-[#34443c]">{p.summary[lang]}</p>
                    <p className="mt-3 text-sm"><strong>{t("scope")}:</strong> {p.scope[lang]}</p>
                    {p.result && <p className="mt-1 text-sm"><strong>{t("result")}:</strong> {p.result[lang]}</p>}
                  </GlassCard>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
