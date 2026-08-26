import { test, expect } from "@playwright/test";

const MOBILE_VIEWPORTS = [
  { width: 360, height: 800, name: "Galaxy S9+" },
  { width: 375, height: 812, name: "iPhone SE" },
  { width: 412, height: 915, name: "Pixel 5" },
];

for (const vp of MOBILE_VIEWPORTS) {
  test(`no horizontal body overflow on homepage at ${vp.width}x${vp.height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth - window.innerWidth;
    });

    expect(overflow, `body overflow should be 0, got ${overflow}`).toBe(0);
  });

  test(`no horizontal body overflow on /daftar at ${vp.width}x${vp.height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/daftar");
    await page.waitForLoadState("networkidle");

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth - window.innerWidth;
    });

    expect(overflow, `body overflow should be 0, got ${overflow}`).toBe(0);
  });
}
