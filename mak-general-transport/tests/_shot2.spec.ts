import { test } from "@playwright/test";
const dir = process.env.SHOTS_DIR!;
const pages: [string, string][] = [["about", "/about"], ["services", "/services"], ["service-light", "/services/light-truck-transport"], ["industries", "/industries"], ["safety", "/safety"], ["fleet", "/fleet"]];
for (const [name, path] of pages) for (const [loc, w, h] of [["en", 1280, 900], ["ar", 390, 800]] as const) {
  test(`shot ${loc} ${name}`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: w, height: h });
    await page.goto(`/${loc}${path}`);
    await page.waitForTimeout(1500);
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += 500) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(100); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${dir}/p4-${loc}-${name}.png`, fullPage: true });
  });
}
