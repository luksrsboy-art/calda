import { useEffect, useState } from "react";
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
import { CATEGORY_LABEL } from "@/lib/ingredients";
import type { Ingredient, IngredientCategory } from "@/lib/types";
import { uid } from "@/lib/utils";

const EMPTY: Ingredient = {
  id: "",
  name: "",
  category: "outros",
  fat: 0,
  sng: 0,
  sugars: 0,
  lactose: 0,
  protein: 0,
  otherSolids: 0,
  pac: 100,
  pod: 100,
  costKg: 0,
  custom: true,
};

const FIELDS: { key: keyof Ingredient; label: string; hint?: string }[] = [
  { key: "fat", label: "Gordura %" },
  { key: "sng", label: "SNG %" },
  { key: "sugars", label: "Açúcares %" },
  { key: "lactose", label: "Lactose %" },
  { key: "protein", label: "Proteína %" },
  { key: "otherSolids", label: "Outros sólidos %" },
  { key: "pac", label: "PAC (adoçante)", hint: "sacarose = 100" },
  { key: "pod", label: "POD (anticong.)", hint: "sacarose = 100" },
  { key: "costKg", label: "Custo R$/kg" },
];

export function IngredientForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: Ingredient | null;
  onSubmit: (ing: Ingredient) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<Ingredient>(initial ?? { ...EMPTY, id: uid() });

  useEffect(() => {
    setForm(initial ?? { ...EMPTY, id: uid() });
  }, [initial]);

  const setNum = (key: keyof Ingredient, raw: string) => {
    const n = Number(raw.replace(",", "."));
    setForm((f) => ({ ...f, [key]: Number.isFinite(n) ? n : 0 }));
  };

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!form.name.trim()) return;
        onSubmit({
          ...form,
          name: form.name.trim(),
          custom: initial?.custom ?? true,
        });
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <Label htmlFor="ing-name">Nome</Label>
          <Input
            id="ing-name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            required
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label>Categoria</Label>
          <Select
            value={form.category}
            onValueChange={(v) =>
              setForm((f) => ({ ...f, category: v as IngredientCategory }))
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(CATEGORY_LABEL) as IngredientCategory[]).map((k) => (
                <SelectItem key={k} value={k}>
                  {CATEGORY_LABEL[k]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {FIELDS.map((field) => (
          <div key={field.key} className="flex flex-col gap-1.5">
            <Label htmlFor={`ing-${field.key}`}>{field.label}</Label>
            <Input
              id={`ing-${field.key}`}
              type="number"
              step="0.1"
              value={form[field.key] as number}
              onChange={(e) => setNum(field.key, e.target.value)}
            />
            {field.hint ? (
              <span className="text-[11px] text-muted-foreground">{field.hint}</span>
            ) : null}
          </div>
        ))}
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={!!form.pacFromOther}
          onChange={(e) =>
            setForm((f) => ({ ...f, pacFromOther: e.target.checked }))
          }
          className="size-4 accent-primary"
        />
        Aplicar PAC/POD também aos outros sólidos (ex.: maltodextrina)
      </label>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">{initial ? "Salvar" : "Cadastrar"}</Button>
      </div>
    </form>
  );
}
