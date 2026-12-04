import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd, isIndexable, organizationSchema, siteUrl } from "@/components/seo";
import { Montserrat, Roboto, IBM_Plex_Sans_Arabic } from "next/font/google";
import { routing } from "@/i18n/routing";
import { SiteShell } from "@/components/layout/SiteShell";

const display = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display", display: "swap" });
const body = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-body", display: "swap" });
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-arabic", display: "swap", preload: false,
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "home.meta" });
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: t("title"), template: "%s | M.A.K General Transport" },
    description: t("description"),
    robots: isIndexable() ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: { siteName: "M.A.K General Transport", locale: locale === "ar" ? "ar_AE" : "en_AE", type: "website" },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children, params,
}: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${display.variable} ${body.variable} ${arabic.variable}`}>
      <body>
        <JsonLd data={organizationSchema(locale)} />
        <NextIntlClientProvider>
          <SiteShell>{children}</SiteShell>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
