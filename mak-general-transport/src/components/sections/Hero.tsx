import { getTranslations } from "next-intl/server";
import { ArrowRight, MapPin } from "lucide-react";
import { Container, Button, TextReveal, Reveal } from "@/components/ui";
import { HeroCanvasLoader } from "./CanvasLoaders";

export async function Hero() {
  const t = await getTranslations("home.hero");
  return (
    <section data-hero="dark" aria-labelledby="hero-title" className="mode-dark relative isolate overflow-hidden">
      <div aria-hidden className="absolute -top-24 start-[-10%] size-[420px] rounded-full blob-green opacity-50" />
      <div aria-hidden className="absolute bottom-0 end-[-8%] size-[360px] rounded-full blob-red opacity-30" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(70%_60%_at_50%_40%,#000,transparent)]" />
      <Container className="grid min-h-[88svh] items-center gap-6 pb-24 pt-28 sm:pb-28 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-32">
        <div className="relative z-10 min-w-0">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
              <MapPin className="size-4 text-[#27ba73]" aria-hidden />
              {t("label")}
            </p>
          </Reveal>
          <h1 id="hero-title" className="mt-6 text-balance font-display text-[2.6rem] font-bold leading-[1.02] text-white sm:text-6xl lg:text-7xl rtl:leading-[1.25]">
            <TextReveal text={t("titleA")} as="span" className="block" />
            <TextReveal text={t("titleB")} as="span" className="block text-gradient-words" delay={250} />
          </h1>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/80">{t("lead")}</p>
          </Reveal>
          <Reveal delay={320} className="mt-9 flex flex-wrap gap-3">
            <Button href="/quote" variant="cta" size="lg" iconEnd={<ArrowRight className="size-5 rtl:rotate-180" aria-hidden />}>
              {t("ctaQuote")}
            </Button>
            <Button href="/services" variant="glass" size="lg">
              {t("ctaServices")}
            </Button>
          </Reveal>
        </div>
        <div role="img" aria-label={t("visualLabel")} className="relative z-0 h-[300px] min-w-0 sm:h-[400px] lg:h-[560px]">
          <HeroCanvasLoader className="absolute inset-0 [mask-image:radial-gradient(ellipse_72%_70%_at_50%_52%,#000_38%,transparent_100%)]" />
        </div>
      </Container>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />
    </section>
  );
}
