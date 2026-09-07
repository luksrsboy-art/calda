import { LACTOSE_PAC, LACTOSE_POD } from "./ingredients";
import type {
  GelatoType,
  Ingredient,
  MixLine,
  MixResult,
  MixTotals,
  Range,
  TypeTargets,
} from "./types";

export const TYPE_TARGETS: TypeTargets[] = [
  {
    id: "tradicional",
    label: "Sorvete tradicional",
    blurb: "Calda láctea clássica brasileira, 6–10% de gordura.",
    fat: { min: 6, max: 10, ideal: 8 },
    sng: { min: 10, max: 12, ideal: 11 },
    sugars: { min: 14, max: 18, ideal: 16 },
    totalSolids: { min: 34, max: 40, ideal: 37 },
    pac: { min: 16, max: 22, ideal: 18 },
    pod: { min: 22, max: 28, ideal: 25 },
    protein: { min: 3.5, max: 5, ideal: 4 },
    lactose: { min: 4, max: 7, ideal: 5.5 },
  },
  {
    id: "gelato",
    label: "Gelato",
    blurb: "Menos gordura, mais sólidos e adoçante — serve mais quente.",
    fat: { min: 4, max: 8, ideal: 6 },
    sng: { min: 8, max: 11, ideal: 9.5 },
    sugars: { min: 16, max: 22, ideal: 18 },
    totalSolids: { min: 36, max: 42, ideal: 38 },
    pac: { min: 16, max: 22, ideal: 19 },
    pod: { min: 24, max: 32, ideal: 28 },
    protein: { min: 3, max: 5, ideal: 4 },
    lactose: { min: 3.5, max: 6.5, ideal: 5 },
  },
  {
    id: "soft",
    label: "Soft ice cream",
    blurb: "Calda mais leve, pensada para máquina de soft.",
    fat: { min: 3, max: 6, ideal: 4.5 },
    sng: { min: 11, max: 14, ideal: 12.5 },
    sugars: { min: 13, max: 16, ideal: 14.5 },
    totalSolids: { min: 30, max: 36, ideal: 33 },
    pac: { min: 14, max: 18, ideal: 16 },
    pod: { min: 20, max: 26, ideal: 23 },
    protein: { min: 3.5, max: 5, ideal: 4.2 },
    lactose: { min: 5, max: 7.5, ideal: 6 },
  },
  {
    id: "light",
    label: "Reduzido / light",
    blurb: "Baixa gordura — o vídeo usa uma calda nesta faixa.",
    fat: { min: 2, max: 5, ideal: 3.5 },
    sng: { min: 11, max: 15, ideal: 13 },
    sugars: { min: 14, max: 18, ideal: 16 },
    totalSolids: { min: 30, max: 36, ideal: 33 },
    pac: { min: 15, max: 20, ideal: 17 },
    pod: { min: 22, max: 28, ideal: 24 },
    protein: { min: 3.5, max: 5.5, ideal: 4.5 },
    lactose: { min: 5, max: 7.5, ideal: 6 },
  },
  {
    id: "sorbet",
    label: "Sorbet",
    blurb: "À base de água e fruta, sem gordura láctea.",
    fat: { min: 0, max: 1, ideal: 0 },
    sng: { min: 0, max: 1, ideal: 0 },
    sugars: { min: 26, max: 32, ideal: 28 },
    totalSolids: { min: 28, max: 35, ideal: 32 },
    pac: { min: 22, max: 30, ideal: 26 },
    pod: { min: 28, max: 38, ideal: 32 },
    protein: { min: 0, max: 1, ideal: 0 },
    lactose: { min: 0, max: 0.5, ideal: 0 },
  },
  {
    id: "picole-leite",
    label: "Picolé de leite",
    blurb: "Calda láctea mais doce e com menos gordura.",
    fat: { min: 2, max: 6, ideal: 4 },
    sng: { min: 8, max: 12, ideal: 10 },
    sugars: { min: 18, max: 24, ideal: 20 },
    totalSolids: { min: 28, max: 36, ideal: 32 },
    pac: { min: 18, max: 24, ideal: 20 },
    pod: { min: 24, max: 32, ideal: 28 },
    protein: { min: 2.5, max: 4.5, ideal: 3.5 },
    lactose: { min: 4, max: 7, ideal: 5.5 },
  },
  {
    id: "picole-agua",
    label: "Picolé de água",
    blurb: "Água, açúcar e sabor — estrutura pelo PAC/POD.",
    fat: { min: 0, max: 0.5, ideal: 0 },
    sng: { min: 0, max: 0.5, ideal: 0 },
    sugars: { min: 18, max: 24, ideal: 20 },
    totalSolids: { min: 18, max: 26, ideal: 22 },
    pac: { min: 18, max: 26, ideal: 22 },
    pod: { min: 22, max: 32, ideal: 26 },
    protein: { min: 0, max: 0.5, ideal: 0 },
    lactose: { min: 0, max: 0.2, ideal: 0 },
  },
];

export function targetsFor(type: GelatoType): TypeTargets {
  return TYPE_TARGETS.find((t) => t.id === type) ?? TYPE_TARGETS[0];
}

export function waterOf(ing: Ingredient): number {
  const solids = ing.fat + ing.sng + ing.sugars + ing.otherSolids;
  return Math.max(0, 100 - solids);
}

export function pacFactor(ing: Ingredient): number {
  const fromSugar = (ing.sugars / 100) * ing.pac;
  const fromLactose = (ing.lactose / 100) * LACTOSE_PAC;
  const fromOther = ing.pacFromOther ? (ing.otherSolids / 100) * ing.pac : 0;
  return fromSugar + fromLactose + fromOther;
}

export function podFactor(ing: Ingredient): number {
  const fromSugar = (ing.sugars / 100) * ing.pod;
  const fromLactose = (ing.lactose / 100) * LACTOSE_POD;
  const fromOther = ing.pacFromOther ? (ing.otherSolids / 100) * ing.pod : 0;
  return fromSugar + fromLactose + fromOther;
}

export function balanceMix(
  lines: MixLine[],
  ingredients: Ingredient[],
): MixResult {
  const byId = new Map(ingredients.map((i) => [i.id, i]));
  const totalQty = lines.reduce((s, l) => s + (Number(l.qty) || 0), 0);

  const contrib = lines.map((line) => {
    const ing = byId.get(line.ingredientId);
    const qty = Number(line.qty) || 0;
    const pct = totalQty > 0 ? (qty / totalQty) * 100 : 0;
    if (!ing) {
      return {
        lineId: line.id,
        ingredientId: line.ingredientId,
        name: "Ingrediente removido",
        category: "outros" as const,
        qty,
        pct,
        fat: 0,
        sng: 0,
        sugars: 0,
        lactose: 0,
        protein: 0,
        otherSolids: 0,
        water: 0,
        totalSolids: 0,
        pac: 0,
        pod: 0,
        cost: 0,
      };
    }
    const fat = (pct * ing.fat) / 100;
    const sng = (pct * ing.sng) / 100;
    const sugars = (pct * ing.sugars) / 100;
    const lactose = (pct * ing.lactose) / 100;
    const protein = (pct * ing.protein) / 100;
    const otherSolids = (pct * ing.otherSolids) / 100;
    const water = (pct * waterOf(ing)) / 100;
    const totalSolids = fat + sng + sugars + otherSolids;
    const pac = (pct * pacFactor(ing)) / 100;
    const pod = (pct * podFactor(ing)) / 100;
    return {
      lineId: line.id,
      ingredientId: ing.id,
      name: ing.name,
      category: ing.category,
      qty,
      pct,
      fat,
      sng,
      sugars,
      lactose,
      protein,
      otherSolids,
      water,
      totalSolids,
      pac,
      pod,
      cost: qty * ing.costKg,
    };
  });

  const sum = (key: keyof MixTotals) =>
    contrib.reduce((s, c) => s + ((c as unknown as Record<string, number>)[key] ?? 0), 0);

  const fat = sum("fat");
  const sng = sum("sng");
  const sugars = sum("sugars");
  const lactose = sum("lactose");
  const protein = sum("protein");
  const otherSolids = sum("otherSolids");
  const water = sum("water");
  const totalSolids = fat + sng + sugars + otherSolids;
  const pac = sum("pac");
  const pod = sum("pod");
  const costTotal = contrib.reduce((s, c) => s + c.cost, 0);
  const serumDenom = sng + water;
  const serumPoint = serumDenom > 0 ? (sng / serumDenom) * 100 : 0;

  const totals: MixTotals = {
    totalQty,
    fat,
    sng,
    sugars,
    lactose,
    protein,
    otherSolids,
    water,
    totalSolids,
    pac,
    pod,
    costTotal,
    costPerKg: totalQty > 0 ? costTotal / totalQty : 0,
    serumPoint,
  };

  return { lines: contrib, totals };
}

export type RangeStatus = "ok" | "low" | "high" | "empty";

export function rangeStatus(value: number, range: Range): RangeStatus {
  if (!Number.isFinite(value)) return "empty";
  if (value < range.min) return "low";
  if (value > range.max) return "high";
  return "ok";
}

export interface Diagnosis {
  id: string;
  tone: "ok" | "warn" | "bad";
  title: string;
  detail: string;
}

export function diagnose(totals: MixTotals, type: GelatoType): Diagnosis[] {
  const t = targetsFor(type);
  const out: Diagnosis[] = [];

  if (totals.totalQty <= 0) {
    out.push({
      id: "empty",
      tone: "warn",
      title: "Calda vazia",
      detail: "Adicione ingredientes para ver o balanceamento.",
    });
    return out;
  }

  const check = (
    id: string,
    label: string,
    value: number,
    range: Range,
    low: string,
    high: string,
    unit = "%",
  ) => {
    const st = rangeStatus(value, range);
    const shown = `${value.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${unit ? unit : ""}`;
    const band = `${range.min.toLocaleString("pt-BR")}–${range.max.toLocaleString("pt-BR")}${unit ? unit : ""}`;
    if (st === "ok") {
      out.push({
        id,
        tone: "ok",
        title: `${label} no alvo`,
        detail: `${shown} · faixa ${band}`,
      });
    } else if (st === "low") {
      out.push({ id, tone: "warn", title: `${label} baixo`, detail: low });
    } else {
      out.push({ id, tone: "warn", title: `${label} alto`, detail: high });
    }
  };

  check(
    "fat",
    "Gordura",
    totals.fat,
    t.fat,
    "Corpo fraco e derretimento rápido. Suba creme, manteiga ou leite em pó integral.",
    "Pode ficar gorduroso e cobrir o sabor. Reduza creme ou gordura.",
  );
  check(
    "sng",
    "SNG",
    totals.sng,
    t.sng,
    "Pouca estrutura láctea. Aumente leite em pó desnatado com cuidado.",
    "Risco de textura arenosa (lactose). Troque parte do LPD por soro ou água.",
  );
  check(
    "sugars",
    "Açúcares",
    totals.sugars,
    t.sugars,
    "Pouco doce e mais duro no freezer. Aumente sacarose ou glucose.",
    "Doce demais e mole. Corte açúcar ou troque parte por maltodextrina.",
  );
  check(
    "solids",
    "Sólidos totais",
    totals.totalSolids,
    t.totalSolids,
    "Muita água — cristais de gelo e corpo ralo.",
    "Calda pesada, pastosa. Dilua com água ou leite.",
  );
  check(
    "pac",
    "PAC (adoçante)",
    totals.pac,
    t.pac,
    "Pouco doce em relação à sacarose. Suba açúcar ou frutose.",
    "Doçura excessiva. Troque parte da sacarose por glucose ou maltodextrina.",
    "",
  );
  check(
    "pod",
    "POD (anticongelante)",
    totals.pod,
    t.pod,
    "Fica duro no freezer. Use dextrose, invertido ou glucose de DE maior.",
    "Fica mole e derrete rápido. Reduza dextrose/invertido, suba sacarose.",
    "",
  );

  if (totals.lactose > 7) {
    out.push({
      id: "lactose",
      tone: "bad",
      title: "Lactose elevada",
      detail: `${totals.lactose.toFixed(2)}% — acima de 7% aumenta o risco de sorvete arenoso.`,
    });
  }
  if (totals.serumPoint > 16.7) {
    out.push({
      id: "serum",
      tone: "bad",
      title: "Ponto de soro alto",
      detail: `${totals.serumPoint.toFixed(1)}% de SNG na água (limite ~16,7%). Risco de cristalização de lactose.`,
    });
  }

  const stab = totals.otherSolids;
  if (type !== "sorbet" && type !== "picole-agua" && stab < 0.2) {
    out.push({
      id: "stab",
      tone: "warn",
      title: "Sem estabilizante",
      detail: "0,3–0,5% de estabilizante ajuda a segurar água e derretimento.",
    });
  }

  return out;
}

export function sngForFat(fat: number): { min: number; max: number } {
  const table: [number, number, number][] = [
    [3, 14, 15],
    [4, 12, 14],
    [5, 11, 13],
    [6, 11, 13],
    [8, 10, 12],
    [10, 10, 11],
    [12, 9, 10],
    [14, 8, 9],
    [16, 7, 8],
    [18, 6, 7],
    [20, 5, 6],
  ];
  if (fat <= table[0][0]) return { min: table[0][1], max: table[0][2] };
  const last = table[table.length - 1];
  if (fat >= last[0]) return { min: last[1], max: last[2] };
  for (let i = 0; i < table.length - 1; i++) {
    const a = table[i];
    const b = table[i + 1];
    if (fat >= a[0] && fat <= b[0]) {
      const t = (fat - a[0]) / (b[0] - a[0]);
      return {
        min: a[1] + (b[1] - a[1]) * t,
        max: a[2] + (b[2] - a[2]) * t,
      };
    }
  }
  return { min: 10, max: 12 };
}
