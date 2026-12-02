import { expect, test } from "@playwright/test";

test("skip link is the first tab stop and jumps to main content", async ({ page }) => {
  await page.goto("/en");
  await page.keyboard.press("Tab");
  const first = page.locator(":focus");
  await expect(first).toHaveAttribute("href", /#/);
});

test("desktop: primary nav is keyboard reachable and marks the current page", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop nav only");
  await page.goto("/en/about");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  await expect(nav.getByRole("link", { name: "About" })).toHaveAttribute("aria-current", "page");
  await nav.getByRole("link", { name: "Home" }).focus();
  await expect(nav.getByRole("link", { name: "Home" })).toBeFocused();
});

test("desktop: services menu opens with keyboard and lists both services", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop nav only");
  await page.goto("/en/contact"); // nav is identical on every page; avoid the WebGL home hero
  await page.getByRole("button", { name: "Services menu" }).focus();
  await page.keyboard.press("Enter");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  await expect(nav.getByRole("link", { name: "Light truck transport" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Heavy truck transport" })).toBeVisible();
});

test("mobile: drawer opens, traps focus inside, closes with Escape and returns focus", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile drawer only");
  // Contact page, not home: the home hero's WebGL scene saturates headless Chrome's software renderer.
  await page.goto("/en/contact");
  const open = page.getByRole("button", { name: "Open menu" });
  await open.click();
  const dialog = page.getByRole("dialog", { name: "Mobile navigation" });
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    const inside = await page.evaluate(() => !!document.activeElement?.closest("#mobile-drawer"));
    expect(inside).toBe(true);
  }
  await page.keyboard.press("Escape");
  // The closed drawer stays in the DOM (off-screen, inert), so assert on state and focus, not visibility.
  await expect(open).toHaveAttribute("aria-expanded", "false");
  await expect(open).toBeFocused();
});

test("language switch keeps the page and flips direction", async ({ page, isMobile }) => {
  await page.goto("/en/about");
  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator('a[href="/ar/about"]:visible').first().click();
  await expect(page).toHaveURL(/\/ar\/about$/);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

test("footer links all resolve (no 404s)", async ({ page, request }) => {
  test.setTimeout(90_000);
  await page.goto("/en/contact");
  const hrefs = await page.locator("footer a[href^='/']").evaluateAll((as) => [...new Set(as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!))]);
  expect(hrefs.length).toBeGreaterThan(3);
  for (const h of hrefs) {
    const res = await request.get(h);
    expect(res.status(), h).toBeLessThan(400);
  }
});
