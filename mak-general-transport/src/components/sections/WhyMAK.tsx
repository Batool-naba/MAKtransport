import { getTranslations } from "next-intl/server";
import { Container, SectionHeading, Reveal } from "@/components/ui";

const items = [
  { key: "range" },
  { key: "base" },
  { key: "contact" },
  { key: "tagline" },
] as const;

export async function WhyMAK() {
  const t = await getTranslations("home.why");
  return (
    <section aria-labelledby="why-title" className="section-pad bg-white">
      <Container>
        <Reveal>
          <SectionHeading id="why-title" eyebrow={t("eyebrow")} title={t("title")} />
        </Reveal>
        <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ key }, i) => (
            <li key={key} className="min-w-0 border-t-2 border-[#087c41] pt-5">
              <Reveal delay={i * 80}>
                <h3 className="font-display text-lg font-bold text-[#101820]">{t(`items.${key}.title`)}</h3>
                <p className="mt-2 text-[#34443c]">{t(`items.${key}.text`)}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
