import type { ReactNode } from "react";
import { Hourglass } from "lucide-react";
import { Container, GlassCard } from "@/components/ui";

/** Polished "being prepared" state for sections with no approved content yet. */
export function EmptyState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <section className="mode-light section-pad">
      <Container narrow>
        <GlassCard variant="light" className="text-center">
          <span aria-hidden className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl bg-[#e9f6ef] text-[#087c41]">
            <Hourglass className="size-7" />
          </span>
          <h2 className="text-balance text-2xl font-bold text-[#101820] sm:text-3xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-pretty leading-relaxed text-[#34443c]">{text}</p>
          {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
        </GlassCard>
      </Container>
    </section>
  );
}
