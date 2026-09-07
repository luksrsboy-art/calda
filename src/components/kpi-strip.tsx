import { rangeStatus, targetsFor } from "@/lib/calc";
import type { GelatoType, MixTotals } from "@/lib/types";
import { cn, formatNum } from "@/lib/utils";

export function KpiStrip({
  totals,
  type,
}: {
  totals: MixTotals;
  type: GelatoType;
}) {
  const t = targetsFor(type);
  const cells = [
    { label: "Gord.", value: totals.fat, range: t.fat, unit: "%" },
    { label: "SNG", value: totals.sng, range: t.sng, unit: "%" },
    { label: "Açúc.", value: totals.sugars, range: t.sugars, unit: "%" },
    { label: "Sólidos", value: totals.totalSolids, range: t.totalSolids, unit: "%" },
  ];

  return (
    <div className="grid shrink-0 grid-cols-4 border-b border-border bg-card">
      {cells.map((c) => {
        const st = rangeStatus(c.value, c.range);
        return (
          <div
            key={c.label}
            className="flex flex-col items-center gap-0.5 px-1 py-2.5"
          >
            <span
              className={cn(
                "font-mono text-base font-medium tabular-nums leading-none",
                st === "ok" && "text-ok",
                st === "low" && "text-warn",
                st === "high" && "text-primary",
              )}
            >
              {formatNum(c.value, 1)}
              <span className="text-xs text-muted-foreground">{c.unit}</span>
            </span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              {c.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
