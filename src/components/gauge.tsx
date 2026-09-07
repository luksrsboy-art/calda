import { cn, formatNum } from "@/lib/utils";
import type { Range } from "@/lib/types";
import { rangeStatus } from "@/lib/calc";

export function Gauge({
  label,
  value,
  unit = "%",
  range,
  hint,
}: {
  label: string;
  value: number;
  unit?: string;
  range: Range;
  hint?: string;
}) {
  const span = Math.max(range.max * 1.35, range.min + 4, 8);
  const pos = Math.min(100, Math.max(0, (value / span) * 100));
  const zoneLeft = (range.min / span) * 100;
  const zoneWidth = ((range.max - range.min) / span) * 100;
  const status = rangeStatus(value, range);

  return (
    <div className="flex flex-col gap-2 rounded-lg bg-secondary/60 p-3">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          {label}
        </span>
        <span
          className={cn(
            "font-mono text-lg tabular-nums leading-none",
            status === "ok" && "text-ok",
            status === "low" && "text-warn",
            status === "high" && "text-primary",
          )}
        >
          {formatNum(value, 2)}
          <span className="ml-0.5 text-[11px] text-muted-foreground">{unit}</span>
        </span>
      </div>
      <div className="relative h-2 overflow-hidden rounded-full bg-border/80">
        <div
          className="absolute inset-y-0 bg-ok/25"
          style={{ left: `${zoneLeft}%`, width: `${zoneWidth}%` }}
        />
        <div
          className={cn(
            "absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card",
            status === "ok" && "bg-ok",
            status === "low" && "bg-warn",
            status === "high" && "bg-primary",
            status === "empty" && "bg-muted-foreground",
          )}
          style={{ left: `${pos}%` }}
        />
      </div>
      <div className="flex justify-between text-[10px] tabular-nums text-muted-foreground">
        <span>
          alvo {formatNum(range.min, 0)}–{formatNum(range.max, 0)}
        </span>
        {hint ? <span>{hint}</span> : null}
      </div>
    </div>
  );
}
