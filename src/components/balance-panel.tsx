import { Gauge } from "@/components/gauge";
import { Badge } from "@/components/ui/badge";
import { diagnose, sngForFat, targetsFor } from "@/lib/calc";
import type { GelatoType, MixTotals } from "@/lib/types";
import { formatBRL, formatNum, formatPct } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function BalancePanel({
  totals,
  type,
}: {
  totals: MixTotals;
  type: GelatoType;
}) {
  const t = targetsFor(type);
  const dx = diagnose(totals, type);
  const suggested = sngForFat(totals.fat);
  const parts = [
    { key: "água", value: totals.water, color: "bg-muted-foreground/35" },
    { key: "gordura", value: totals.fat, color: "bg-primary/80" },
    { key: "SNG", value: totals.sng, color: "bg-ok/80" },
    { key: "açúcar", value: totals.sugars, color: "bg-warn/80" },
    { key: "outros", value: totals.otherSolids, color: "bg-foreground/50" },
  ];
  const issues = dx.filter((d) => d.tone !== "ok");

  return (
    <div className="flex flex-col gap-3 px-4 py-3">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Tipo
          </p>
          <h2 className="font-display text-xl font-semibold">{t.label}</h2>
        </div>
        <p className="text-right font-mono text-sm tabular-nums">
          {formatBRL(totals.costPerKg)}
          <span className="block text-xs text-muted-foreground">por kg</span>
        </p>
      </div>

      <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
        <div className="flex h-full w-full">
          {parts.map((p) =>
            p.value > 0.05 ? (
              <div
                key={p.key}
                className={cn("h-full", p.color)}
                style={{ width: `${p.value}%` }}
                title={`${p.key} ${p.value.toFixed(1)}%`}
              />
            ) : null,
          )}
        </div>
      </div>
      <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs uppercase tracking-wider text-muted-foreground">
        {parts.map((p) => (
          <li key={p.key} className="flex items-center gap-1.5">
            <span className={cn("size-2 rounded-full", p.color)} />
            {p.key} {formatNum(p.value, 1)}%
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-2 gap-2">
        <Gauge label="Gordura" value={totals.fat} range={t.fat} />
        <Gauge label="SNG" value={totals.sng} range={t.sng} />
        <Gauge label="Açúcares" value={totals.sugars} range={t.sugars} />
        <Gauge label="Sólidos" value={totals.totalSolids} range={t.totalSolids} />
        <Gauge label="PAC adoçante" value={totals.pac} unit="" range={t.pac} />
        <Gauge label="POD anticong." value={totals.pod} unit="" range={t.pod} />
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-lg bg-card p-3 text-sm">
        <Stat label="Proteína" value={formatPct(totals.protein)} />
        <Stat label="Lactose" value={formatPct(totals.lactose)} />
        <Stat label="Água" value={formatPct(totals.water)} />
        <Stat label="Ponto de soro" value={formatPct(totals.serumPoint, 1)} />
      </dl>
      <p className="text-xs text-muted-foreground">
        Para {formatNum(totals.fat, 1)}% de gordura, SNG clássico{" "}
        {formatNum(suggested.min, 1)}–{formatNum(suggested.max, 1)}%.
      </p>

      <div>
        <h3 className="mb-2 font-display text-lg font-semibold">Diagnóstico</h3>
        <p className="mb-2 text-sm text-muted-foreground">{t.blurb}</p>
        {issues.length === 0 ? (
          <p className="rounded-lg bg-ok/10 px-3 py-3 text-sm text-ok">
            Calda equilibrada. Pode produzir.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {issues.map((d) => (
              <li key={d.id} className="rounded-lg bg-card px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <Badge variant={d.tone === "bad" ? "bad" : "warn"}>
                    {d.tone === "bad" ? "atenção" : "ajuste"}
                  </Badge>
                  <span className="text-sm font-medium">{d.title}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {d.detail}
                </p>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {dx
            .filter((d) => d.tone === "ok")
            .map((d) => (
              <Badge key={d.id} variant="ok">
                {d.title.replace(" no alvo", "")}
              </Badge>
            ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </dt>
      <dd className="font-mono tabular-nums">{value}</dd>
    </div>
  );
}
