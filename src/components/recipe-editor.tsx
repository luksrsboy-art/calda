import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { AddIngredient } from "@/components/add-ingredient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TYPE_TARGETS } from "@/lib/calc";
import { CATEGORY_LABEL } from "@/lib/ingredients";
import { useAppStore } from "@/lib/store";
import { formatNum, formatPct } from "@/lib/utils";
import type { MixResult } from "@/lib/types";

export function RecipeEditor({ result }: { result: MixResult }) {
  const current = useAppStore((s) => s.current);
  const ingredients = useAppStore((s) => s.ingredients);
  const setType = useAppStore((s) => s.setType);
  const setName = useAppStore((s) => s.setName);
  const updateQty = useAppStore((s) => s.updateQty);
  const removeLine = useAppStore((s) => s.removeLine);
  const scaleTo = useAppStore((s) => s.scaleTo);
  const [lote, setLote] = useState("100");

  const byId = new Map(ingredients.map((i) => [i.id, i]));
  const contribByLine = new Map(result.lines.map((l) => [l.lineId, l]));

  const bump = (id: string, qty: number, delta: number) => {
    updateQty(id, Math.round((qty + delta) * 1000) / 1000);
  };

  return (
    <div className="flex flex-col gap-3 px-4 py-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="recipe-name">Nome</Label>
        <Input
          id="recipe-name"
          value={current.name}
          onChange={(e) => setName(e.target.value)}
          className="h-11"
          placeholder="Nome da calda"
        />
      </div>
      <Select
        value={current.type}
        onValueChange={(v) => setType(v as typeof current.type)}
      >
        <SelectTrigger className="h-11">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {TYPE_TARGETS.map((t) => (
            <SelectItem key={t.id} value={t.id}>
              {t.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <AddIngredient />

      <ul className="flex flex-col gap-2">
        {current.lines.length === 0 ? (
          <li className="rounded-lg border border-dashed border-border px-4 py-12 text-center text-sm text-muted-foreground">
            Toque em adicionar e monte a fórmula.
          </li>
        ) : (
          current.lines.map((line) => {
            const ing = byId.get(line.ingredientId);
            const c = contribByLine.get(line.id);
            const qty = Number((Math.round(line.qty * 1000) / 1000).toFixed(3));
            return (
              <li
                key={line.id}
                className="rounded-lg bg-card px-3 py-2.5 shadow-[var(--shadow-card)]"
              >
                <div className="mb-2 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-medium leading-tight">
                      {ing?.name ?? "—"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {ing ? CATEGORY_LABEL[ing.category] : ""}
                      {c ? ` · ${formatPct(c.pct, 1)}` : ""}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="size-11 shrink-0 text-muted-foreground hover:text-primary"
                    onClick={() => removeLine(line.id)}
                    aria-label="Remover"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    className="size-11"
                    onClick={() => bump(line.id, line.qty, -0.1)}
                    aria-label="Diminuir"
                  >
                    <Minus className="size-4" />
                  </Button>
                  <div className="relative flex-1">
                    <Input
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step={0.1}
                      value={qty}
                      onChange={(e) =>
                        updateQty(line.id, Number(e.target.value) || 0)
                      }
                      className="h-11 pr-9 text-center font-mono tabular-nums"
                      aria-label={`Quantidade de ${ing?.name ?? "ingrediente"}`}
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                      kg
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    className="size-11"
                    onClick={() => bump(line.id, line.qty, 0.1)}
                    aria-label="Aumentar"
                  >
                    <Plus className="size-4" />
                  </Button>
                </div>
              </li>
            );
          })
        )}
      </ul>

      <div className="flex items-center justify-between rounded-lg bg-secondary px-3 py-3 text-sm">
        <span className="text-muted-foreground">Total</span>
        <span className="font-mono text-base tabular-nums">
          {formatNum(result.totals.totalQty, 2)} kg
        </span>
      </div>

      <div className="flex items-center gap-2 pb-2">
        <Input
          id="lote"
          type="number"
          min={0.1}
          step={1}
          value={lote}
          onChange={(e) => setLote(e.target.value)}
          className="h-11 flex-1 tabular-nums"
          aria-label="Escalar para"
        />
        <span className="text-sm text-muted-foreground">kg</span>
        <Button
          type="button"
          variant="outline"
          className="h-11"
          onClick={() => {
            const v = Number(lote.replace(",", "."));
            if (v > 0) scaleTo(v);
          }}
        >
          Escalar
        </Button>
      </div>
    </div>
  );
}
