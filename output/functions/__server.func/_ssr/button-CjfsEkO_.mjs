import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { d as useRouterState, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Slot, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { _ as BookOpen, d as FlaskConical, v as Beaker } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-CjfsEkO_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function formatPct(value, digits = 2) {
	if (!Number.isFinite(value)) return "—";
	return `${value.toLocaleString("pt-BR", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	})}%`;
}
function formatNum(value, digits = 2) {
	if (!Number.isFinite(value)) return "—";
	return value.toLocaleString("pt-BR", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	});
}
function formatBRL(value) {
	if (!Number.isFinite(value)) return "—";
	return value.toLocaleString("pt-BR", {
		style: "currency",
		currency: "BRL"
	});
}
function uid() {
	return crypto.randomUUID();
}
var CATEGORY_LABEL = {
	agua: "Água",
	lacteos: "Lácteos",
	acucares: "Açúcares",
	gorduras: "Gorduras",
	estabilizantes: "Estab. / emuls.",
	outros: "Outros"
};
var DEFAULT_INGREDIENTS = [
	{
		id: "agua",
		name: "Água",
		category: "agua",
		fat: 0,
		sng: 0,
		sugars: 0,
		lactose: 0,
		protein: 0,
		otherSolids: 0,
		pac: 0,
		pod: 0,
		costKg: .01
	},
	{
		id: "leite-integral",
		name: "Leite fluido integral",
		category: "lacteos",
		fat: 3.2,
		sng: 8.6,
		sugars: 0,
		lactose: 4.7,
		protein: 3.2,
		otherSolids: 0,
		pac: 0,
		pod: 0,
		costKg: 6.2
	},
	{
		id: "leite-desnatado",
		name: "Leite fluido desnatado",
		category: "lacteos",
		fat: .1,
		sng: 9,
		sugars: 0,
		lactose: 5,
		protein: 3.4,
		otherSolids: 0,
		pac: 0,
		pod: 0,
		costKg: 5.8
	},
	{
		id: "creme-20",
		name: "Creme de leite 20%",
		category: "lacteos",
		fat: 20,
		sng: 7.2,
		sugars: 0,
		lactose: 4,
		protein: 2.7,
		otherSolids: 0,
		pac: 0,
		pod: 0,
		costKg: 18
	},
	{
		id: "creme-35",
		name: "Creme de leite 35%",
		category: "lacteos",
		fat: 35,
		sng: 5.6,
		sugars: 0,
		lactose: 3.1,
		protein: 2.1,
		otherSolids: 0,
		pac: 0,
		pod: 0,
		costKg: 28
	},
	{
		id: "creme-40",
		name: "Creme de leite 40%",
		category: "lacteos",
		fat: 40,
		sng: 5.1,
		sugars: 0,
		lactose: 2.8,
		protein: 1.9,
		otherSolids: 0,
		pac: 0,
		pod: 0,
		costKg: 32
	},
	{
		id: "lpi",
		name: "Leite em pó integral",
		category: "lacteos",
		fat: 26,
		sng: 70,
		sugars: 0,
		lactose: 38,
		protein: 26,
		otherSolids: 0,
		pac: 0,
		pod: 0,
		costKg: 32
	},
	{
		id: "lpd",
		name: "Leite em pó desnatado",
		category: "lacteos",
		fat: 1,
		sng: 95,
		sugars: 0,
		lactose: 51,
		protein: 36,
		otherSolids: 0,
		pac: 0,
		pod: 0,
		costKg: 28
	},
	{
		id: "soro-po",
		name: "Soro de leite em pó",
		category: "lacteos",
		fat: 1,
		sng: 95,
		sugars: 0,
		lactose: 74,
		protein: 12,
		otherSolids: 0,
		pac: 0,
		pod: 0,
		costKg: 18
	},
	{
		id: "leite-condensado",
		name: "Leite condensado",
		category: "lacteos",
		fat: 8,
		sng: 20,
		sugars: 45,
		lactose: 12,
		protein: 8,
		otherSolids: 0,
		pac: 100,
		pod: 100,
		costKg: 16
	},
	{
		id: "sacarose",
		name: "Açúcar cristal (sacarose)",
		category: "acucares",
		fat: 0,
		sng: 0,
		sugars: 100,
		lactose: 0,
		protein: 0,
		otherSolids: 0,
		pac: 100,
		pod: 100,
		costKg: 5.5
	},
	{
		id: "glucose-po-38",
		name: "Glucose em pó 38 DE",
		category: "acucares",
		fat: 0,
		sng: 0,
		sugars: 95,
		lactose: 0,
		protein: 0,
		otherSolids: 0,
		pac: 45,
		pod: 75,
		costKg: 12
	},
	{
		id: "glucose-po-42",
		name: "Glucose em pó 42 DE",
		category: "acucares",
		fat: 0,
		sng: 0,
		sugars: 95,
		lactose: 0,
		protein: 0,
		otherSolids: 0,
		pac: 50,
		pod: 85,
		costKg: 12.5
	},
	{
		id: "xarope-38",
		name: "Xarope de glucose 38 DE",
		category: "acucares",
		fat: 0,
		sng: 0,
		sugars: 80,
		lactose: 0,
		protein: 0,
		otherSolids: 0,
		pac: 40,
		pod: 70,
		costKg: 8.5
	},
	{
		id: "dextrose",
		name: "Dextrose",
		category: "acucares",
		fat: 0,
		sng: 0,
		sugars: 91,
		lactose: 0,
		protein: 0,
		otherSolids: 0,
		pac: 70,
		pod: 190,
		costKg: 14
	},
	{
		id: "invertido",
		name: "Açúcar invertido",
		category: "acucares",
		fat: 0,
		sng: 0,
		sugars: 77,
		lactose: 0,
		protein: 0,
		otherSolids: 0,
		pac: 125,
		pod: 190,
		costKg: 10
	},
	{
		id: "frutose",
		name: "Frutose",
		category: "acucares",
		fat: 0,
		sng: 0,
		sugars: 100,
		lactose: 0,
		protein: 0,
		otherSolids: 0,
		pac: 170,
		pod: 190,
		costKg: 18
	},
	{
		id: "maltodextrina",
		name: "Maltodextrina",
		category: "acucares",
		fat: 0,
		sng: 0,
		sugars: 0,
		lactose: 0,
		protein: 0,
		otherSolids: 95,
		pac: 10,
		pod: 20,
		pacFromOther: true,
		costKg: 11
	},
	{
		id: "mel",
		name: "Mel",
		category: "acucares",
		fat: 0,
		sng: 0,
		sugars: 80,
		lactose: 0,
		protein: .4,
		otherSolids: 1.6,
		pac: 130,
		pod: 150,
		costKg: 22
	},
	{
		id: "manteiga",
		name: "Manteiga",
		category: "gorduras",
		fat: 82,
		sng: 1.5,
		sugars: 0,
		lactose: .8,
		protein: .6,
		otherSolids: 0,
		pac: 0,
		pod: 0,
		costKg: 38
	},
	{
		id: "gordura-vegetal",
		name: "Gordura vegetal",
		category: "gorduras",
		fat: 100,
		sng: 0,
		sugars: 0,
		lactose: 0,
		protein: 0,
		otherSolids: 0,
		pac: 0,
		pod: 0,
		costKg: 12
	},
	{
		id: "gema",
		name: "Gema de ovo",
		category: "gorduras",
		fat: 32,
		sng: 0,
		sugars: 0,
		lactose: 0,
		protein: 16,
		otherSolids: 2,
		pac: 0,
		pod: 0,
		costKg: 24
	},
	{
		id: "estabilizante",
		name: "Estabilizante",
		category: "estabilizantes",
		fat: 0,
		sng: 0,
		sugars: 0,
		lactose: 0,
		protein: 0,
		otherSolids: 100,
		pac: 0,
		pod: 0,
		costKg: 85
	},
	{
		id: "emulsificante",
		name: "Emulsificante",
		category: "estabilizantes",
		fat: 0,
		sng: 0,
		sugars: 0,
		lactose: 0,
		protein: 0,
		otherSolids: 100,
		pac: 0,
		pod: 0,
		costKg: 70
	},
	{
		id: "cacau-10",
		name: "Cacau em pó 10–12%",
		category: "outros",
		fat: 11,
		sng: 0,
		sugars: 0,
		lactose: 0,
		protein: 20,
		otherSolids: 84,
		pac: 0,
		pod: 0,
		costKg: 42
	},
	{
		id: "cacau-22",
		name: "Cacau em pó 22–24%",
		category: "outros",
		fat: 23,
		sng: 0,
		sugars: 0,
		lactose: 0,
		protein: 19,
		otherSolids: 72,
		pac: 0,
		pod: 0,
		costKg: 48
	},
	{
		id: "chocolate-50",
		name: "Chocolate 50% cacau",
		category: "outros",
		fat: 30,
		sng: 0,
		sugars: 50,
		lactose: 0,
		protein: 6,
		otherSolids: 18,
		pac: 100,
		pod: 100,
		costKg: 55
	},
	{
		id: "polpa-fruta",
		name: "Polpa de fruta (média)",
		category: "outros",
		fat: .2,
		sng: 0,
		sugars: 10,
		lactose: 0,
		protein: .6,
		otherSolids: 2.2,
		pac: 100,
		pod: 100,
		costKg: 14
	},
	{
		id: "pasta-pistache",
		name: "Pasta de pistache",
		category: "outros",
		fat: 50,
		sng: 0,
		sugars: 8,
		lactose: 0,
		protein: 20,
		otherSolids: 17,
		pac: 100,
		pod: 100,
		costKg: 120
	}
];
var VIDEO_LINES = [
	{
		id: "l1",
		ingredientId: "agua",
		qty: 65
	},
	{
		id: "l2",
		ingredientId: "lpi",
		qty: 13
	},
	{
		id: "l3",
		ingredientId: "lpd",
		qty: 3
	},
	{
		id: "l4",
		ingredientId: "sacarose",
		qty: 15
	},
	{
		id: "l5",
		ingredientId: "glucose-po-38",
		qty: 3
	},
	{
		id: "l6",
		ingredientId: "estabilizante",
		qty: .4
	},
	{
		id: "l7",
		ingredientId: "emulsificante",
		qty: .2
	}
];
function makeVideoRecipe() {
	const now = Date.now();
	return {
		id: "demo-video",
		name: "Calda base do vídeo",
		type: "light",
		notes: "Exemplo do vídeo Desvendando o Sorvete: água, leites em pó, açúcar e glucose. Estabilizante e emulsificante foram incluídos para fechar 99,6 kg.",
		lines: VIDEO_LINES.map((l) => ({
			...l,
			id: uid()
		})),
		createdAt: now,
		updatedAt: now
	};
}
function blankRecipe() {
	const now = Date.now();
	return {
		id: uid(),
		name: "Nova calda",
		type: "tradicional",
		notes: "",
		lines: [],
		createdAt: now,
		updatedAt: now
	};
}
function touch(recipe, patch) {
	return {
		...recipe,
		...patch,
		updatedAt: Date.now()
	};
}
var useAppStore = create()(persist((set, get) => ({
	ingredients: DEFAULT_INGREDIENTS,
	recipes: [],
	current: makeVideoRecipe(),
	setName: (name) => set({ current: touch(get().current, { name }) }),
	setType: (type) => set({ current: touch(get().current, { type }) }),
	setNotes: (notes) => set({ current: touch(get().current, { notes }) }),
	addLine: (ingredientId, qty = 0) => {
		const current = get().current;
		if (current.lines.find((l) => l.ingredientId === ingredientId)) return;
		set({ current: touch(current, { lines: [...current.lines, {
			id: uid(),
			ingredientId,
			qty
		}] }) });
	},
	updateQty: (lineId, qty) => {
		const current = get().current;
		const next = Math.round(Math.max(0, Number(qty) || 0) * 1e3) / 1e3;
		set({ current: touch(current, { lines: current.lines.map((l) => l.id === lineId ? {
			...l,
			qty: next
		} : l) }) });
	},
	removeLine: (lineId) => {
		const current = get().current;
		set({ current: touch(current, { lines: current.lines.filter((l) => l.id !== lineId) }) });
	},
	scaleTo: (totalKg) => {
		const current = get().current;
		const sum = current.lines.reduce((s, l) => s + l.qty, 0);
		if (sum <= 0 || totalKg <= 0) return;
		const factor = totalKg / sum;
		set({ current: touch(current, { lines: current.lines.map((l) => ({
			...l,
			qty: Math.round(l.qty * factor * 1e3) / 1e3
		})) }) });
	},
	loadRecipe: (id) => {
		const found = get().recipes.find((r) => r.id === id);
		if (found) set({ current: {
			...found,
			lines: found.lines.map((l) => ({ ...l }))
		} });
	},
	saveCurrent: () => {
		const current = {
			...get().current,
			updatedAt: Date.now()
		};
		const recipes = get().recipes;
		const idx = recipes.findIndex((r) => r.id === current.id);
		if (idx >= 0) {
			const next = recipes.slice();
			next[idx] = current;
			set({
				recipes: next,
				current
			});
		} else set({
			recipes: [current, ...recipes],
			current
		});
	},
	saveAs: (name) => {
		const now = Date.now();
		const copy = {
			...get().current,
			id: uid(),
			name,
			createdAt: now,
			updatedAt: now,
			lines: get().current.lines.map((l) => ({
				...l,
				id: uid()
			}))
		};
		set({
			recipes: [copy, ...get().recipes],
			current: copy
		});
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
		} else set({ ingredients: [...list, {
			...ing,
			custom: true
		}] });
	},
	deleteIngredient: (id) => {
		if (!get().ingredients.find((i) => i.id === id)?.custom) return;
		set({
			ingredients: get().ingredients.filter((i) => i.id !== id),
			current: touch(get().current, { lines: get().current.lines.filter((l) => l.ingredientId !== id) })
		});
	},
	resetIngredients: () => set({ ingredients: DEFAULT_INGREDIENTS })
}), {
	name: "caldaria-v1",
	version: 1,
	skipHydration: true,
	partialize: (s) => ({
		ingredients: s.ingredients,
		recipes: s.recipes,
		current: s.current
	})
}));
var NAV = [
	{
		to: "/",
		label: "Calda",
		icon: FlaskConical
	},
	{
		to: "/ingredientes",
		label: "Insumos",
		icon: Beaker
	},
	{
		to: "/receitas",
		label: "Receitas",
		icon: BookOpen
	}
];
function AppShell({ children }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	(0, import_react.useEffect)(() => {
		useAppStore.persist.rehydrate();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-dvh justify-center bg-stage",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex h-dvh w-full max-w-md flex-col overflow-hidden bg-background text-foreground shadow-[var(--shadow-card)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex min-h-0 flex-1 flex-col overflow-hidden",
				children
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "shrink-0 border-t border-border bg-card pb-[env(safe-area-inset-bottom)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 pr-16",
					children: NAV.map((item) => {
						const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							className: cn("flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium", active ? "text-primary" : "text-muted-foreground"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "size-5" }), item.label]
						}, item.to);
					})
				})
			})]
		})
	});
}
function ScreenHeader({ eyebrow, title, actions }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "flex shrink-0 items-center gap-3 border-b border-border bg-card px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1",
			children: [eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-widest text-primary",
				children: eyebrow
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "truncate font-display text-xl font-semibold leading-tight",
				children: title
			})]
		}), actions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex shrink-0 items-center gap-1",
			children: actions
		}) : null]
	});
}
function ScreenBody({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-0 flex-1 overflow-y-auto overscroll-contain",
		children
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,background-color,transform,opacity] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.98]", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/90",
			secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
			outline: "border border-border bg-card text-foreground hover:bg-secondary",
			ghost: "hover:bg-secondary text-foreground",
			destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-10 px-4",
			sm: "h-9 rounded-sm px-3 text-sm",
			lg: "h-11 rounded-md px-5",
			icon: "size-10",
			"icon-sm": "size-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
//#endregion
export { ScreenHeader as a, formatNum as c, useAppStore as d, ScreenBody as i, formatPct as l, Button as n, cn as o, CATEGORY_LABEL as r, formatBRL as s, AppShell as t, uid as u };
