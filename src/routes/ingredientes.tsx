import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { AppShell, ScreenBody, ScreenHeader } from "@/components/app-shell";
import { IngredientForm } from "@/components/ingredient-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { CATEGORY_LABEL } from "@/lib/ingredients";
import { useAppStore } from "@/lib/store";
import type { Ingredient } from "@/lib/types";
import { formatBRL, formatNum } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/ingredientes")({
  component: IngredientesPage,
});

function IngredientesPage() {
  const ingredients = useAppStore((s) => s.ingredients);
  const upsert = useAppStore((s) => s.upsertIngredient);
  const remove = useAppStore((s) => s.deleteIngredient);
  const reset = useAppStore((s) => s.resetIngredients);
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Ingredient | null | undefined>(
    undefined,
  );

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return ingredients.filter(
      (i) =>
        !term ||
        i.name.toLowerCase().includes(term) ||
        CATEGORY_LABEL[i.category].toLowerCase().includes(term),
    );
  }, [ingredients, q]);

  return (
    <AppShell>
      <ScreenHeader
        eyebrow="Banco"
        title="Insumos"
        actions={
          <>
            <Button
              variant="ghost"
              size="icon"
              className="size-11"
              onClick={() => {
                reset();
                toast.message("Banco restaurado");
              }}
              aria-label="Restaurar padrão"
            >
              <RotateCcw className="size-5" />
            </Button>
            <Button
              size="icon"
              className="size-11"
              onClick={() => setEditing(null)}
              aria-label="Novo insumo"
            >
              <Plus className="size-5" />
            </Button>
          </>
        }
      />
      <ScreenBody>
        <div className="px-4 pt-3">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar insumo…"
            className="h-11"
          />
        </div>
        <ul className="flex flex-col divide-y divide-border px-2 py-2">
          {filtered.map((ing) => (
            <li key={ing.id} className="flex items-center gap-2 px-2 py-3">
              <button
                type="button"
                className="min-w-0 flex-1 text-left"
                onClick={() => setEditing(ing)}
              >
                <div className="flex items-center gap-2">
                  <span className="truncate font-medium">{ing.name}</span>
                  {ing.custom ? <Badge variant="secondary">próprio</Badge> : null}
                </div>
                <p className="text-xs text-muted-foreground">
                  {CATEGORY_LABEL[ing.category]} · gord. {formatNum(ing.fat, 1)}% ·
                  SNG {formatNum(ing.sng, 1)}% · {formatBRL(ing.costKg)}/kg
                </p>
              </button>
              <Button
                variant="ghost"
                size="icon-sm"
                className="size-11"
                onClick={() => setEditing(ing)}
                aria-label="Editar"
              >
                <Pencil className="size-4" />
              </Button>
              {ing.custom ? (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="size-11 text-primary"
                  onClick={() => {
                    remove(ing.id);
                    toast.message("Insumo removido");
                  }}
                  aria-label="Excluir"
                >
                  <Trash2 className="size-4" />
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      </ScreenBody>

      <Dialog
        open={editing !== undefined}
        onOpenChange={(o) => {
          if (!o) setEditing(undefined);
        }}
      >
        <DialogContent className="max-h-[90dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Editar insumo" : "Novo insumo"}
            </DialogTitle>
            <DialogDescription>
              Valores em % do peso. PAC e POD relativos à sacarose (100).
            </DialogDescription>
          </DialogHeader>
          <IngredientForm
            initial={editing ?? null}
            onCancel={() => setEditing(undefined)}
            onSubmit={(ing) => {
              upsert(ing);
              setEditing(undefined);
              toast.success("Insumo salvo");
            }}
          />
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
