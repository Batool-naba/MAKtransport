import { getTranslations } from "next-intl/server";
import { Truck, Container as BoxIcon, Snowflake, Wrench, ArrowRight, Layers, Weight } from "lucide-react";
import { Container, SectionHeading, Reveal, GlassCard, Button } from "@/components/ui";
import { visibleServices } from "./data";

const icons = { truck: Truck, heavy: Weight, snow: Snowflake, flat: Layers, box: BoxIcon, wrench: Wrench } as const;

export async function Services() {
  const t = await getTranslations("home.services");
  const list = visibleServices();
  return (
    <section aria-labelledby="services-title" className="section-pad bg-white">
      <Container>
        <Reveal>
          <SectionHeading id="services-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.key} className="min-w-0">
                <Reveal delay={i * 80} className="h-full">
                  <GlassCard variant="light" tilt shine className="flex h-full flex-col border-[#dce5df]">
                    <span className="grid size-14 place-items-center rounded-2xl bg-[linear-gradient(135deg,#087c41,#27ba73)] text-white shadow-[0_10px_24px_rgba(8,124,65,.3)]">
                      <Icon className="size-7" aria-hidden />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#101820]">{t(`items.${s.key}.title`)}</h3>
                    <p className="mt-2 flex-1 leading-relaxed text-[#34443c]">{t(`items.${s.key}.text`)}</p>
                    {!s.approved && <p className="mt-3 rounded-lg bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-900">{t("candidateNote")}</p>}
                    <Button href="/services" variant="text" className="mt-4 self-start text-[#087c41]" iconEnd={<ArrowRight className="size-4 rtl:rotate-180" aria-hidden />}>
                      {t("learnMore")}
                    </Button>
                  </GlassCard>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <Reveal className="mt-10">
          <Button href="/services" variant="primary">
            {t("viewAll")}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
