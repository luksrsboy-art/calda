import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CATEGORY_LABEL } from "@/lib/ingredients";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function AddIngredient() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const ingredients = useAppStore((s) => s.ingredients);
  const lines = useAppStore((s) => s.current.lines);
  const addLine = useAppStore((s) => s.addLine);

  const used = useMemo(
    () => new Set(lines.map((l) => l.ingredientId)),
    [lines],
  );

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return ingredients.filter((i) => {
      if (used.has(i.id)) return false;
      if (!term) return true;
      return (
        i.name.toLowerCase().includes(term) ||
        CATEGORY_LABEL[i.category].toLowerCase().includes(term)
      );
    });
  }, [ingredients, q, used]);

  return (
    <Popover
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v) setQ("");
      }}
    >
      <PopoverTrigger asChild>
        <Button className="h-11 w-full">
          <Plus className="size-4" />
          Adicionar insumo
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[min(22rem,calc(100vw-2rem))] p-0" align="start">
        <div className="flex items-center gap-2 border-b border-border px-3">
          <Search className="size-4 text-muted-foreground" />
          <Input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar matéria-prima…"
            className="h-11 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
          />
        </div>
        <div className="max-h-72 overflow-y-auto p-1">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              Nada encontrado. Cadastre em Ingredientes.
            </p>
          ) : (
            filtered.map((ing) => (
              <button
                key={ing.id}
                type="button"
                onClick={() => {
                  addLine(ing.id, 0);
                  setOpen(false);
                  setQ("");
                }}
                className={cn(
                  "flex w-full items-center justify-between rounded-sm px-3 py-2.5 text-left text-sm hover:bg-secondary",
                )}
              >
                <span>{ing.name}</span>
                <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  {CATEGORY_LABEL[ing.category]}
                </span>
              </button>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
