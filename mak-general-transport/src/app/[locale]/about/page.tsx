import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container, GlassCard, Reveal, SectionHeading } from "@/components/ui";
import { PageBanner } from "@/components/pages/PageBanner";
import { CtaBand } from "@/components/pages/CtaBand";
import { PendingBadge } from "@/components/pages/PendingBadge";
import { JsonLd, breadcrumbSchema, buildMetadata, localizedUrl } from "@/components/seo";
import { company } from "@/data/company";
import { phoneWhatsAppHref } from "@/lib/whatsapp";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about.meta" });
  return buildMetadata({ locale, path: "/about", title: t("title"), description: t("description") });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const s = await getTranslations("pagesShared");
  const approach = t.raw("approach") as { title: string; text: string }[];

  return (
    <>
      <JsonLd data={[
        breadcrumbSchema([
          { name: s("home"), url: localizedUrl(locale) },
          { name: t("eyebrow"), url: localizedUrl(locale, "/about") },
        ]),
      ]} />
      <PageBanner
        crumbLabel={s("breadcrumb")} crumbs={[{ label: s("home"), href: "/" }, { label: t("eyebrow") }]}
        eyebrow={t("eyebrow")} title={t("h1")} lead={t("lead")}
      />

      <section className="mode-light section-pad">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <SectionHeading eyebrow={t("eyebrow")} title={t("whoTitle")} lead={t("whoText")} />
              <h3 className="mt-8 text-2xl font-bold text-ink">{t("whatTitle")}</h3>
              <p className="mt-3 leading-relaxed text-body">{t("whatText")}</p>
            </Reveal>
            <Reveal delay={100}>
              <GlassCard variant="light">
                <h2 className="text-2xl font-bold text-ink">{t("detailsTitle")}</h2>
                <dl className="mt-4 divide-y divide-line">
                  <Row label={t("detailName")} value={`${company.name} ${company.legalDesignation}`} ltr />
                  <Row label={t("detailLocation")} value={company.city} ltr />
                  {company.phones.map((p) => <Row key={p} label={t("detailPhone")} value={p} ltr href={phoneWhatsAppHref(p)} external />)}
                  {company.emails.map((e) => <Row key={e} label={t("detailEmail")} value={e} ltr href={`mailto:${e}`} />)}
                </dl>
              </GlassCard>
            </Reveal>
          </div>
        </Container>
      </section>

      <section aria-labelledby="founder-title" className="bg-white section-pad">
        <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <Reveal direction="scale" className="min-w-0">
            <figure className="mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-ink shadow-[0_20px_60px_rgba(16,24,32,.25)]">
                <Image src="/images/founders.jpg" alt={t("founder.imageAlt")} fill sizes="(min-width:1024px) 520px, 100vw" className="object-cover object-top" />
              </div>
              <figcaption className="mt-3 text-sm text-muted">{t("founder.caption")}</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={100} className="min-w-0">
            <SectionHeading id="founder-title" eyebrow={t("founder.eyebrow")} title={t("founder.title")} />
            <p className="mt-6 text-lg leading-relaxed text-body">{t("founder.text")}</p>
            <div className="mt-8 border-s-4 border-red-500 ps-5">
              <p className="font-display text-xl font-bold text-ink">{t("founder.name")}</p>
              <p className="mt-1 text-muted">{t("founder.role")}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white section-pad">
        <Container>
          <SectionHeading title={t("approachTitle")} />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {approach.map((a, i) => (
              <li key={a.title}>
                <Reveal delay={i * 80} className="h-full">
                  <GlassCard variant="light" className="h-full">
                    <span aria-hidden className="mb-4 grid size-10 place-items-center rounded-full bg-green-500 font-bold text-white">{i + 1}</span>
                    <h3 className="text-xl font-bold text-ink">{a.title}</h3>
                    <p className="mt-2 leading-relaxed text-body">{a.text}</p>
                  </GlassCard>
                </Reveal>
              </li>
            ))}
          </ul>
          {/* Mission, vision, history: dev-only placeholder until the client approves content. */}
          <PendingBadge label={`${s("pending")}: ${t("pendingTitle")}. ${t("pendingText")}`} className="mt-8 whitespace-normal rounded-xl" />
        </Container>
      </section>

      <CtaBand title={t("ctaTitle")} text={s("ctaText")} quoteLabel={s("requestQuote")} callLabel={s("callUs")} />
    </>
  );
}

function Row({ label, value, href, ltr, external }: { label: string; value: string; href?: string; ltr?: boolean; external?: boolean }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3">
      <dt className="text-muted">{label}</dt>
      <dd className="min-w-0 max-w-full font-semibold text-ink [overflow-wrap:anywhere]" dir={ltr ? "ltr" : undefined}>
        {href ? <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex min-h-11 max-w-full items-center underline-offset-4 hover:underline">{value}</a> : value}
      </dd>
    </div>
  );
}
