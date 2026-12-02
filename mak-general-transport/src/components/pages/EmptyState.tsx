import type { ReactNode } from "react";
import { Container, GlassCard } from "@/components/ui";

/** Polished "being prepared" state for sections with no approved content yet. */
export function EmptyState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <section className="mode-light section-pad">
      <Container narrow>
        <GlassCard variant="light" className="text-center">
          <span aria-hidden className="mx-auto mb-5 block h-1 w-14 rounded-full bg-[#087c41]" />
          <h2 className="text-balance text-2xl font-bold text-[#101820] sm:text-3xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-pretty leading-relaxed text-[#34443c]">{text}</p>
          {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
        </GlassCard>
      </Container>
    </section>
  );
}
