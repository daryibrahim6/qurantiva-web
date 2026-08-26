import { Check, X } from "lucide-react";
import { COMPARISON } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Comparison() {
  const comparisonSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Perbandingan Paket Qurantiva",
    itemListElement: COMPARISON.groups.flatMap((group, gi) =>
      group.rows.map((row, ri) => ({
        "@type": "ListItem",
        position: `${gi + 1}.${ri + 1}`,
        name: row.feature,
      })),
    ),
  };

  return (
    <section
      id="comparison"
      aria-labelledby="comparison-heading"
      className="bg-paper py-20 lg:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(comparisonSchema) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2
            id="comparison-heading"
            className="text-3xl font-bold text-accent-900 sm:text-4xl"
          >
            Tabel Keuntungan
          </h2>
          <p className="mt-3 max-w-3xl text-lg text-accent-600">
            Lihat apa yang kamu dapat di setiap paket Qurantiva.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-accent-900/20 bg-surface shadow-sm shadow-accent-900/5">
          <table className="w-full table-fixed">
            <thead>
              <tr className="border-b border-accent-900/20">
                <th
                  scope="col"
                  className="sticky left-0 z-10 w-[40%] border-r border-accent-900/10 bg-surface px-3 py-3 text-left text-sm font-bold text-accent-900 sm:px-4 sm:py-4 sm:text-base"
                >
                  Fitur
                </th>
                {COMPARISON.programs.map((name) => (
                  <th
                    key={name}
                    scope="col"
                    className="w-[20%] px-2 py-3 text-center text-sm font-bold text-accent-900 sm:px-4 sm:py-4 sm:text-base"
                  >
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            {COMPARISON.groups.map((group) => (
              <tbody
                key={group.category}
                className="border-b border-accent-900/10 last:border-0"
              >
                <tr className="group border-t border-accent-900/20 bg-paper">
                  <th
                    colSpan={COMPARISON.programs.length + 1}
                    scope="rowgroup"
                    className="px-3 py-2 text-left text-xs font-bold uppercase tracking-wide text-accent-900 transition-colors group-hover:bg-paper/80 sm:px-4 sm:text-sm"
                  >
                    {group.category}
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <tr
                    key={row.feature}
                    className="group border-b border-accent-900/10 last:border-0 transition-colors hover:bg-paper"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 w-[40%] border-r border-accent-900/10 bg-surface px-3 py-3 text-left text-sm font-medium text-accent-700 transition-colors group-hover:bg-paper break-words sm:px-4 sm:text-base"
                    >
                      {row.feature}
                    </th>
                    {row.values.map((cell, ci) => (
                      <td
                        key={`${row.feature}-${ci}`}
                        className="w-[20%] px-2 py-3 text-center align-top sm:px-4"
                      >
                        <div className="flex flex-col items-center gap-1">
                          {cell.check ? (
                            <>
                              <Check
                                className="size-5 text-primary-500"
                                aria-hidden
                              />
                              <span className="sr-only">Tersedia</span>
                            </>
                          ) : (
                            <>
                              <X
                                className={cn(
                                  "size-5",
                                  cell.note
                                    ? "text-accent-900/60"
                                    : "text-accent-900/30",
                                )}
                                aria-hidden
                              />
                              <span className="sr-only">Tidak tersedia</span>
                            </>
                          )}
                          {cell.note && (
                            <span className="break-words text-[10px] font-medium text-accent-700 sm:text-xs">
                              {cell.note}
                            </span>
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
