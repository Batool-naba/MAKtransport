import { Phone } from "lucide-react";
import { Button, Container, Reveal } from "@/components/ui";
import { company } from "@/data/company";

/** Closing call-to-action. `service` pre-selects the quote form. */
export function CtaBand({
  title, text, quoteLabel, callLabel, service,
}: { title: string; text: string; quoteLabel: string; callLabel: string; service?: string }) {
  const phone = company.phones[0];
  return (
    <section className="mode-dark relative overflow-hidden py-14 sm:py-20">
      <div aria-hidden className="blob-green pointer-events-none absolute -top-20 end-0 size-80 opacity-30 blur-3xl" />
      <Container narrow className="relative text-center">
        <Reveal>
          <h2 className="text-balance text-3xl font-bold text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-white/80">{text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href={service ? `/quote?service=${service}` : "/quote"} variant="cta" size="lg">{quoteLabel}</Button>
            <Button href={`tel:${phone.replace(/\s/g, "")}`} variant="glass" size="lg" iconStart={<Phone className="size-4" aria-hidden />}>
              <span dir="ltr">{callLabel} {phone}</span>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
