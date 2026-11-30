import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container, GlassCard, Reveal, SectionHeading } from "@/components/ui";
import { PageBanner } from "@/components/pages/PageBanner";
import { CtaBand } from "@/components/pages/CtaBand";
import { PendingBadge } from "@/components/pages/PendingBadge";
import { buildMetadata } from "@/components/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "safety.meta" });
  return buildMetadata({ locale, path: "/safety", title: t("title"), description: t("description") });
}

export default async function SafetyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("safety");
  const s = await getTranslations("pagesShared");
  const items = t.raw("prepare") as { title: string; text: string }[];

  return (
    <>
      <PageBanner
        crumbLabel={s("breadcrumb")} crumbs={[{ label: s("home"), href: "/" }, { label: t("eyebrow") }]}
        eyebrow={t("eyebrow")} title={t("h1")} lead={t("lead")}
      />
      <section className="mode-light section-pad">
        <Container>
          <SectionHeading title={t("prepareTitle")} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {items.map((it, i) => (
              <li key={it.title}>
                <Reveal delay={i * 70} className="h-full">
                  <GlassCard variant="light" className="h-full">
                    <span aria-hidden className="mb-4 grid size-10 place-items-center rounded-full bg-[#087c41] font-bold text-white">{i + 1}</span>
                    <h3 className="text-xl font-bold text-[#101820]">{it.title}</h3>
                    <p className="mt-2 leading-relaxed text-[#34443c]">{it.text}</p>
                  </GlassCard>
                </Reveal>
              </li>
            ))}
          </ul>
          <PendingBadge label={`${s("pending")}: ${t("pendingTitle")}. ${t("pendingText")}`} className="mt-8 whitespace-normal rounded-xl" />
        </Container>
      </section>
      <CtaBand title={t("ctaTitle")} text={s("ctaText")} quoteLabel={s("requestQuote")} callLabel={s("callUs")} />
    </>
  );
}
