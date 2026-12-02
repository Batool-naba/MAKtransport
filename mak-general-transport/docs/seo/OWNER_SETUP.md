# Owner setup (needs your accounts; nothing here can be done from code)

## Already done (per CHANGE_TRACKER, 2 Dec 2026)
- Search Console domain property verified by DNS TXT; sitemap `https://www.makgeneraltransport.com/sitemap.xml` accepted (24 URLs); `/en` indexing requested.
- Vercel `SITE_URL=https://www.makgeneraltransport.com` and redeployed (sitemap now uses www URLs).

## To do
1. **Deploy this branch** only after you approve it (the metadata, hreflang, H1 and canonical fixes are not live yet).
2. **Search Console:** after deploy, URL Inspection -> Request indexing for `/ar`, `/en/services`, `/en/services/heavy-truck-transport`, `/en/services/light-truck-transport`, `/en/quote`, `/en/contact` and the Arabic equivalents. Re-submit the sitemap. Check Pages and Performance weekly.
3. **Google Business Profile:** claim/verify the real business. Category "Trucking company". Use the exact name, phone and website `https://www.makgeneraltransport.com`. If there is no public office, set it as a service-area business and hide the address. Ask real customers for reviews; never buy or fake them.
4. **Google Analytics 4:** create a property, send me the measurement ID (`G-...`) and the consent decision. Planned events: `quote_start`, `generate_lead` (only after a confirmed successful submission), `contact_success`, `click_to_call`, `click_whatsapp`, `click_email`. No personal form data will be sent.
5. **Keyword Planner:** export the UAE/Abu Dhabi keyword ideas as CSV and give it to me; I will fill `docs/seo/KEYWORDS.csv` (volume/difficulty stay empty until then).
6. **Provide** the facts in `BUSINESS_FACTS_REQUIRED.md`, real photos and the logo.
7. **Turnstile:** both `makgeneraltransport.com` and `www.makgeneraltransport.com` must be in the widget hostname list.
8. **Optional:** Bing Webmaster Tools (import from Search Console), relevant UAE directory listings, social profiles with the same name/phone/website.

Expect weeks, not days, for indexing and ranking changes. No ranking or traffic is promised.
