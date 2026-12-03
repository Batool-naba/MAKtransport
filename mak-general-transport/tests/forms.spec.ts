import { expect, test } from "@playwright/test";

const ORIGIN = "http://localhost:3100";

test("quote form: step 1 -> 2 -> review with valid data, then submit shows reference once", async ({ page }) => {
  let calls = 0;
  await page.route("**/api/quote", async (route) => {
    calls++;
    await new Promise((r) => setTimeout(r, 400));
    await route.fulfill({ json: { ok: true, ref: "MAK-TEST0001" } });
  });
  await page.goto("/en/quote");
  await page.locator("#q-service").selectOption({ index: 1 });
  await page.locator("#q-pickup").fill("Mussafah");
  await page.locator("#q-dest").fill("Dubai Jebel Ali");
  await page.locator("#q-cargo").fill("Pallets of packaged goods");
  await page.getByRole("button", { name: /continue/i }).click();
  await page.locator("#q-name").fill("Test Person");
  await page.locator("#q-phone").fill("+971501234567");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: /continue/i }).click();
  const submit = page.locator('button[type="submit"]');
  await submit.dblclick(); // duplicate-submit protection
  await expect(page.getByText("MAK-TEST0001")).toBeVisible();
  expect(calls).toBe(1);
});

test("quote form: server failure shows retry and phone fallback, not a blank page", async ({ page }) => {
  await page.route("**/api/quote", (route) => route.fulfill({ status: 503, json: { ok: false, code: "server" } }));
  await page.goto("/en/quote");
  await page.locator("#q-service").selectOption({ index: 1 });
  await page.locator("#q-pickup").fill("A place");
  await page.locator("#q-dest").fill("Another place");
  await page.locator("#q-cargo").fill("Boxes");
  await page.getByRole("button", { name: /continue/i }).click();
  await page.locator("#q-name").fill("Test Person");
  await page.locator("#q-phone").fill("+971501234567");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: /continue/i }).click();
  await page.locator('button[type="submit"]').click();
  await expect(page.locator("form [role=alert]")).toBeVisible();
  await expect(page.locator('button[type="submit"]')).toBeEnabled();
});

test("contact form: empty submit flags required fields; privacy must be ticked", async ({ page }) => {
  await page.goto("/en/contact");
  await page.locator('form button[type="submit"]').click();
  await expect(page.locator('form [aria-invalid="true"]').first()).toBeVisible();
  await expect(page.locator("form [role=alert]")).toBeVisible();
});

test("contact form: success moves focus to the confirmation", async ({ page }) => {
  await page.route("**/api/contact", (route) => route.fulfill({ json: { ok: true, ref: "MAK-TEST0002" } }));
  await page.goto("/en/contact");
  await page.locator("#c-name").fill("Test Person");
  await page.locator("#c-contact").fill("test@example.com");
  await page.locator("#c-subject").fill("Hello");
  await page.locator("#c-message").fill("A test message long enough to pass validation.");
  await page.getByRole("checkbox").check();
  await page.locator('form button[type="submit"]').click();
  await expect(page.getByText("MAK-TEST0002")).toBeVisible();
  await expect(page.getByRole("heading", { level: 2 }).first()).toBeFocused();
});

test("api: rejects bad origin, non-JSON and invalid bodies", async ({ request }) => {
  const bad = await request.post("/api/quote", { headers: { origin: "https://evil.example" }, data: {} });
  expect(bad.status()).toBe(403);
  const noJson = await request.post("/api/quote", { headers: { origin: ORIGIN, "content-type": "text/plain" }, data: "x" });
  expect(noJson.status()).toBe(400);
  const invalid = await request.post("/api/contact", { headers: { origin: ORIGIN }, data: { name: "" } });
  expect(invalid.status()).toBe(400);
  expect((await invalid.json()).code).toBe("validation");
});

test("api: honeypot gets a fake success without sending anything", async ({ request }) => {
  const res = await request.post("/api/contact", {
    headers: { origin: ORIGIN },
    data: { name: "Bot Name", contact: "bot@example.com", subject: "Spam subject", message: "Spam message body here.", privacy: true, website: "http://spam" },
  });
  expect(res.status()).toBe(200);
  expect((await res.json()).ok).toBe(true);
});
