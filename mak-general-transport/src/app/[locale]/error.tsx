"use client";
import { useTranslations } from "next-intl";
import { TriangleAlert } from "lucide-react";
import { Button, Container } from "@/components/ui";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("error");
  return (
    <section data-hero="dark" className="mode-dark relative grid min-h-dvh place-items-center px-5 py-32 text-center">
      <Container narrow>
        <TriangleAlert aria-hidden className="mx-auto size-14 text-[#27ba73]" />
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">{t("title")}</h1>
        <p className="mx-auto mt-3 max-w-md text-white/80">{t("text")}</p>
        <div role="group" className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="primary" size="lg" onClick={reset}>{t("retry")}</Button>
          <Button href="/" variant="glass" size="lg">{t("home")}</Button>
          <Button href="/contact" variant="glass" size="lg">{t("contact")}</Button>
        </div>
      </Container>
    </section>
  );
}
