import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { routing } from "./routing";

// Messages are split per owner: messages/<locale>/<name>.json, each file's top-level keys are namespaces.
function loadMessages(locale: string) {
  const dir = path.join(process.cwd(), "messages", locale);
  const out: Record<string, unknown> = {};
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
    Object.assign(out, JSON.parse(readFileSync(path.join(dir, f), "utf8")));
  }
  return out;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  return { locale, messages: loadMessages(locale) };
});
