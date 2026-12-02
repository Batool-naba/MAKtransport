import { getTranslations } from "next-intl/server";
import { Container, SectionHeading, Reveal, GlassCard } from "@/components/ui";

const items = [
  { key: "details" },
  { key: "match" },
  { key: "direct" },
] as const;

export async function Safety() {
  const t = await getTranslations("home.safety");
  return (
    <section aria-labelledby="safety-title" className="mode-light section-pad">
      <Container>
        <Reveal>
          <SectionHeading id="safety-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        </Reveal>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map(({ key }, i) => (
            <li key={key} className="min-w-0">
              <Reveal delay={i * 90} className="h-full">
                <GlassCard variant="light" className="h-full">
                  <span aria-hidden className="font-display text-4xl font-bold text-[#087c41]/30">0{i + 1}</span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#101820]">{t(`items.${key}.title`)}</h3>
                  <p className="mt-2 text-[#34443c]">{t(`items.${key}.text`)}</p>
                </GlassCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
