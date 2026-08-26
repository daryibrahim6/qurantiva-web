"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CheckCircle2,
  Loader2,
  AlertCircle,
  Check,
  Shield,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  PEKERJAAN_OPTIONS,
  PAKET_OPTIONS,
  PRICING,
  CONTACTS,
} from "@/lib/constants";
import { buildWaLink, cn, getPackageFullValue } from "@/lib/utils";
import { trackEvent } from "@/lib/pixel";

const pernahDaftarOptions = ["Sudah", "Belum"] as const;

const schema = z.object({
  nama: z
    .string({ message: "Nama lengkap minimal 3 karakter" })
    .min(3, "Nama lengkap minimal 3 karakter"),
  whatsapp: z
    .string({ message: "Nomor WhatsApp tidak valid" })
    .min(8, "Nomor WhatsApp tidak valid")
    .regex(/^[0-9+\-\s]+$/, "Format nomor tidak valid"),
  tanggalLahir: z
    .string({ message: "Tanggal lahir wajib diisi" })
    .min(1, "Tanggal lahir wajib diisi"),
  pekerjaan: z
    .string({ message: "Pekerjaan wajib dipilih" })
    .min(1, "Pekerjaan wajib dipilih"),
  asalKota: z
    .string({ message: "Asal kota wajib diisi" })
    .min(2, "Asal kota wajib diisi"),
  pernahMendaftar: z.enum(["Sudah", "Belum"], {
    message: "Pilih salah satu opsi",
  }),
  paket: z
    .string({ message: "Paket wajib dipilih" })
    .min(1, "Paket wajib dipilih"),
  persetujuan: z
    .boolean()
    .refine((v) => v === true, "Anda harus menyetujui kebijakan privasi"),
});

type FormData = z.infer<typeof schema>;

type TierOption = {
  name: string;
  price: string;
  period: string;
  meetings: string;
  duration: string;
  circle: string;
  fullValue: string;
};

type CategoryWithOptions = {
  name: string;
  formTitle: string;
  duration: string;
  tagline: string;
  formImage: string;
  features: string[];
  isSingle: boolean;
  tiers: TierOption[];
};

const packageCategories: CategoryWithOptions[] = PRICING.map((cat) => {
  const isSingle = cat.tiers.length === 1;

  return {
    name: cat.category,
    formTitle: (cat as { formTitle?: string }).formTitle ?? cat.category,
    duration: cat.duration,
    tagline: (cat as { tagline?: string }).tagline ?? "",
    formImage: (cat as { formImage?: string }).formImage ?? "",
    features: cat.features.slice(0, 4).map((f) => f.text),
    isSingle,
    tiers: cat.tiers.map((tier) => ({
      ...tier,
      fullValue: getPackageFullValue(cat.category, tier.name),
    })),
  };
});

function getCategoryByPackage(packageValue: string | null): string | null {
  if (!packageValue) return null;
  for (const cat of packageCategories) {
    const match = cat.tiers.find((t) => t.fullValue === packageValue);
    if (match) return cat.name;
  }
  return null;
}

export function RegistrationForm() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const searchParams = useSearchParams();

  const {
    register,
    handleSubmit,
    setValue,
    setFocus,
    control,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const paketValue = useWatch({ control, name: "paket" });
  const pernahMendaftar = useWatch({ control, name: "pernahMendaftar" });

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);

  const derivedCategory = useMemo(
    () => getCategoryByPackage(paketValue ?? ""),
    [paketValue],
  );
  const selectedCategory = activeCategory ?? derivedCategory;

  useEffect(() => {
    const paketParam = searchParams.get("paket");
    if (paketParam) {
      const matched = PAKET_OPTIONS.find((p) =>
        p.toLowerCase().includes(paketParam.toLowerCase()),
      );
      if (matched) {
        setValue("paket", matched);
      }
    }
  }, [searchParams, setValue]);

  useEffect(() => {
    const firstError = Object.keys(errors)[0] as keyof FormData | undefined;
    if (firstError) {
      setFocus(firstError);
    }
  }, [errors, setFocus]);

  const pekerjaanSelectOptions = PEKERJAAN_OPTIONS.map((p) => ({
    value: p,
    label: p,
  }));

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Gagal mengirim data");
      }

      const waMessage = `Assalamu'alaikum Admin. Saya mau konfirmasi pemesanan paket mengaji yang baru saja saya pilih. Mohon panduan untuk metode pembayaran dan konfirmasi jadwal belajarnya ya. Terima kasih.

Nama: ${data.nama}
WhatsApp: ${data.whatsapp}
Pernah Mendaftar: ${data.pernahMendaftar}
Paket: ${data.paket}`;

      const waLink = buildWaLink(CONTACTS.waPrimary, waMessage);
      window.open(waLink, "_blank");
      trackEvent("Lead", {
        content_name: data.paket,
        content_category: "Pendaftaran",
      });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Terjadi kesalahan");
    }
  };

  if (status === "success") {
    return (
      <div className="dot-pattern flex flex-col items-center rounded-2xl border border-accent-900/15 bg-white py-8 text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-primary-500">
          <CheckCircle2 className="size-8 text-surface" />
        </div>
        <h3 className="mb-2 text-xl font-bold text-accent-900">
          Pendaftaran Berhasil!
        </h3>
        <p className="mb-6 max-w-md text-accent-900/70">
          Data Anda telah terkirim. Kami juga telah membuka WhatsApp untuk
          konfirmasi pendaftaran. Jika WhatsApp tidak terbuka otomatis, silakan
          hubungi kami langsung.
        </p>
        <Button onClick={() => setStatus("idle")} variant="outline">
          Daftar Lagi
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <fieldset className="dot-pattern flex flex-col gap-4 rounded-2xl border border-accent-900/15 bg-white p-5">
          <legend className="text-base font-bold text-accent-900">
            Data Pribadi
          </legend>
          <div className="flex flex-col gap-4">
            <Input
              id="nama"
              label="Nama Lengkap"
              placeholder="Contoh: Ahmad Fauzi"
              autoComplete="name"
              error={errors.nama?.message}
              {...register("nama")}
            />

            <Input
              id="whatsapp"
              label="Nomor WhatsApp/HP"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              pattern="[0-9+\-\s]*"
              placeholder="Contoh: 08123456789"
              error={errors.whatsapp?.message}
              {...register("whatsapp")}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="tanggalLahir"
                label="Tanggal Lahir"
                type="date"
                autoComplete="bday"
                max={today}
                error={errors.tanggalLahir?.message}
                {...register("tanggalLahir")}
              />

              <Input
                id="asalKota"
                label="Asal Kota"
                autoComplete="address-level2"
                placeholder="Contoh: Jakarta Selatan"
                error={errors.asalKota?.message}
                {...register("asalKota")}
              />
            </div>

            <Select
              id="pekerjaan"
              label="Pekerjaan"
              placeholder="Pilih pekerjaan"
              options={pekerjaanSelectOptions}
              error={errors.pekerjaan?.message}
              {...register("pekerjaan")}
            />

            <fieldset className="flex flex-col gap-3 rounded-2xl border border-accent-900/15 bg-white p-4">
              <legend className="text-sm font-bold text-accent-900">
                Apakah Anda sudah pernah mendaftar sebelumnya?
              </legend>
              <div className="flex rounded-full border-2 border-accent-900 bg-white p-1">
                {pernahDaftarOptions.map((opt) => (
                  <label
                    key={opt}
                    className={cn(
                      "flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all",
                      pernahMendaftar === opt
                        ? "bg-accent-900 text-surface"
                        : "text-accent-900 hover:bg-paper",
                    )}
                  >
                    <input
                      type="radio"
                      value={opt}
                      {...register("pernahMendaftar")}
                      className="sr-only"
                    />
                    {pernahMendaftar === opt && (
                      <Check className="size-4 text-surface" />
                    )}
                    {opt}
                  </label>
                ))}
              </div>
              {errors.pernahMendaftar && (
                <p className="text-sm font-medium text-error-600" role="alert">
                  {errors.pernahMendaftar.message}
                </p>
              )}
            </fieldset>
          </div>

          <div
            className="rounded-2xl border border-primary-500/30 bg-accent-900 p-5"
            role="region"
            aria-label="Kebijakan Privasi Qurantiva"
          >
            <div className="mb-3 flex items-center gap-2">
              <Shield className="size-5 text-primary-500" />
              <h2 className="text-lg font-bold text-surface">
                Kebijakan Privasi Qurantiva
              </h2>
            </div>
            <p className="mb-3 text-sm leading-relaxed text-surface/80">
              Kami berkomitmen melindungi privasi dan data pribadi setiap
              santri.
            </p>
            <ul className="flex flex-col gap-2 text-sm text-surface/90">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-primary-500" />
                <span>
                  <strong className="text-surface">Data dikumpulkan:</strong>{" "}
                  Nama, WhatsApp, Tanggal Lahir, Pekerjaan, Asal Kota, Riwayat
                  Pendaftaran, dan Paket.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-primary-500" />
                <span>
                  <strong className="text-surface">Penggunaan:</strong>{" "}
                  Follow-up, pendataan santri, dan optimasi layanan.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-primary-500" />
                <span>
                  <strong className="text-surface">Perlindungan:</strong> Kami
                  tidak menjual, menyewakan, atau membocorkan data.
                </span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <label className="flex items-start gap-3 text-sm text-accent-900">
              <input
                id="persetujuan"
                type="checkbox"
                aria-invalid={errors.persetujuan ? "true" : undefined}
                aria-describedby={
                  errors.persetujuan ? "persetujuan-error" : undefined
                }
                {...register("persetujuan")}
                className="mt-1 size-4 rounded border-accent-900 text-primary-500 focus:ring-primary-500"
              />
              <span>
                Saya menyetujui kebijakan privasi Qurantiva dan data saya akan
                digunakan untuk proses pendaftaran.
              </span>
            </label>
            {errors.persetujuan && (
              <p
                id="persetujuan-error"
                className="text-sm font-medium text-error-600"
                role="alert"
              >
                {errors.persetujuan.message}
              </p>
            )}
          </div>
        </fieldset>

        <fieldset className="dot-pattern flex flex-col gap-4 rounded-2xl border border-accent-900/15 bg-white p-5">
          <legend className="text-base font-bold text-accent-900">
            Pilihan Paket
          </legend>

          <div className="grid grid-cols-1 gap-4">
            {packageCategories.map((cat) => {
              const isSelected = selectedCategory === cat.name;

              return (
                <div
                  key={cat.name}
                  className={cn(
                    "group overflow-hidden rounded-2xl border-2 transition-all duration-300",
                    isSelected
                      ? "border-primary-500 bg-gradient-to-br from-primary-500 to-surface shadow-lg shadow-primary-500/15"
                      : "dot-pattern border-accent-900/15 bg-white hover:shadow-md",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (isSelected) {
                        setActiveCategory(null);
                        setValue("paket", "");
                      } else {
                        setActiveCategory(cat.name);
                        if (cat.isSingle) {
                          setValue("paket", cat.tiers[0].fullValue);
                        } else if (
                          getCategoryByPackage(paketValue ?? "") !== cat.name
                        ) {
                          setValue("paket", "");
                        }
                      }
                    }}
                    aria-pressed={isSelected}
                    className="flex h-full w-full flex-col items-start text-left sm:flex-row"
                  >
                    <div className="flex min-w-0 flex-1 flex-col justify-start p-4 sm:p-5">
                      <div className="mb-2 flex min-w-0 items-center gap-2">
                        <span className="text-base font-bold text-accent-900 sm:whitespace-nowrap sm:text-lg">
                          {cat.formTitle}
                        </span>
                        <span className="h-px min-w-0 flex-1 bg-accent-900/15"></span>
                        <span
                          className={cn(
                            "shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider",
                            isSelected
                              ? "bg-white text-accent-900"
                              : "bg-primary-500 text-accent-900",
                          )}
                        >
                          {cat.duration}
                        </span>
                      </div>

                      <p className="text-xs font-medium text-accent-900/70">
                        Solusi Ngaji
                      </p>
                      <p className="break-words text-xl font-bold leading-tight text-accent-900 sm:text-2xl">
                        {cat.tagline}
                      </p>

                      <ul className="mt-3 flex flex-col gap-1">
                        {cat.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-1.5 text-sm text-accent-900"
                          >
                            <Check
                              className={cn(
                                "mt-0.5 size-4 shrink-0",
                                isSelected
                                  ? "text-accent-900"
                                  : "text-primary-500",
                              )}
                            />
                            <span className="break-words">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative h-44 w-full shrink-0 self-end overflow-hidden sm:h-60 sm:w-48">
                      {isSelected ? (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="h-32 w-32 rounded-full border-2 border-dashed border-accent-900/30 sm:h-44 sm:w-44" />
                        </div>
                      ) : (
                        <div className="dot-circle" />
                      )}
                      {cat.formImage && (
                        <Image
                          src={cat.formImage}
                          alt={cat.name}
                          fill
                          className="object-cover object-bottom"
                          sizes="(max-width: 640px) 100vw, 240px"
                        />
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {selectedCategory && (
            <div className="dot-pattern rounded-2xl border border-accent-900/15 bg-white p-4">
              {(() => {
                const selectedCat = packageCategories.find(
                  (c) => c.name === selectedCategory,
                );
                return (
                  <>
                    <p className="mb-3 text-sm font-bold text-accent-900">
                      Pilihan {selectedCat?.formTitle ?? selectedCategory}
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {selectedCat?.tiers.map((tier) => {
                        const selected = paketValue === tier.fullValue;

                        return (
                          <label
                            key={tier.fullValue}
                            className={cn(
                              "dot-pattern group relative flex cursor-pointer flex-col rounded-2xl border-2 p-4 transition-all",
                              selected
                                ? "border-primary-500 bg-gradient-to-br from-primary-500 to-surface shadow-lg shadow-primary-500/15"
                                : "border-accent-900/15 bg-white hover:shadow-md",
                            )}
                          >
                            <input
                              type="radio"
                              value={tier.fullValue}
                              {...register("paket")}
                              className="sr-only"
                            />
                            <div className="flex items-start justify-between gap-2">
                              <span
                                className={cn(
                                  "inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                                  selected
                                    ? "bg-white text-accent-900"
                                    : "bg-accent-900 text-surface",
                                )}
                              >
                                {tier.name}
                              </span>
                              {selected && (
                                <div className="flex size-5 items-center justify-center rounded-full bg-white">
                                  <Check className="size-3 text-accent-900" />
                                </div>
                              )}
                            </div>

                            <div className="mt-2">
                              <p
                                className={cn(
                                  "text-lg font-bold leading-tight",
                                  selected
                                    ? "text-accent-900"
                                    : "text-primary-500",
                                )}
                              >
                                {tier.price}
                              </p>
                              <p
                                className={cn(
                                  "text-xs font-medium",
                                  selected
                                    ? "text-accent-900/80"
                                    : "text-accent-900",
                                )}
                              >
                                {tier.period}
                              </p>
                            </div>

                            <p
                              className={cn(
                                "mt-1 break-words text-sm font-medium",
                                selected
                                  ? "text-accent-900/80"
                                  : "text-accent-900/70",
                              )}
                            >
                              {tier.meetings} · {tier.duration}
                            </p>
                            {tier.circle && (
                              <p
                                className={cn(
                                  "mt-1 break-words text-xs font-medium",
                                  selected
                                    ? "text-accent-900/80"
                                    : "text-accent-900/70",
                                )}
                              >
                                {tier.circle}
                              </p>
                            )}
                          </label>
                        );
                      })}
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {paketValue && (
            <div
              className="dot-pattern mt-3 rounded-2xl border border-primary-500/30 bg-paper p-4"
              role="status"
              aria-live="polite"
            >
              <p className="text-sm font-medium text-accent-900/70">
                Paket terpilih:
              </p>
              <p className="break-words text-lg font-bold text-accent-900">
                {paketValue}
              </p>
            </div>
          )}

          {errors.paket && (
            <p className="mt-2 text-sm font-medium text-error-600" role="alert">
              {errors.paket.message}
            </p>
          )}
        </fieldset>
      </div>

      {status === "error" && (
        <div className="dot-pattern flex items-center gap-2 rounded-xl border border-error-500 bg-error-500/10 p-3 text-sm font-medium text-error-600">
          <AlertCircle className="size-4 shrink-0 text-error-600" />
          {errorMessage}
        </div>
      )}

      <Button
        type="submit"
        disabled={status === "loading"}
        size="lg"
        className="w-full"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="size-5 animate-spin" />
            Mengirim...
          </>
        ) : (
          "Konfirmasi & Lanjut WhatsApp"
        )}
      </Button>

      <p className="text-center text-xs text-accent-900/70">
        Data akan dikirim ke tim Qurantiva, lalu Anda langsung diarahkan ke
        WhatsApp untuk konfirmasi pendaftaran.
      </p>
    </form>
  );
}
