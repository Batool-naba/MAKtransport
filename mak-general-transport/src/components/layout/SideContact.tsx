"use client";
import { useTranslations } from "next-intl";
import { company } from "@/data/company";
import { whatsappNumber } from "@/lib/whatsapp";

// Official WhatsApp and Gmail glyphs (Simple Icons, CC0). Brand colours: WhatsApp #25D366, Gmail #EA4335.
const WA_PATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";
const GMAIL_PATH = "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z";

/** Fixed side shortcuts. Targets come only from `company` data, so a visitor can never message the wrong person. */
export function SideContact() {
  const t = useTranslations("common");
  const wa = whatsappNumber();
  const mail = company.emails[1] ?? company.emails[0];
  // Edge tabs: glued to the screen edge (right in LTR, left in RTL) so they sit in the margin, not on top of page content.
  const item =
    "grid h-12 w-10 place-items-center rounded-s-2xl shadow-[-4px_6px_18px_rgba(0,0,0,.28)] transition-[width] duration-200 hover:w-12 " +
    "focus-visible:w-12 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-hiviz-400";
  return (
    <nav
      aria-label={t("sideContactLabel")}
      className="fixed end-0 top-1/2 z-[var(--z-floating)] flex -translate-y-1/2 flex-col items-end gap-2"
    >
      {wa && (
        <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" aria-label={t("whatsapp")} title={t("whatsapp")}
          className={`${item} bg-[#25D366]`}>
          <svg aria-hidden viewBox="0 0 24 24" className="size-6 fill-white"><path d={WA_PATH} /></svg>
        </a>
      )}
      {mail && (
        <a href={`mailto:${mail}`} aria-label={`${t("emailUs")}: ${mail}`} title={mail}
          className={`${item} bg-white ring-1 ring-black/10`}>
          <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-[#EA4335]"><path d={GMAIL_PATH} /></svg>
        </a>
      )}
    </nav>
  );
}
