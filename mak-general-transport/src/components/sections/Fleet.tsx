import { getTranslations } from "next-intl/server";
import { Container, SectionHeading, Reveal } from "@/components/ui";
import { FleetShowcase } from "./FleetShowcase";

export async function Fleet() {
  const t = await getTranslations("home.fleet");
  return (
    <section id="fleet" aria-labelledby="fleet-title" className="mode-dark section-pad relative overflow-hidden">
      <div aria-hidden className="absolute -start-20 top-10 size-[420px] rounded-full blob-green opacity-40" />
      <Container className="relative">
        <Reveal>
          <SectionHeading id="fleet-title" tone="dark" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        </Reveal>
        <Reveal className="mt-10" delay={100}>
          <FleetShowcase />
        </Reveal>
      </Container>
    </section>
  );
}
