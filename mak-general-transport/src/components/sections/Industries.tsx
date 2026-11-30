import { getTranslations } from "next-intl/server";
import { HardHat, UtensilsCrossed, ShoppingBag, Factory, Package } from "lucide-react";
import { Container, SectionHeading, Reveal, GlassCard } from "@/components/ui";
import { industryKeys } from "./data";

const icons = { construction: HardHat, food: UtensilsCrossed, retail: ShoppingBag, industrial: Factory, general: Package } as const;

export async function Industries() {
  const t = await getTranslations("home.industries");
  return (
    <section aria-labelledby="industries-title" className="mode-light section-pad">
      <Container>
        <Reveal>
          <SectionHeading id="industries-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        </Reveal>
        <ul className="mt-10 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-5">
          {industryKeys.map((k, i) => {
            const Icon = icons[k];
            return (
              <li key={k} className="min-w-0">
                <Reveal delay={i * 60} className="h-full">
                  <GlassCard variant="light" padded={false} className="flex h-full min-h-28 flex-col gap-3 p-5">
                    <Icon className="size-7 text-[#087c41]" aria-hidden />
                    <span className="font-semibold text-[#101820]">{t(`items.${k}`)}</span>
                  </GlassCard>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
