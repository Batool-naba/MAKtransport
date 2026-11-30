import { getTranslations } from "next-intl/server";
import { Truck, Container as ContainerIcon, MapPin, PhoneCall } from "lucide-react";
import { Container, GlassCard, Reveal } from "@/components/ui";

const items = [
  { key: "light", Icon: Truck },
  { key: "heavy", Icon: ContainerIcon },
  { key: "base", Icon: MapPin },
  { key: "direct", Icon: PhoneCall },
] as const;

export async function TrustStrip() {
  const t = await getTranslations("home.trust");
  return (
    <section aria-label={t("label")} className="relative z-10 -mt-14 sm:-mt-16">
      <Container>
        <Reveal>
          <GlassCard variant="light" padded={false} className="p-3 sm:p-4">
            <ul className="grid grid-cols-1 gap-1 min-[480px]:grid-cols-2 lg:grid-cols-4">
              {items.map(({ key, Icon }) => (
                <li key={key} className="flex min-h-11 items-center gap-3 rounded-2xl p-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#e9f6ef] text-[#087c41]">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-[#101820]">{t(`items.${key}.title`)}</span>
                    <span className="block text-sm text-[#52645b]">{t(`items.${key}.text`)}</span>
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
