import { getTranslations } from "next-intl/server";
import { Container, SectionHeading, Reveal, GlassCard, Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { RevealGroup } from "@/components/motion";
import { visibleServices } from "./data";

export async function Services() {
  const t = await getTranslations("home.services");
  const list = visibleServices();
  return (
    <section aria-labelledby="services-title" className="section-pad bg-white">
      <Container>
        <Reveal>
          <SectionHeading id="services-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        </Reveal>
        <RevealGroup as="ul" className={cn("mt-12 grid gap-5 sm:grid-cols-2", list.length > 2 ? "lg:grid-cols-3" : "max-w-4xl")}>
          {list.map((s) => {
            return (
              <li key={s.key} className="min-w-0">
                <div className="h-full">
                  <GlassCard variant="light" tilt shine className="flex h-full flex-col border-line">
                    <span aria-hidden className="block h-1 w-12 rounded-full bg-hiviz-500" />
                    <h3 className="mt-5 font-display text-xl font-bold text-ink">{t(`items.${s.key}.title`)}</h3>
                    <p className="mt-2 flex-1 leading-relaxed text-body">{t(`items.${s.key}.text`)}</p>
                    {!s.approved && <p className="mt-3 rounded-lg bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-900">{t("candidateNote")}</p>}
                    <Button href={`/services/${s.slug}`} variant="text" className="-ms-2 mt-4 self-start text-green-500">
                      {t("learnMore")}
                    </Button>
                  </GlassCard>
                </div>
              </li>
            );
          })}
        </RevealGroup>
        <Reveal className="mt-10">
          <Button href="/services" variant="primary">
            {t("viewAll")}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
