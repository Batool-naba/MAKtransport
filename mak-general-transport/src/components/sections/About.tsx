import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Container, SectionHeading, Reveal, Button } from "@/components/ui";

export async function About() {
  const t = await getTranslations("home.about");
  return (
    <section aria-labelledby="about-title" className="mode-light section-pad">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <Reveal>
            <SectionHeading id="about-title" eyebrow={t("eyebrow")} title={t("title")} />
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 text-lg leading-relaxed text-body">{t("p1")}</p>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 leading-relaxed text-body">{t("p2")}</p>
          </Reveal>
          <Reveal delay={220}>
            <Button href="/about" variant="outline" className="mt-6 text-green-500">
              {t("cta")}
            </Button>
          </Reveal>
        </div>
        <Reveal direction="scale" className="relative min-w-0">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-ink shadow-[0_20px_60px_rgba(16,24,32,.25)]">
            <Image src="/images/founders.jpg" alt={t("imageAlt")} fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover object-top" />
          </div>
          <div className="glass-light absolute -bottom-5 start-4 px-5 py-3 font-display text-lg font-bold text-green-500 sm:start-[-1.5rem]">{t("badge")}</div>
        </Reveal>
      </Container>
    </section>
  );
}
