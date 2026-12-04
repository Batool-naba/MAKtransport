import { expect, test } from "@playwright/test";

// Motion layer: parallax and staggered reveals must work on desktop and stay off for reduced motion and phones.
const noWebGL = () => {
  const o = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, t: string, ...r: unknown[]) {
    return /webgl/i.test(t) ? null : (o as (...a: unknown[]) => unknown).call(this, t, ...r);
  } as never;
};

test("desktop: scrolling moves parallax layers and service cards reveal", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop-only behaviour");
  await page.addInitScript(noWebGL); // keeps the run light; motion code is independent of WebGL
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/en");
  const layer = page.locator("section[data-hero] .blob-green").first();
  const before = await layer.evaluate((el) => getComputedStyle(el).transform);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(800);
  const after = await layer.evaluate((el) => getComputedStyle(el).transform);
  expect(after).not.toBe(before);

  const cards = page.locator("#services, section[aria-labelledby='services-title']").first().locator("ul > li");
  await cards.first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  const n = await cards.count();
  expect(n).toBeGreaterThan(0);
  for (let i = 0; i < n; i++) await expect(cards.nth(i)).toHaveCSS("opacity", "1");
  expect(errors).toEqual([]);
});

test("reduced motion: layers stay still and cards are visible immediately", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(noWebGL);
  await page.goto("/en");
  const layer = page.locator("section[data-hero] .blob-green").first();
  const before = await layer.evaluate((el) => getComputedStyle(el).transform);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(600);
  expect(await layer.evaluate((el) => getComputedStyle(el).transform)).toBe(before);
  const cards = page.locator("section[aria-labelledby='services-title'] ul > li");
  for (let i = 0; i < (await cards.count()); i++) await expect(cards.nth(i)).toHaveCSS("opacity", "1");
});

test("mobile: no scroll parallax transform on hero layers", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile-only behaviour");
  await page.addInitScript(noWebGL);
  await page.goto("/en");
  const t = await page.locator("section[data-hero] .blob-green").first().evaluate((el) => getComputedStyle(el).transform);
  expect(["none", "matrix(1, 0, 0, 1, 0, 0)"]).toContain(t);
});
