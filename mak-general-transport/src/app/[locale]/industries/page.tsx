import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Container, GlassCard, Reveal } from "@/components/ui";
import { PageBanner } from "@/components/pages/PageBanner";
import { CtaBand } from "@/components/pages/CtaBand";
import { PendingBadge, ProposedBadge } from "@/components/pages/PendingBadge";
import { buildMetadata } from "@/components/seo";
import { visibleIndustries } from "@/data/industries";
import { getService } from "@/data/services";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "industries.meta" });
  return buildMetadata({ locale, path: "/industries", title: t("title"), description: t("description") });
}

export default async function IndustriesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("industries");
  const ts = await getTranslations("services");
  const s = await getTranslations("pagesShared");

  return (
    <>
      <PageBanner
        crumbLabel={s("breadcrumb")} crumbs={[{ label: s("home"), href: "/" }, { label: t("eyebrow") }]}
        eyebrow={t("eyebrow")} title={t("h1")} lead={t("lead")}
      />
      <section className="mode-light section-pad">
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleIndustries().map((ind, i) => {
              const svcs = ind.services.map((id) => getService(id)).filter((x) => !!x);
              return (
                <li key={ind.id}>
                  <Reveal delay={i * 70} className="h-full">
                    <GlassCard variant="light" className="h-full">
                      <div className="mb-3 flex flex-wrap gap-2">
                        {!ind.approved && <ProposedBadge label={s("proposed")} />}
                        <PendingBadge label={s("pending")} show={!ind.published} />
                      </div>
                      <h2 className="text-xl font-bold text-[#101820]">{t(`items.${ind.id}.title`)}</h2>
                      <p className="mt-2 leading-relaxed text-[#34443c]">{t(`items.${ind.id}.text`)}</p>
                      {svcs.length > 0 && (
                        <>
                          <p className="mt-5 text-sm font-bold text-[#52645b]">{t("relatedServices")}</p>
                          <ul className="mt-1">
                            {svcs.map((sv) => sv && (
                              <li key={sv.id}>
                                <Link href={`/services/${sv.slug}`} className="inline-flex min-h-11 items-center font-semibold text-[#087c41] underline-offset-4 hover:underline">
                                  {ts(`items.${sv.id}.title`)}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </GlassCard>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
      <CtaBand title={s("ctaTitle")} text={s("ctaText")} quoteLabel={s("requestQuote")} callLabel={s("callUs")} />
    </>
  );
}
