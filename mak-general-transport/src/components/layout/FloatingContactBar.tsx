"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { FileText, MessageCircle, Phone } from "lucide-react";
import { Link, usePathname } from "@/i18n/routing";
import { company } from "@/data/company";
import { cn } from "@/lib/utils";

/** Mobile-only bottom bar: Call / (WhatsApp if verified number configured) / Quote. Hidden on the quote page and when scrolled to the footer. */
export function FloatingContactBar() {
  const t = useTranslations("common");
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);

  useEffect(() => {
    const on = () => {
      setVisible(window.scrollY > 320);
      setNearEnd(window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 220);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [pathname]);

  if (pathname === "/quote") return null;
  const phone = company.phones[0].replace(/[^\d+]/g, "");
  const wa = company.whatsapp.replace(/\D/g, "");
  const item = "flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold";
  const show = visible && !nearEnd;

  return (
    <div
      role="region" aria-label={t("contactBarLabel")} inert={!show}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-300 lg:hidden",
        show ? "translate-y-0 opacity-100" : "translate-y-full opacity-0",
      )}
    >
      <div className="glass-dark mx-auto flex max-w-md items-center gap-2 !rounded-full p-1.5">
        <a href={`tel:${phone}`} className={cn(item, "bg-white/15 text-white")}>
          <Phone aria-hidden className="size-4" />{t("callNow")}
        </a>
        {wa && (
          <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className={cn(item, "bg-[#087c41] text-white")}>
            <MessageCircle aria-hidden className="size-4" />{t("whatsapp")}
          </a>
        )}
        <Link href="/quote" className={cn(item, "bg-[#c71924] text-white")}>
          <FileText aria-hidden className="size-4" />{t("requestQuote")}
        </Link>
      </div>
    </div>
  );
}
