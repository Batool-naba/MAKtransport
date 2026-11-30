/**
 * Content gating. `published: false` items are hidden in production and shown in development
 * with a dev-only "Pending client approval" badge. `approved: false` (where present) marks a
 * proposed item that may be shown only with a "proposed" label.
 */
export const isDev = process.env.NODE_ENV !== "production";

export type Gated = { published: boolean };

export function visible<T extends Gated>(items: readonly T[]): T[] {
  return items.filter((i) => i.published || isDev);
}
export function publishedOnly<T extends Gated>(items: readonly T[]): T[] {
  return items.filter((i) => i.published);
}
export const isPending = (i: Gated) => !i.published;

/** Client-provided bilingual text (projects/gallery). */
export type Localized = { en: string; ar: string };
