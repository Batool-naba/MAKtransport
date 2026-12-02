import { useTranslations } from "next-intl";

export function SkipLink() {
  const t = useTranslations("common");
  return (
    <a
      href="#main"
      className="fixed start-4 top-4 z-[var(--z-skip)] -translate-y-24 rounded-full bg-white px-5 py-3 text-sm font-bold text-ink shadow-xl outline-2 outline-offset-2 outline-green-500 transition-transform focus:translate-y-0"
    >
      {t("skipToContent")}
    </a>
  );
}
