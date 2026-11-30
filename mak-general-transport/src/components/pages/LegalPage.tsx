import { Info } from "lucide-react";
import { Container, GlassCard } from "@/components/ui";

export type LegalSection = { id: string; title: string; body: string[] };

/** Plain readable legal layout with table of contents and a clear draft notice. */
export function LegalPage({
  draftTitle, draftText, tocLabel, sections,
}: { draftTitle: string; draftText: string; tocLabel: string; sections: LegalSection[] }) {
  return (
    <section className="mode-light section-pad">
      <Container narrow>
        <div role="note" className="mb-10 flex gap-3 rounded-2xl border border-[#e0b44c]/60 bg-[#fff8e6] p-5 text-[#4d3b0c]">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0" />
          <div>
            <p className="font-bold">{draftTitle}</p>
            <p className="mt-1 leading-relaxed">{draftText}</p>
          </div>
        </div>

        <GlassCard variant="light" className="mb-10">
          <nav aria-label={tocLabel}>
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-[#52645b] rtl:tracking-normal">{tocLabel}</p>
            <ol className="grid gap-x-8 sm:grid-cols-2">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="inline-flex min-h-11 items-center gap-2 text-[#087c41] underline-offset-4 hover:underline">
                    <span className="tabular-nums text-[#52645b]">{i + 1}.</span>{s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </GlassCard>

        <div className="space-y-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28" aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`} className="mb-3 text-2xl font-bold text-[#101820]">{i + 1}. {s.title}</h2>
              <div className="space-y-3 leading-relaxed text-[#34443c]">
                {s.body.map((p, j) => <p key={j}>{p}</p>)}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}
