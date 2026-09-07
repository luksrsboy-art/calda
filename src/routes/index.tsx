import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, ScreenBody, ScreenHeader } from "@/components/app-shell";
import { BalancePanel } from "@/components/balance-panel";
import { ContribTable } from "@/components/contrib-table";
import { KpiStrip } from "@/components/kpi-strip";
import { MixerMenu } from "@/components/mixer-toolbar";
import { RecipeEditor } from "@/components/recipe-editor";
import { balanceMix } from "@/lib/calc";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({ component: Home });

const TABS = [
  { id: "formula", label: "Fórmula" },
  { id: "balanco", label: "Balanço" },
  { id: "tabela", label: "Tabela" },
] as const;

function Home() {
  const current = useAppStore((s) => s.current);
  const ingredients = useAppStore((s) => s.ingredients);
  const result = balanceMix(current.lines, ingredients);
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("formula");

  return (
    <AppShell>
      <ScreenHeader
        eyebrow="Caldaria"
        title={current.name || "Nova calda"}
        actions={<MixerMenu />}
      />
      <KpiStrip totals={result.totals} type={current.type} />
      <div className="shrink-0 border-b border-border bg-card px-3 py-2">
        <div className="grid grid-cols-3 rounded-md bg-secondary p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "h-9 rounded-sm text-sm font-medium transition-colors",
                tab === t.id
                  ? "bg-card text-foreground shadow-[var(--shadow-card)]"
                  : "text-muted-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <ScreenBody>
        {tab === "formula" ? <RecipeEditor result={result} /> : null}
        {tab === "balanco" ? (
          <BalancePanel totals={result.totals} type={current.type} />
        ) : null}
        {tab === "tabela" ? <ContribTable result={result} /> : null}
      </ScreenBody>
    </AppShell>
  );
}
