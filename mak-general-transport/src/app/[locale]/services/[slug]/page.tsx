import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, routing } from "@/i18n/routing";
import { Accordion, Button, Container, GlassCard, Reveal, SectionHeading } from "@/components/ui";
import { PageBanner } from "@/components/pages/PageBanner";
import { PendingBadge } from "@/components/pages/PendingBadge";
import { ServiceCard } from "@/components/pages/ServiceCard";
import { JsonLd, breadcrumbSchema, buildMetadata, faqSchema, localizedUrl, serviceSchema } from "@/components/seo";
import { getService, getService as find, visibleServices } from "@/data/services";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => visibleServices().map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const sv = getService(slug);
  if (!sv) return {};
  const t = await getTranslations({ locale, namespace: "services" });
  // Keyword-targeted metaTitle/metaDescription when written; otherwise a generic composition.
  const hasMeta = t.has(`items.${sv.id}.metaTitle`) && t.has(`items.${sv.id}.metaDescription`);
  return buildMetadata({
    locale, path: `/services/${slug}`,
    title: hasMeta ? t(`items.${sv.id}.metaTitle`) : `${t(`items.${sv.id}.title`)} | M.A.K`,
    description: hasMeta
      ? t(`items.${sv.id}.metaDescription`)
      : `${t(`items.${sv.id}.summary`)} ${t("detail.metaSuffix")}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const sv = find(slug);
  if (!sv) notFound();

  const t = await getTranslations("services");
  const s = await getTranslations("pagesShared");
  const title = t(`items.${sv.id}.title`);
  const cargo = t.raw("detail.cargo") as string[];
  const limits = t.raw("detail.limits") as string[];
  const process = t.raw("detail.process") as { title: string; text: string }[];
  const faq = t.raw("detail.faq") as { q: string; a: string }[];
  const related = sv.related.map((id) => find(id)).filter((x): x is NonNullable<typeof x> => !!x);
  const quote = `/quote?service=${sv.slug}`;

  return (
    <>
      <JsonLd data={[
        serviceSchema(locale, { name: title, description: t(`items.${sv.id}.summary`), slug: sv.slug }),
        ...(faq.length ? [faqSchema(faq)] : []),
        breadcrumbSchema([
          { name: s("home"), url: localizedUrl(locale) },
          { name: t("eyebrow"), url: localizedUrl(locale, "/services") },
          { name: title, url: localizedUrl(locale, `/services/${sv.slug}`) },
        ]),
      ]} />
      <PageBanner
        crumbLabel={s("breadcrumb")}
        crumbs={[{ label: s("home"), href: "/" }, { label: t("eyebrow"), href: "/services" }, { label: title }]}
        eyebrow={t("eyebrow")} title={t.has(`items.${sv.id}.h1`) ? t(`items.${sv.id}.h1`) : title} lead={t(`items.${sv.id}.summary`)}
      >
        <Button href={quote} variant="cta" size="lg">{s("requestQuoteFor")}</Button>
        <PendingBadge label={s("pending")} show={!sv.published} className="self-center" />
      </PageBanner>

      <section className="mode-light section-pad">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <SectionHeading title={t("detail.overviewTitle")} lead={t(`items.${sv.id}.overview`)} />
              <h3 className="mt-10 text-2xl font-bold text-ink">{t("detail.cargoTitle")}</h3>
              <p className="mt-2 text-body">{t("detail.cargoLead")}</p>
              <ul className="mt-4 space-y-2">
                {cargo.map((c) => (
                  <li key={c} className="flex gap-3 text-ink">
                    <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-green-500" />{c}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className="space-y-5">
              <GlassCard variant="light">
                <h3 className="text-xl font-bold text-ink">{t("detail.vehiclesTitle")}</h3>
                <p className="mt-2 text-sm text-muted">{t("detail.vehiclesLead")}</p>
                <Link href="/fleet" className="mt-2 inline-flex min-h-11 items-center font-semibold text-green-500 underline-offset-4 hover:underline">{t("detail.viewFleet")}</Link>
                <ul className="mt-4 space-y-2">
                  {sv.vehicles.map((v) => (
                    <li key={v} className="flex items-center gap-3 font-semibold text-ink">
                      <span aria-hidden className="block h-8 w-1 rounded-full bg-hiviz-500" />
                      {t(`detail.vehicleNames.${v}`)}
                    </li>
                  ))}
                </ul>
              </GlassCard>
              <GlassCard variant="light">
                <h3 className="text-xl font-bold text-ink">{t("detail.limitsTitle")}</h3>
                <ul className="mt-3 list-disc space-y-2 ps-5 leading-relaxed text-body">
                  {limits.map((l) => <li key={l}>{l}</li>)}
                </ul>
              </GlassCard>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-white section-pad">
        <Container>
          <SectionHeading title={t("detail.processTitle")} />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 80} className="h-full">
                  <GlassCard variant="light" className="h-full">
                    <span aria-hidden className="mb-4 grid size-10 place-items-center rounded-full bg-green-500 font-bold text-white">{i + 1}</span>
                    <h3 className="text-lg font-bold text-ink">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-body">{p.text}</p>
                  </GlassCard>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="mode-light section-pad">
        <Container narrow>
          <SectionHeading title={t("detail.faqTitle")} align="center" />
          <Accordion className="mt-8" items={faq.map((f) => ({ question: f.q, answer: f.a }))} />
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-white section-pad">
          <Container>
            <SectionHeading title={t("detail.relatedTitle")} />
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.id}>
                  <ServiceCard
                    href={`/services/${r.slug}`} icon={r.icon} title={t(`items.${r.id}.title`)}
                    summary={t(`items.${r.id}.summary`)} cta={t("learnMore")}
                    badges={<PendingBadge label={s("pending")} show={!r.published} />}
                  />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="mode-dark py-12 text-center">
        <Container narrow>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
          <Button href={quote} variant="cta" size="lg" className="mt-6">{s("requestQuoteFor")}</Button>
        </Container>
      </section>
    </>
  );
}
