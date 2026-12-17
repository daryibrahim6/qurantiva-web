import { test, expect } from "@playwright/test";

const GTM_ID = "GTM-M6KGW96B";

// Domain Google yang menerima skrip dan hit iklan. Semua dibatalkan di test ini supaya
// uji lokal tidak mengirim page_view atau konversi palsu ke akun Google Ads klien.
const GOOGLE_HOST =
  /(^|\.)(googletagmanager|google|doubleclick|googleadservices|googlesyndication)\.com$/;

test.describe("Google Tag Manager", () => {
  for (const path of ["/", "/daftar"]) {
    test(`kontainer ${GTM_ID} dimuat di ${path}`, async ({ page }) => {
      const permintaanGoogle: string[] = [];
      await page.route(
        (url) => GOOGLE_HOST.test(url.hostname),
        (route) => {
          permintaanGoogle.push(route.request().url());
          return route.abort();
        },
      );

      await page.goto(path);

      await expect
        .poll(() =>
          permintaanGoogle.some((u) =>
            u.startsWith(
              `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`,
            ),
          ),
        )
        .toBe(true);

      // Pemicu "Page View" di GTM bergantung pada event gtm.js dari snippet resmi.
      const events = await page.evaluate(() =>
        (
          (window as unknown as { dataLayer?: Record<string, unknown>[] })
            .dataLayer ?? []
        ).map((e) => e.event),
      );
      expect(events).toContain("gtm.js");
    });
  }
});
