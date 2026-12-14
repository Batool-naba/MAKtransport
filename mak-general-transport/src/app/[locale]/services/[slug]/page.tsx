import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, routing } from "@/i18n/routing";
import { Accordion, Button, Container, GlassCard, Reveal, SectionHeading } from "@/components/ui";
import { PageBanner } from "@/components/pages/PageBanner";
import { PendingBadge } from "@/components/pages/PendingBadge";
import { ServiceCard } from "@/components/pages/ServiceCard";
import { VehicleCards } from "@/components/pages/VehicleCards";
import { VehiclePhoto } from "@/components/pages/VehiclePhoto";
import { JsonLd, breadcrumbSchema, buildMetadata, faqSchema, localizedUrl, serviceSchema } from "@/components/seo";
import { getService, visibleServices } from "@/data/services";
import Image from "next/image";
import { getFleetItems, getServicePhoto, getSitePhotos } from "@/lib/fleet";

type Props = { params: Promise<{ locale: string; slug: string }> };
type Titled = { title: string; text: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => visibleServices().map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const sv = getService(slug);
  if (!sv) return {};
  const t = await getTranslations({ locale, namespace: "services" });
  const hasMeta = t.has(`items.${sv.id}.metaTitle`) && t.has(`items.${sv.id}.metaDescription`);
  return buildMetadata({
    locale, path: `/services/${slug}`,
    title: hasMeta ? t(`items.${sv.id}.metaTitle`) : `${t(`items.${sv.id}.title`)} | M.A.K`,
    description: hasMeta ? t(`items.${sv.id}.metaDescription`) : `${t(`items.${sv.id}.summary`)} ${t("detail.metaSuffix")}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const sv = getService(slug);
  if (!sv) notFound();

  const t = await getTranslations("services");
  const s = await getTranslations("pagesShared");
  const k = `items.${sv.id}`;
  const list = <T,>(key: string): T[] => (t.has(`${k}.${key}`) ? (t.raw(`${k}.${key}`) as T[]) : []);
  const title = t(`${k}.title`);
  const offers = list<Titled>("offers");
  const ideal = list<string>("idealFor");
  const needs = list<string>("needs");
  const process = list<Titled>("process");
  const faq = [...list<{ q: string; a: string }>("faq"), ...(t.raw("detail.faqCommon") as { q: string; a: string }[])];
  const limits = t.raw("detail.limits") as string[];
  const related = sv.related.map((id) => getService(id)).filter((x): x is NonNullable<typeof x> => !!x);
  const quote = `/quote?service=${sv.quote}`;
  const hero = (await getServicePhoto(sv)) ?? null;
  const gallery = sv.photoGroup ? await getFleetItems(sv.photoGroup) : [];
  const sites = sv.photoGroup === "construction" ? await getSitePhotos() : [];
  const relatedPhotos = new Map(await Promise.all(related.map(async (x) => [x.id, await getServicePhoto(x)] as const)));

  return (
    <>
      <JsonLd data={[
        serviceSchema(locale, { name: title, description: t(`${k}.summary`), slug: sv.slug }),
        faqSchema(faq),
        breadcrumbSchema([
          { name: s("home"), url: localizedUrl(locale) },
          { name: t("eyebrow"), url: localizedUrl(locale, "/services") },
          { name: title, url: localizedUrl(locale, `/services/${sv.slug}`) },
        ]),
      ]} />
      <PageBanner
        crumbLabel={s("breadcrumb")}
        crumbs={[{ label: s("home"), href: "/" }, { label: t("eyebrow"), href: "/services" }, { label: title }]}
        eyebrow={t("eyebrow")} title={t.has(`${k}.h1`) ? t(`${k}.h1`) : title} lead={t(`${k}.summary`)}
      >
        <Button href={quote} variant="cta" size="lg">{s("requestQuoteFor")}</Button>
        <PendingBadge label={s("pending")} show={!sv.published} className="self-center" />
      </PageBanner>

      <section className="mode-light section-pad">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <SectionHeading title={t("detail.overviewTitle")} lead={t(`${k}.overview`)} />
              {t.has(`${k}.overview2`) && <p className="mt-4 text-lg leading-relaxed text-body">{t(`${k}.overview2`)}</p>}
              {ideal.length > 0 && (
                <>
                  <h3 className="mt-8 text-xl font-bold text-ink">{t("detail.idealTitle")}</h3>
                  <ul className="mt-3 space-y-2">
                    {ideal.map((c) => (
                      <li key={c} className="flex gap-3 text-ink"><span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-green-500" />{c}</li>
                    ))}
                  </ul>
                </>
              )}
            </Reveal>
            {hero && (
              <Reveal delay={100} direction="scale">
                <div className="overflow-hidden rounded-3xl border border-line shadow-raised">
                  <VehiclePhoto v={hero} alt={title} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/3]" />
                </div>
              </Reveal>
            )}
          </div>
        </Container>
      </section>

      {offers.length > 0 && (
        <section className="bg-white section-pad">
          <Container>
            <SectionHeading title={t("detail.offersTitle")} />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {offers.map((o, i) => (
                <li key={o.title} className="min-w-0">
                  <Reveal delay={i * 60} className="h-full">
                    <GlassCard variant="light" className="h-full border-s-4 border-s-green-500">
                      <h3 className="text-lg font-bold text-ink">{o.title}</h3>
                      <p className="mt-2 leading-relaxed text-body">{o.text}</p>
                    </GlassCard>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="bg-white section-pad">
          <Container>
            <SectionHeading title={t("detail.photosTitle")} />
            <ul className="mt-8 grid gap-5 sm:grid-cols-3">
              {gallery.map((p, i) => (
                <li key={p.src} className="min-w-0 overflow-hidden rounded-3xl border border-line shadow-raised">
                  <VehiclePhoto v={p} alt={`${t("detail.photosAlt")} ${i + 1}`} sizes="(min-width:640px) 33vw, 100vw" className="aspect-[3/2]" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {sites.length > 0 && (
        <section className="mode-light section-pad">
          <Container>
            <SectionHeading title={t("detail.sitesTitle")} lead={t("detail.sitesLead")} />
            <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {sites.map((p, i) => (
                <li key={p.src} className="relative aspect-[3/4] min-w-0 overflow-hidden rounded-3xl border border-line shadow-raised">
                  <Image src={p.src} alt={`${t("detail.sitesAlt")} ${i + 1}`} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {sv.vehicles.length > 0 && (
        <section className="mode-light section-pad">
          <Container>
            <SectionHeading title={t("detail.vehiclesTitle")} lead={t("detail.vehiclesLead")} />
            <div className="mt-8"><VehicleCards ids={sv.vehicles} /></div>
            <Link href="/fleet" className="mt-6 inline-flex min-h-11 items-center font-semibold text-green-500 underline-offset-4 hover:underline">{t("detail.viewFleet")}</Link>
          </Container>
        </section>
      )}

      <section className="bg-white section-pad">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            {needs.length > 0 && (
              <GlassCard variant="light">
                <h3 className="text-xl font-bold text-ink">{t("detail.needsTitle")}</h3>
                <p className="mt-2 text-sm text-muted">{t("detail.needsLead")}</p>
                <ul className="mt-4 space-y-2">
                  {needs.map((c) => (
                    <li key={c} className="flex gap-3 text-ink"><span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-hiviz-500" />{c}</li>
                  ))}
                </ul>
              </GlassCard>
            )}
            <GlassCard variant="light">
              <h3 className="text-xl font-bold text-ink">{t("detail.limitsTitle")}</h3>
              <ul className="mt-3 list-disc space-y-2 ps-5 leading-relaxed text-body">
                {limits.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </GlassCard>
          </div>
        </Container>
      </section>

      {process.length > 0 && (
        <section className="mode-light section-pad">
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
      )}

      <section className="bg-white section-pad">
        <Container narrow>
          <SectionHeading title={t("detail.faqTitle")} align="center" />
          <Accordion className="mt-8" items={faq.map((f) => ({ question: f.q, answer: f.a }))} />
        </Container>
      </section>

      {related.length > 0 && (
        <section className="mode-light section-pad">
          <Container>
            <SectionHeading title={t("detail.relatedTitle")} />
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.id}>
                  <ServiceCard
                    href={`/services/${r.slug}`} icon={r.icon} photo={relatedPhotos.get(r.id)}
                    title={t(`items.${r.id}.title`)} summary={t(`items.${r.id}.summary`)} cta={t("learnMore")}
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
