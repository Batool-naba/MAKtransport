import { getTranslations } from "next-intl/server";
import { Container, GlassCard, Reveal } from "@/components/ui";

const items = [
  { key: "light" },
  { key: "heavy" },
  { key: "base" },
  { key: "direct" },
] as const;

export async function TrustStrip() {
  const t = await getTranslations("home.trust");
  return (
    <section aria-label={t("label")} className="relative z-10 -mt-14 sm:-mt-16">
      <Container>
        <Reveal>
          <GlassCard variant="light" padded={false} className="!bg-white !bg-none p-3 shadow-raised sm:p-4">
            <ul className="grid grid-cols-1 gap-1 min-[480px]:grid-cols-2 lg:grid-cols-4">
              {items.map(({ key }) => (
                <li key={key} className="flex min-h-11 items-center gap-3 rounded-2xl p-3">
                  <span aria-hidden className="h-10 w-1 shrink-0 rounded-full bg-green-500" />
                  <span className="min-w-0">
                    <span className="block font-semibold text-ink">{t(`items.${key}.title`)}</span>
                    <span className="block text-sm text-muted">{t(`items.${key}.text`)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
      </Container>
    </section>
  );
}
