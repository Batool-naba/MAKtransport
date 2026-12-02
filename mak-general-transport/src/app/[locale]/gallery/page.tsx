import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button, Container, ImageFrame } from "@/components/ui";
import { PageBanner } from "@/components/pages/PageBanner";
import { EmptyState } from "@/components/pages/EmptyState";
import { PendingBadge } from "@/components/pages/PendingBadge";
import { buildMetadata } from "@/components/seo";
import { visibleGallery, hasPublishedGallery } from "@/data/projects";
import { isDev } from "@/data/gate";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "gallery.meta" });
  return buildMetadata({ locale, path: "/gallery", title: t("title"), description: t("description") });
}

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  // No approved content yet: the page does not exist in production (hidden from nav and sitemap too).
  if (!hasPublishedGallery() && !isDev) notFound();
  const t = await getTranslations("gallery");
  const s = await getTranslations("pagesShared");
  const lang = locale === "ar" ? "ar" : "en";
  const items = visibleGallery();

  return (
    <>
      <PageBanner
        crumbLabel={s("breadcrumb")} crumbs={[{ label: s("home"), href: "/" }, { label: t("eyebrow") }]}
        eyebrow={t("eyebrow")} title={t("h1")} lead={t("lead")}
      />
      {items.length === 0 ? (
        <EmptyState title={t("emptyTitle")} text={t("emptyText")}>
          <Button href="/contact" variant="glass-light">{s("contactUs")}</Button>
        </EmptyState>
      ) : (
        <section className="mode-light section-pad">
          <Container>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((g) => (
                <li key={g.id}>
                  <PendingBadge label={s("pending")} show={!g.published} className="mb-2" />
                  {g.kind === "video" ? (
                    <video controls muted playsInline preload="none" poster={g.poster} src={g.src} aria-label={g.alt[lang]} className="w-full rounded-2xl" />
                  ) : (
                    <ImageFrame src={g.src} alt={g.alt[lang]} width={800} height={600} ratio="4/3" rounded="2xl" caption={g.caption?.[lang]} loading="lazy" />
                  )}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
