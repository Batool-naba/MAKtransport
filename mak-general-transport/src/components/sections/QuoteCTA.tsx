import { getTranslations } from "next-intl/server";
import { Container, SectionHeading, Reveal, Button } from "@/components/ui";
import { phones } from "./data";
import { ParallaxLayer, ParallaxBackdrop, MouseParallax } from "@/components/motion";
import { media } from "@/data/media";

export async function QuoteCTA() {
  const t = await getTranslations("home.cta");
  return (
    <section aria-labelledby="cta-title" className="mode-sunset section-pad relative overflow-hidden">
      <ParallaxBackdrop src={media.ctaBackdrop} speed={22} />
      <MouseParallax strength={26} className="pointer-events-none absolute inset-0">
        <ParallaxLayer speed={-30} aria-hidden className="absolute -end-24 -top-24 size-[420px] rounded-full blob-red opacity-50" />
        <ParallaxLayer speed={26} aria-hidden className="absolute -bottom-32 -start-24 size-[380px] rounded-full blob-green opacity-30" />
      </MouseParallax>
      <Container className="relative">
        <Reveal>
          <SectionHeading id="cta-title" tone="dark" align="center" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        </Reveal>
        <Reveal delay={150} className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button href="/quote" variant="cta" size="lg">
            {t("quote")}
          </Button>
          {phones.map((p) => (
            <Button key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" variant="glass" size="lg">
              <bdi dir="ltr">{p.label}</bdi>
            </Button>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
