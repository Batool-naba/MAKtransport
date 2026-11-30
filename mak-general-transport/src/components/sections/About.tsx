import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";
import { Container, SectionHeading, Reveal, Button } from "@/components/ui";

/** Replace the placeholder block with <ImageFrame src alt .../> once real company photos are approved. */
export async function About() {
  const t = await getTranslations("home.about");
  const points = t.raw("points") as string[];
  return (
    <section aria-labelledby="about-title" className="mode-light section-pad">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <Reveal>
            <SectionHeading id="about-title" eyebrow={t("eyebrow")} title={t("title")} />
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 text-lg leading-relaxed text-[#34443c]">{t("p1")}</p>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 leading-relaxed text-[#34443c]">{t("p2")}</p>
          </Reveal>
          <Reveal delay={220}>
            <ul className="mt-6 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 font-medium text-[#101820]">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#087c41] text-white">
                    <Check className="size-4" aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <Button href="/about" variant="outline" className="mt-8 text-[#087c41]" iconEnd={<ArrowRight className="size-4 rtl:rotate-180" aria-hidden />}>
              {t("cta")}
            </Button>
          </Reveal>
        </div>
        <Reveal direction="scale" className="relative min-w-0">
          <div
            role="img"
            aria-label={t("imageSlot")}
            data-image-slot="about"
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-[linear-gradient(145deg,#064a2b,#101820_70%)] shadow-[0_20px_60px_rgba(16,24,32,.25)] sm:aspect-[4/3] lg:aspect-[4/5]"
          >
            <Image src="/images/about-truck.png" alt="" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover object-right rtl:-scale-x-100" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
          <div className="glass-light absolute -bottom-5 start-4 px-5 py-3 font-display text-lg font-bold text-[#087c41] sm:start-[-1.5rem]">{t("badge")}</div>
        </Reveal>
      </Container>
    </section>
  );
}
