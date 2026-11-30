import { getTranslations } from "next-intl/server";
import { Phone, ArrowRight } from "lucide-react";
import { Container, SectionHeading, Reveal, Button } from "@/components/ui";
import { phones } from "./data";

export async function QuoteCTA() {
  const t = await getTranslations("home.cta");
  return (
    <section aria-labelledby="cta-title" className="mode-sunset section-pad relative overflow-hidden">
      <div aria-hidden className="absolute -end-24 -top-24 size-[420px] rounded-full blob-red opacity-50" />
      <div aria-hidden className="absolute -bottom-32 -start-24 size-[380px] rounded-full blob-green opacity-30" />
      <Container className="relative">
        <Reveal>
          <SectionHeading id="cta-title" tone="dark" align="center" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        </Reveal>
        <Reveal delay={150} className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button href="/quote" variant="cta" size="lg" iconEnd={<ArrowRight className="size-5 rtl:rotate-180" aria-hidden />}>
            {t("quote")}
          </Button>
          {phones.map((p) => (
            <Button key={p.href} href={p.href} variant="glass" size="lg" iconStart={<Phone className="size-5" aria-hidden />}>
              <bdi dir="ltr">{p.label}</bdi>
            </Button>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
