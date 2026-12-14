import { getTranslations } from "next-intl/server";
import { Container, SectionHeading, Reveal } from "@/components/ui";
import { FleetShowcase } from "./FleetShowcase";
import { ParallaxLayer, ParallaxBackdrop, MouseParallax } from "@/components/motion";
import { media } from "@/data/media";
import { getFleetItems, humanize } from "@/lib/fleet";

export async function Fleet() {
  const t = await getTranslations("home.fleet");
  const tv = await getTranslations("vehicles");
  const items = (await getFleetItems()).map((v) => {
    const k = `items.${v.id}`;
    const title = tv.has(`${k}.title`) ? tv(`${k}.title`) : humanize(v.id);
    return {
      id: `${v.group}-${v.id}`, src: v.src, fit: v.fit, quote: v.quote,
      tab: tv.has(`${k}.tab`) ? tv(`${k}.tab`) : title, title,
      text: tv.has(`${k}.text`) ? tv(`${k}.text`) : undefined,
      uses: tv.has(`${k}.uses`) ? (tv.raw(`${k}.uses`) as string[]) : [],
    };
  });
  return (
    <section id="fleet" aria-labelledby="fleet-title" className="mode-dark section-pad relative overflow-hidden">
      <ParallaxBackdrop src={media.fleetBackdrop} speed={26} />
      <MouseParallax strength={28} className="pointer-events-none absolute inset-0">
        <ParallaxLayer speed={34} aria-hidden className="absolute -start-20 top-10 size-[420px] rounded-full blob-green opacity-40" />
      </MouseParallax>
      <Container className="relative">
        <Reveal>
          <SectionHeading id="fleet-title" tone="dark" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        </Reveal>
        <Reveal className="mt-10" delay={100}>
          <FleetShowcase items={items} />
        </Reveal>
      </Container>
    </section>
  );
}
