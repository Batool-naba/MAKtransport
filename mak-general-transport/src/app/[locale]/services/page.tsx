import type { Metadata } from "next";
import { cn } from "@/lib/utils";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container, SectionHeading } from "@/components/ui";
import { PageBanner } from "@/components/pages/PageBanner";
import { CtaBand } from "@/components/pages/CtaBand";
import { PendingBadge } from "@/components/pages/PendingBadge";
import { ServiceCard } from "@/components/pages/ServiceCard";
import { buildMetadata } from "@/components/seo";
import { visibleServices } from "@/data/services";
import { RevealGroup } from "@/components/motion";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "services.meta" });
  return buildMetadata({ locale, path: "/services", title: t("title"), description: t("description") });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const s = await getTranslations("pagesShared");
  const all = visibleServices();
  const core = all.filter((x) => x.published);
  const pending = all.filter((x) => !x.published);

  const grid = (list: typeof all) => (
    <RevealGroup as="ul" className={cn("mt-10 grid gap-5 sm:grid-cols-2", list.length > 2 ? "lg:grid-cols-3" : "max-w-4xl")}>
      {list.map((sv) => (
        <li key={sv.id}>
          <div className="h-full">
            <ServiceCard
              href={`/services/${sv.slug}`} icon={sv.icon}
              title={t(`items.${sv.id}.title`)} summary={t(`items.${sv.id}.summary`)} cta={t("learnMore")}
              badges={<PendingBadge label={s("pending")} show={!sv.published} />}
            />
          </div>
        </li>
      ))}
    </RevealGroup>
  );

  return (
    <>
      <PageBanner
        crumbLabel={s("breadcrumb")} crumbs={[{ label: s("home"), href: "/" }, { label: t("eyebrow") }]}
        eyebrow={t("eyebrow")} title={t("h1")} lead={t("lead")}
      />
      <section className="mode-light section-pad">
        <Container>
          <SectionHeading title={t("coreTitle")} lead={t("coreLead")} />
          {grid(core)}
          {pending.length > 0 && (
            <div className="mt-16">
              <SectionHeading title={t("proposedTitle")} lead={t("proposedLead")} />
              {grid(pending)}
            </div>
          )}
        </Container>
      </section>
      <CtaBand title={s("ctaTitle")} text={s("ctaText")} quoteLabel={s("requestQuote")} callLabel={s("callUs")} />
    </>
  );
}
