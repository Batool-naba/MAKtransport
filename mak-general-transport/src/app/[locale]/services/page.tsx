import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container, SectionHeading, GlassCard, Reveal } from "@/components/ui";
import { PageBanner } from "@/components/pages/PageBanner";
import { CtaBand } from "@/components/pages/CtaBand";
import { PendingBadge } from "@/components/pages/PendingBadge";
import { ServiceCard } from "@/components/pages/ServiceCard";
import { Clients } from "@/components/sections";
import { buildMetadata } from "@/components/seo";
import { visibleServices, type ServiceGroup } from "@/data/services";
import { getServicePhoto } from "@/lib/fleet";
import { VehicleCards } from "@/components/pages/VehicleCards";
import { RevealGroup } from "@/components/motion";

type Props = { params: Promise<{ locale: string }> };

const groups: ServiceGroup[] = ["vehicles", "trucks", "construction"];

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
  const photos = new Map(await Promise.all(all.map(async (x) => [x.id, await getServicePhoto(x)] as const)));
  const pricing = t.raw("pricing.items") as { title: string; text: string }[];

  return (
    <>
      <PageBanner
        crumbLabel={s("breadcrumb")} crumbs={[{ label: s("home"), href: "/" }, { label: t("eyebrow") }]}
        eyebrow={t("eyebrow")} title={t("h1")} lead={t("lead")}
      />

      {groups.map((g, gi) => {
        const list = all.filter((x) => x.group === g);
        if (!list.length) return null;
        return (
          <section key={g} aria-labelledby={`grp-${g}`} className={gi % 2 === 0 ? "mode-light section-pad" : "bg-white section-pad"}>
            <Container>
              <SectionHeading id={`grp-${g}`} title={t(`groups.${g}.title`)} lead={t(`groups.${g}.lead`)} />
              <RevealGroup as="ul" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((sv) => (
                  <li key={sv.id} className="min-w-0">
                    <ServiceCard
                      href={`/services/${sv.slug}`} icon={sv.icon}
                      photo={photos.get(sv.id)}
                      title={t(`items.${sv.id}.title`)} summary={t(`items.${sv.id}.summary`)} cta={t("learnMore")}
                      badges={<PendingBadge label={s("pending")} show={!sv.published} />}
                    />
                  </li>
                ))}
              </RevealGroup>
              {g === "vehicles" && (
                <div className="mt-14">
                  <h3 className="font-display text-2xl font-bold text-ink">{t("groups.vehicles.fleetTitle")}</h3>
                  <div className="mt-6"><VehicleCards group="cars" /></div>
                </div>
              )}
            </Container>
          </section>
        );
      })}

      <section aria-labelledby="pricing-title" className="mode-light section-pad">
        <Container>
          <SectionHeading id="pricing-title" title={t("pricing.title")} lead={t("pricing.lead")} />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {pricing.map((p, i) => (
              <li key={p.title} className="min-w-0">
                <Reveal delay={i * 60} className="h-full">
                  <GlassCard variant="light" className="h-full">
                    <span aria-hidden className="mb-4 grid size-9 place-items-center rounded-full bg-green-500 text-sm font-bold text-white">{i + 1}</span>
                    <h3 className="font-bold text-ink">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">{p.text}</p>
                  </GlassCard>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted">{t("pricing.note")}</p>
        </Container>
      </section>

      <Clients />
      <CtaBand title={s("ctaTitle")} text={s("ctaText")} quoteLabel={s("requestQuote")} callLabel={s("callUs")} />
    </>
  );
}
