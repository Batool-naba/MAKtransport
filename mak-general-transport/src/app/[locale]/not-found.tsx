import { useTranslations } from "next-intl";
import { Truck } from "lucide-react";
import { Button, Container } from "@/components/ui";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <section data-hero="dark" className="mode-dark relative grid min-h-dvh place-items-center overflow-hidden px-5 py-32 text-center">
      <div aria-hidden className="blob-green pointer-events-none absolute -top-24 start-0 size-96 opacity-30 blur-3xl" />
      <Container narrow className="relative">
        <Truck aria-hidden className="mx-auto size-16 text-[#27ba73]" />
        <p className="mt-4 text-7xl font-bold text-white/90" dir="ltr">{t("code")}</p>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{t("title")}</h1>
        <p className="mx-auto mt-3 max-w-md text-white/80">{t("text")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary" size="lg">{t("home")}</Button>
          <Button href="/services" variant="glass" size="lg">{t("services")}</Button>
          <Button href="/contact" variant="glass" size="lg">{t("contact")}</Button>
        </div>
      </Container>
    </section>
  );
}
