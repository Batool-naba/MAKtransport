import { expect, test } from "@playwright/test";

const locales = ["en", "ar"] as const;
const livePaths = ["", "/about", "/services", "/services/light-truck-transport", "/services/heavy-truck-transport", "/fleet", "/industries", "/safety", "/contact", "/quote", "/privacy", "/terms"];
const hiddenPaths = ["/projects", "/gallery"]; // no approved content yet

for (const locale of locales) {
  for (const path of livePaths) {
    test(`${locale}${path || "/"} renders without page errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const res = await page.goto(`/${locale}${path}`);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();
      expect(errors).toEqual([]);
    });
  }
  for (const path of hiddenPaths) {
    test(`${locale}${path} is not public while it has no approved content`, async ({ page }) => {
      const res = await page.goto(`/${locale}${path}`);
      expect(res?.status()).toBe(404);
    });
  }
}

test("arabic pages are right-to-left, english left-to-right", async ({ page }) => {
  await page.goto("/ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
});

test("navigation does not link to hidden pages", async ({ page }) => {
  await page.goto("/en/contact"); // nav and footer are identical on every page; skip the WebGL home hero
  const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href") ?? ""));
  expect(hrefs.filter((h) => /\/(projects|gallery)(\/|$)/.test(h))).toEqual([]);
});

test("no horizontal overflow on the home page", async ({ page }) => {
  await page.goto("/en");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("quote form shows validation errors when submitted empty", async ({ page }) => {
  await page.goto("/en/quote");
  await page.getByRole("button", { name: /next|continue/i }).first().click();
  await expect(page.locator('[role="alert"], [aria-invalid="true"]').first()).toBeVisible();
});

test("robots.txt and sitemap.xml respond", async ({ request }) => {
  expect((await request.get("/robots.txt")).status()).toBe(200);
  const sm = await request.get("/sitemap.xml");
  expect(sm.status()).toBe(200);
  const body = await sm.text();
  expect(body).not.toContain("/projects");
  expect(body).not.toContain("/gallery");
});

test("home: hero offers quote + fleet buttons, and unverified Coverage block is not shown", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/en");
  const hero = page.locator("section[data-hero]").first();
  await expect(hero.getByRole("link", { name: "Request a Quote" })).toHaveAttribute("href", /\/quote$/);
  await expect(hero.getByRole("link", { name: "Explore Our Fleet" })).toHaveAttribute("href", /\/fleet$/);
  await expect(page.locator("#coverage-title")).toHaveCount(0);
});

test("industries page has no public 'proposed' labels; services link to the fleet page", async ({ page }) => {
  await page.goto("/en/industries");
  await expect(page.getByText(/proposed use case/i)).toHaveCount(0);
  await page.goto("/en/services/light-truck-transport");
  await expect(page.getByRole("link", { name: "See our fleet categories" })).toHaveAttribute("href", /\/fleet$/);
});

test("about page: 'Who we are' is not repeated as its own eyebrow", async ({ page }) => {
  await page.goto("/en/about");
  await expect(page.getByText("Who we are", { exact: true })).toHaveCount(1);
});
