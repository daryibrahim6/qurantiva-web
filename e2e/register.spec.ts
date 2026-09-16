import { test, expect, type Page } from "@playwright/test";

async function isiFormPendaftaran(page: Page) {
  await page.getByLabel("Nama Lengkap").fill("Ahmad Test");
  await page.getByLabel("Nomor WhatsApp/HP").fill("08123456789");
  await page.getByLabel("Tanggal Lahir").fill("2000-01-01");
  await page.getByLabel("Asal Kota").fill("Jakarta");
  await page
    .getByRole("combobox", { name: "Pekerjaan" })
    .selectOption("Pelajar/Mahasiswa");
  await page.getByText("Belum", { exact: true }).click();
  await page.getByRole("button", { name: /Paket Praktis/i }).click();
  await page
    .getByText(/\bPaket I\b/i)
    .first()
    .click();
  await page.getByRole("checkbox").first().check();
}

test.describe("Pendaftaran", () => {
  test("bisa memilih paket dan submit form", async ({ page }) => {
    await page.route("/api/send-email", async (route) => {
      await route.fulfill({ status: 200, body: JSON.stringify({ ok: true }) });
    });
    await page.context().route("**/wa.me/**", async (route) => {
      await route.fulfill({ status: 200, body: "<html>ok</html>" });
    });

    await page.goto("/daftar");
    await page.waitForLoadState("networkidle");

    await isiFormPendaftaran(page);

    const [newPage] = await Promise.all([
      page.waitForEvent("popup"),
      page
        .getByRole("button", { name: /Konfirmasi & Lanjut WhatsApp/i })
        .click(),
    ]);

    await expect(page.getByText(/Pendaftaran Berhasil/i)).toBeVisible({
      timeout: 10000,
    });
    await expect(newPage).toHaveURL(/whatsapp\.com|wa\.me/);
  });

  test("loading muncul saat submit", async ({ page }) => {
    await page.route("/api/send-email", async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      await route.fulfill({ status: 200, body: JSON.stringify({ ok: true }) });
    });
    await page.context().route("**/wa.me/**", async (route) => {
      await route.fulfill({ status: 200, body: "<html>ok</html>" });
    });

    await page.goto("/daftar");
    await page.waitForLoadState("networkidle");

    await isiFormPendaftaran(page);

    const submitButton = page.getByRole("button", {
      name: /Konfirmasi & Lanjut WhatsApp/i,
    });
    await submitButton.click();

    await expect(page.getByText(/Mengirim\.\.\./i)).toBeVisible();
  });
});
