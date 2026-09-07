import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_INGREDIENTS } from "./ingredients";
import type { GelatoType, Ingredient, MixLine, Recipe } from "./types";
import { uid } from "./utils";

const VIDEO_LINES: MixLine[] = [
  { id: "l1", ingredientId: "agua", qty: 65 },
  { id: "l2", ingredientId: "lpi", qty: 13 },
  { id: "l3", ingredientId: "lpd", qty: 3 },
  { id: "l4", ingredientId: "sacarose", qty: 15 },
  { id: "l5", ingredientId: "glucose-po-38", qty: 3 },
  { id: "l6", ingredientId: "estabilizante", qty: 0.4 },
  { id: "l7", ingredientId: "emulsificante", qty: 0.2 },
];

export function makeVideoRecipe(): Recipe {
  const now = Date.now();
  return {
    id: "demo-video",
    name: "Calda base do vídeo",
    type: "light",
    notes:
      "Exemplo do vídeo Desvendando o Sorvete: água, leites em pó, açúcar e glucose. Estabilizante e emulsificante foram incluídos para fechar 99,6 kg.",
    lines: VIDEO_LINES.map((l) => ({ ...l, id: uid() })),
    createdAt: now,
    updatedAt: now,
  };
}

function blankRecipe(): Recipe {
  const now = Date.now();
  return {
    id: uid(),
    name: "Nova calda",
    type: "tradicional",
    notes: "",
    lines: [],
    createdAt: now,
    updatedAt: now,
  };
}

interface AppState {
  ingredients: Ingredient[];
  recipes: Recipe[];
  current: Recipe;
  setName: (name: string) => void;
  setType: (type: GelatoType) => void;
  setNotes: (notes: string) => void;
  addLine: (ingredientId: string, qty?: number) => void;
  updateQty: (lineId: string, qty: number) => void;
  removeLine: (lineId: string) => void;
  scaleTo: (totalKg: number) => void;
  loadRecipe: (id: string) => void;
  saveCurrent: () => void;
  saveAs: (name: string) => void;
  deleteRecipe: (id: string) => void;
  newRecipe: () => void;
  loadVideoExample: () => void;
  upsertIngredient: (ing: Ingredient) => void;
  deleteIngredient: (id: string) => void;
  resetIngredients: () => void;
}

function touch(recipe: Recipe, patch: Partial<Recipe>): Recipe {
  return { ...recipe, ...patch, updatedAt: Date.now() };
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ingredients: DEFAULT_INGREDIENTS,
      recipes: [],
      current: makeVideoRecipe(),

      setName: (name) =>
        set({ current: touch(get().current, { name }) }),
      setType: (type) =>
        set({ current: touch(get().current, { type }) }),
      setNotes: (notes) =>
        set({ current: touch(get().current, { notes }) }),

      addLine: (ingredientId, qty = 0) => {
        const current = get().current;
        const existing = current.lines.find((l) => l.ingredientId === ingredientId);
        if (existing) return;
        set({
          current: touch(current, {
            lines: [...current.lines, { id: uid(), ingredientId, qty }],
          }),
        });
      },

      updateQty: (lineId, qty) => {
        const current = get().current;
        const next = Math.round(Math.max(0, Number(qty) || 0) * 1000) / 1000;
        set({
          current: touch(current, {
            lines: current.lines.map((l) =>
              l.id === lineId ? { ...l, qty: next } : l,
            ),
          }),
        });
      },

      removeLine: (lineId) => {
        const current = get().current;
        set({
          current: touch(current, {
            lines: current.lines.filter((l) => l.id !== lineId),
          }),
        });
      },

      scaleTo: (totalKg) => {
        const current = get().current;
        const sum = current.lines.reduce((s, l) => s + l.qty, 0);
        if (sum <= 0 || totalKg <= 0) return;
        const factor = totalKg / sum;
        set({
          current: touch(current, {
            lines: current.lines.map((l) => ({
              ...l,
              qty: Math.round(l.qty * factor * 1000) / 1000,
            })),
          }),
        });
      },

      loadRecipe: (id) => {
        const found = get().recipes.find((r) => r.id === id);
        if (found) {
          set({
            current: {
              ...found,
              lines: found.lines.map((l) => ({ ...l })),
            },
          });
        }
      },

      saveCurrent: () => {
        const current = { ...get().current, updatedAt: Date.now() };
        const recipes = get().recipes;
        const idx = recipes.findIndex((r) => r.id === current.id);
        if (idx >= 0) {
          const next = recipes.slice();
          next[idx] = current;
          set({ recipes: next, current });
        } else {
          set({ recipes: [current, ...recipes], current });
        }
      },

      saveAs: (name) => {
        const now = Date.now();
        const copy: Recipe = {
          ...get().current,
          id: uid(),
          name,
          createdAt: now,
          updatedAt: now,
          lines: get().current.lines.map((l) => ({ ...l, id: uid() })),
        };
        set({ recipes: [copy, ...get().recipes], current: copy });
      },

      deleteRecipe: (id) => {
        set({ recipes: get().recipes.filter((r) => r.id !== id) });
      },

      newRecipe: () => set({ current: blankRecipe() }),

      loadVideoExample: () => set({ current: makeVideoRecipe() }),

      upsertIngredient: (ing) => {
        const list = get().ingredients;
        const idx = list.findIndex((i) => i.id === ing.id);
        if (idx >= 0) {
          const next = list.slice();
          next[idx] = ing;
          set({ ingredients: next });
        } else {
          set({ ingredients: [...list, { ...ing, custom: true }] });
        }
      },

      deleteIngredient: (id) => {
        const ing = get().ingredients.find((i) => i.id === id);
        if (!ing?.custom) return;
        set({
          ingredients: get().ingredients.filter((i) => i.id !== id),
          current: touch(get().current, {
            lines: get().current.lines.filter((l) => l.ingredientId !== id),
          }),
        });
      },

      resetIngredients: () => set({ ingredients: DEFAULT_INGREDIENTS }),
    }),
    {
      name: "caldaria-v1",
      version: 1,
      skipHydration: true,
      partialize: (s) => ({
        ingredients: s.ingredients,
        recipes: s.recipes,
        current: s.current,
      }),
    },
  ),
);
