export type IngredientCategory =
  | "agua"
  | "lacteos"
  | "acucares"
  | "gorduras"
  | "estabilizantes"
  | "outros";

export type GelatoType =
  | "tradicional"
  | "gelato"
  | "soft"
  | "light"
  | "sorbet"
  | "picole-leite"
  | "picole-agua";

export interface Ingredient {
  id: string;
  name: string;
  category: IngredientCategory;
  /** % gordura */
  fat: number;
  /** % sólidos não gordurosos do leite (SNG) */
  sng: number;
  /** % açúcares (exceto lactose) */
  sugars: number;
  /** % lactose (já inclusa no SNG quando lácteo) */
  lactose: number;
  /** % proteína (já inclusa no SNG quando lácteo) */
  protein: number;
  /** % outros sólidos (cacau, estabilizante, maltodextrina…) */
  otherSolids: number;
  /** Poder adoçante relativo dos açúcares (sacarose = 100) */
  pac: number;
  /** Poder anticongelante relativo dos açúcares (sacarose = 100) */
  pod: number;
  /** Aplica PAC/POD também sobre otherSolids (maltodextrina) */
  pacFromOther?: boolean;
  /** Custo R$/kg */
  costKg: number;
  custom?: boolean;
}

export interface MixLine {
  id: string;
  ingredientId: string;
  qty: number;
}

export interface Recipe {
  id: string;
  name: string;
  type: GelatoType;
  notes: string;
  lines: MixLine[];
  createdAt: number;
  updatedAt: number;
}

export interface LineContribution {
  lineId: string;
  ingredientId: string;
  name: string;
  category: IngredientCategory;
  qty: number;
  pct: number;
  fat: number;
  sng: number;
  sugars: number;
  lactose: number;
  protein: number;
  otherSolids: number;
  water: number;
  totalSolids: number;
  pac: number;
  pod: number;
  cost: number;
}

export interface MixTotals {
  totalQty: number;
  fat: number;
  sng: number;
  sugars: number;
  lactose: number;
  protein: number;
  otherSolids: number;
  water: number;
  totalSolids: number;
  pac: number;
  pod: number;
  costTotal: number;
  costPerKg: number;
  /** SNG na fase aquosa — risco de arenoso acima de ~16,7% */
  serumPoint: number;
}

export interface MixResult {
  lines: LineContribution[];
  totals: MixTotals;
}

export interface Range {
  min: number;
  max: number;
  ideal?: number;
}

export interface TypeTargets {
  id: GelatoType;
  label: string;
  blurb: string;
  fat: Range;
  sng: Range;
  sugars: Range;
  totalSolids: Range;
  pac: Range;
  pod: Range;
  protein: Range;
  lactose: Range;
}
