import { expect, test } from "@playwright/test";
import path from "node:path";

// Widths required by the project spec. Set SHOTS_DIR to also save full-page screenshots for visual review.
const widths = [320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920, 2560];
const pages = ["", "/about", "/services", "/fleet", "/contact", "/quote"];

test.describe("layout at every required width", () => {
  // The sweep sets its own viewport, so run it once (desktop project) instead of twice.
  test.beforeEach(({ page }, testInfo) => { void page; test.skip(testInfo.project.name !== "desktop"); });
  for (const locale of ["en", "ar"]) {
    for (const w of widths) {
      test(`${locale} @${w}px: no horizontal overflow on key pages`, async ({ page }) => {
        test.setTimeout(240_000);
        await page.setViewportSize({ width: w, height: w < 768 ? 800 : 900 });
        for (const p of pages) {
          await page.goto(`/${locale}${p}`);
          await page.waitForLoadState("networkidle").catch(() => {});
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
          expect(overflow, `${locale}${p} at ${w}px`).toBeLessThanOrEqual(0);
          if (process.env.SHOTS_DIR && (p === "" || p === "/about")) {
            await page.screenshot({ path: path.join(process.env.SHOTS_DIR, `${locale}${p.replace("/", "-") || "-home"}-${w}.png`), fullPage: false });
          }
        }
      });
    }
  }
});
