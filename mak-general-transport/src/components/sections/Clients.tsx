import { getTranslations } from "next-intl/server";
import { Container, SectionHeading, Reveal, GlassCard } from "@/components/ui";

const clients = ["ncc", "alinte"] as const;

/** Contracted clients, named in text only (no logos until written permission is on file). */
export async function Clients() {
  const t = await getTranslations("home.clients");
  return (
    <section aria-labelledby="clients-title" className="section-pad bg-white">
      <Container>
        <Reveal>
          <SectionHeading id="clients-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        </Reveal>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {clients.map((c, i) => (
            <li key={c} className="min-w-0">
              <Reveal delay={i * 80} className="h-full">
                <GlassCard variant="light" className="h-full border-s-4 border-s-green-500">
                  <h3 className="font-display text-xl font-bold text-ink">{t(`items.${c}.name`)}</h3>
                  <p className="mt-2 text-body">{t(`items.${c}.text`)}</p>
                </GlassCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
