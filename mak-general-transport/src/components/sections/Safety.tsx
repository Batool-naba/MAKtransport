import { getTranslations } from "next-intl/server";
import { ClipboardList, Truck, Headset } from "lucide-react";
import { Container, SectionHeading, Reveal, GlassCard } from "@/components/ui";

const items = [
  { key: "details", Icon: ClipboardList },
  { key: "match", Icon: Truck },
  { key: "direct", Icon: Headset },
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
          {items.map(({ key, Icon }, i) => (
            <li key={key} className="min-w-0">
              <Reveal delay={i * 90} className="h-full">
                <GlassCard variant="light" className="h-full">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-xl bg-[#e9f6ef] text-[#087c41]">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span aria-hidden className="font-display text-3xl font-bold text-[#087c41]/25">0{i + 1}</span>
                  </div>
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
