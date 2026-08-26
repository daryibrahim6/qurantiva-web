import { describe, it, expect } from "vitest";
import { buildWaLink, getPackageFullValue } from "./utils";

describe("buildWaLink", () => {
  it("membersihkan nomor dan meng-encode pesan", () => {
    const url = buildWaLink("+62 812 3456 7890", "Halo Qurantiva");
    expect(url).toBe("https://wa.me/6281234567890?text=Halo%20Qurantiva");
  });
});

describe("getPackageFullValue", () => {
  it("menemukan nilai paket privat 30 menit", () => {
    const value = getPackageFullValue("Paket Privat 30 Menit", "Paket I");
    expect(value).toContain("Paket I (4 Sesi)");
    expect(value).toContain("Rp180.000");
  });

  it("menemukan nilai kelas starter", () => {
    const value = getPackageFullValue("Kelas Starter", "Kelas Starter");
    expect(value).toContain("Kelas Starter");
    expect(value).toContain("Rp25.000");
  });
});
