import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Container, SectionHeading, Reveal, Button } from "@/components/ui";
import { RevealGroup } from "@/components/motion";

const vehicles = [
  { key: "prado", src: "/images/vehicles/prado.webp" },
  { key: "fortuner", src: "/images/vehicles/fortuner-desert.webp" },
  { key: "hilux", src: "/images/vehicles/hilux-rocco.webp" },
  { key: "hiluxWork", src: "/images/vehicles/hilux-single-cab.webp" },
] as const;

/** Staff pick & drop vehicles (SUVs and pickups). Photos are model images; captions name the model only. */
export async function PickDrop() {
  const t = await getTranslations("home.pickdrop");
  return (
    <section aria-labelledby="pickdrop-title" className="mode-light section-pad">
      <Container>
        <Reveal>
          <SectionHeading id="pickdrop-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        </Reveal>
        <RevealGroup as="ul" className="mt-12 grid gap-5 sm:grid-cols-2">
          {vehicles.map((v) => (
            <li key={v.key} className="min-w-0">
              <figure className="overflow-hidden rounded-3xl border border-line bg-white shadow-raised">
                <div className="relative aspect-[16/9] w-full bg-white">
                  <Image src={v.src} alt={t(`items.${v.key}.alt`)} fill sizes="(min-width:640px) 50vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="p-5">
                  <h3 className="font-display text-xl font-bold text-ink">{t(`items.${v.key}.title`)}</h3>
                  <p className="mt-1 text-body">{t(`items.${v.key}.text`)}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </RevealGroup>
        <Reveal className="mt-8">
          <p className="max-w-3xl text-sm text-muted">{t("note")}</p>
          <Button href="/quote?service=rental" variant="cta" className="mt-5">{t("cta")}</Button>
        </Reveal>
      </Container>
    </section>
  );
}
