import { getTranslations } from "next-intl/server";
import { MapPin, ArrowRight } from "lucide-react";
import { Container, SectionHeading, Reveal, Button, GlassCard } from "@/components/ui";

export async function Coverage() {
  const t = await getTranslations("home.coverage");
  const list = t.raw("list") as string[];
  return (
    <section aria-labelledby="coverage-title" className="section-pad bg-white">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <Reveal>
            <SectionHeading id="coverage-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e9f6ef] px-4 py-2 text-sm font-semibold text-[#064a2b]">
              <MapPin className="size-4" aria-hidden />
              <span className="sr-only">{t("statusLabel")}: </span>
              {t("status")}
            </p>
            <ul aria-label={t("listLabel")} className="mt-6 space-y-3">
              {list.map((l) => (
                <li key={l} className="flex items-start gap-3 text-[#34443c]">
                  <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-[#087c41]" />
                  {l}
                </li>
              ))}
            </ul>
            <Button href="/contact" variant="outline" className="mt-8 text-[#087c41]" iconEnd={<ArrowRight className="size-4 rtl:rotate-180" aria-hidden />}>
              {t("cta")}
            </Button>
          </Reveal>
        </div>
        <Reveal direction="scale" className="min-w-0">
          <GlassCard variant="light" className="relative overflow-hidden">
            <svg role="img" aria-label={t("graphicLabel")} viewBox="0 0 400 260" className="h-auto w-full">
              <defs>
                <linearGradient id="route" x1="0" x2="1">
                  <stop offset="0" stopColor="#087c41" />
                  <stop offset="1" stopColor="#27ba73" />
                </linearGradient>
              </defs>
              <path d="M40 200 C 120 120, 170 210, 230 130 S 340 60, 360 70" fill="none" stroke="url(#route)" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 12" />
              <circle cx="40" cy="200" r="10" fill="#c71924" />
              <circle cx="40" cy="200" r="20" fill="#c71924" opacity=".18" />
              <circle cx="230" cy="130" r="6" fill="#087c41" opacity=".6" />
              <circle cx="360" cy="70" r="7" fill="#087c41" opacity=".6" />
              <text x="56" y="228" fontSize="13" fontWeight="700" fill="#101820">Abu Dhabi</text>
            </svg>
            <p className="mt-2 text-center text-xs font-semibold uppercase tracking-wider text-[#52645b] rtl:tracking-normal">{t("illustrative")}</p>
          </GlassCard>
        </Reveal>
      </Container>
    </section>
  );
}
