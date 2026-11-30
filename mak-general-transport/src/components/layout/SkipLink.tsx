import { useTranslations } from "next-intl";

export function SkipLink() {
  const t = useTranslations("common");
  return (
    <a
      href="#main"
      className="fixed start-4 top-4 z-[200] -translate-y-24 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#101820] shadow-xl outline-2 outline-offset-2 outline-[#087c41] transition-transform focus:translate-y-0"
    >
      {t("skipToContent")}
    </a>
  );
}
