import type { MixResult } from "@/lib/types";
import { formatNum } from "@/lib/utils";

const COLS = [
  { key: "pct", label: "%" },
  { key: "fat", label: "Gord" },
  { key: "sng", label: "SNG" },
  { key: "sugars", label: "Açúc" },
  { key: "lactose", label: "Lact" },
  { key: "protein", label: "Prot" },
  { key: "pac", label: "PAC" },
  { key: "pod", label: "POD" },
] as const;

export function ContribTable({ result }: { result: MixResult }) {
  return (
    <div className="flex flex-col">
      <p className="px-4 pb-2 pt-3 text-sm text-muted-foreground">
        % da calda × composição de cada insumo.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="sticky left-0 bg-background px-4 py-2 font-medium">
                Insumo
              </th>
              <th className="px-2 py-2 text-right font-medium">kg</th>
              {COLS.map((c) => (
                <th key={c.key} className="px-2 py-2 text-right font-medium">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {result.lines.map((line) => (
              <tr key={line.lineId} className="border-t border-border/70">
                <td className="sticky left-0 bg-background px-4 py-2.5 font-medium">
                  {line.name}
                </td>
                <td className="px-2 py-2.5 text-right font-mono tabular-nums">
                  {formatNum(line.qty, 2)}
                </td>
                {COLS.map((c) => (
                  <td
                    key={c.key}
                    className="px-2 py-2.5 text-right font-mono tabular-nums text-muted-foreground"
                  >
                    {formatNum(line[c.key], 2)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-foreground/20">
              <td className="sticky left-0 bg-background px-4 py-3 font-semibold">
                Total
              </td>
              <td className="px-2 py-3 text-right font-mono font-semibold tabular-nums">
                {formatNum(result.totals.totalQty, 2)}
              </td>
              <td className="px-2 py-3 text-right font-mono font-semibold tabular-nums">
                {formatNum(100, 2)}
              </td>
              <td className="px-2 py-3 text-right font-mono font-semibold tabular-nums">
                {formatNum(result.totals.fat, 2)}
              </td>
              <td className="px-2 py-3 text-right font-mono font-semibold tabular-nums">
                {formatNum(result.totals.sng, 2)}
              </td>
              <td className="px-2 py-3 text-right font-mono font-semibold tabular-nums">
                {formatNum(result.totals.sugars, 2)}
              </td>
              <td className="px-2 py-3 text-right font-mono font-semibold tabular-nums">
                {formatNum(result.totals.lactose, 2)}
              </td>
              <td className="px-2 py-3 text-right font-mono font-semibold tabular-nums">
                {formatNum(result.totals.protein, 2)}
              </td>
              <td className="px-2 py-3 text-right font-mono font-semibold tabular-nums">
                {formatNum(result.totals.pac, 2)}
              </td>
              <td className="px-2 py-3 text-right font-mono font-semibold tabular-nums">
                {formatNum(result.totals.pod, 2)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
