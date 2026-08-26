import { Check, X } from "lucide-react";
import { COMPARISON } from "@/lib/constants";
import { cn } from "@/lib/utils";

type ComparisonCell = {
  check: boolean;
  note?: string;
};

function ValueBadge({
  cell,
  compact,
}: {
  cell: ComparisonCell;
  compact?: boolean;
}) {
  return (
    <div
      className={cn("flex items-center", compact ? "flex-col gap-1" : "gap-2")}
    >
      {cell.check ? (
        <div className="flex size-6 items-center justify-center rounded-full bg-primary-500 text-accent-900 shadow-sm shadow-primary-500/20">
          <Check size={14} strokeWidth={3} aria-hidden />
        </div>
      ) : (
        <div className="flex size-6 items-center justify-center rounded-full bg-error-500 text-surface shadow-sm">
          <X size={14} strokeWidth={3} aria-hidden />
        </div>
      )}
      <span
        className={cn(
          "break-words font-bold leading-tight",
          compact
            ? "max-w-full text-center text-[10px] sm:text-sm"
            : "max-w-[10rem] text-xs sm:text-sm",
          cell.check || cell.note ? "text-accent-900" : "text-error-600",
        )}
      >
        {cell.note ?? (cell.check ? "Ya" : "Tidak")}
      </span>
    </div>
  );
}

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

        {/* Mobile: card list */}
        <div className="space-y-8 sm:hidden">
          {COMPARISON.groups.map((group) => (
            <div key={group.category}>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-accent-900">
                {group.category}
              </h3>
              <div className="space-y-3">
                {group.rows.map((row) => (
                  <div
                    key={row.feature}
                    className="rounded-2xl border border-accent-900/10 bg-surface p-4 shadow-sm shadow-accent-900/5"
                  >
                    <h4 className="text-base font-bold text-accent-900">
                      {row.feature}
                    </h4>
                    <div className="mt-3 divide-y divide-accent-900/10">
                      {row.values.map((cell, ci) => (
                        <div
                          key={ci}
                          className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0"
                        >
                          <span className="text-sm font-medium text-accent-700">
                            {COMPARISON.programs[ci]}
                          </span>
                          <ValueBadge cell={cell} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: table */}
        <div className="hidden sm:block overflow-x-auto rounded-2xl border border-accent-900/20 bg-surface shadow-sm shadow-accent-900/5">
          <table className="w-full table-fixed">
            <thead>
              <tr className="border-b border-accent-900/20">
                <th
                  scope="col"
                  className="sticky left-0 z-10 w-[40%] border-r border-accent-900/10 bg-surface px-4 py-4 text-left text-base font-bold text-accent-900"
                >
                  Fitur
                </th>
                {COMPARISON.programs.map((name) => (
                  <th
                    key={name}
                    scope="col"
                    className="w-[20%] px-4 py-4 text-center text-base font-bold text-accent-900"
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
                    className="px-4 py-2 text-left text-sm font-bold uppercase tracking-wide text-accent-900 transition-colors group-hover:bg-paper/80"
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
                      className="sticky left-0 z-10 w-[40%] border-r border-accent-900/10 bg-surface px-4 py-3 text-left text-base font-medium text-accent-700 transition-colors group-hover:bg-paper"
                    >
                      {row.feature}
                    </th>
                    {row.values.map((cell, ci) => (
                      <td
                        key={`${row.feature}-${ci}`}
                        className="w-[20%] px-4 py-3 text-center align-top"
                      >
                        <ValueBadge cell={cell} compact />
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
