import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { c as Pencil, o as RotateCcw, r as Trash2, s as Plus } from "../_libs/lucide-react.mjs";
import { a as ScreenHeader, c as formatNum, d as useAppStore, i as ScreenBody, n as Button, r as CATEGORY_LABEL, s as formatBRL, t as AppShell, u as uid } from "./button-CjfsEkO_.mjs";
import { a as DialogHeader, c as Label, d as SelectItem, f as SelectTrigger, i as DialogDescription, l as Select, n as Dialog, o as DialogTitle, p as SelectValue, r as DialogContent, s as Input, t as Badge, u as SelectContent } from "./select-BbZXn1Gn.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ingredientes-oE8p5-Xf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var EMPTY = {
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
	custom: true
};
var FIELDS = [
	{
		key: "fat",
		label: "Gordura %"
	},
	{
		key: "sng",
		label: "SNG %"
	},
	{
		key: "sugars",
		label: "Açúcares %"
	},
	{
		key: "lactose",
		label: "Lactose %"
	},
	{
		key: "protein",
		label: "Proteína %"
	},
	{
		key: "otherSolids",
		label: "Outros sólidos %"
	},
	{
		key: "pac",
		label: "PAC (adoçante)",
		hint: "sacarose = 100"
	},
	{
		key: "pod",
		label: "POD (anticong.)",
		hint: "sacarose = 100"
	},
	{
		key: "costKg",
		label: "Custo R$/kg"
	}
];
function IngredientForm({ initial, onSubmit, onCancel }) {
	const [form, setForm] = (0, import_react.useState)(initial ?? {
		...EMPTY,
		id: uid()
	});
	(0, import_react.useEffect)(() => {
		setForm(initial ?? {
			...EMPTY,
			id: uid()
		});
	}, [initial]);
	const setNum = (key, raw) => {
		const n = Number(raw.replace(",", "."));
		setForm((f) => ({
			...f,
			[key]: Number.isFinite(n) ? n : 0
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "flex flex-col gap-4",
		onSubmit: (e) => {
			e.preventDefault();
			if (!form.name.trim()) return;
			onSubmit({
				...form,
				name: form.name.trim(),
				custom: initial?.custom ?? true
			});
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "ing-name",
							children: "Nome"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "ing-name",
							value: form.name,
							onChange: (e) => setForm((f) => ({
								...f,
								name: e.target.value
							})),
							required: true
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Categoria" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: form.category,
							onValueChange: (v) => setForm((f) => ({
								...f,
								category: v
							})),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: Object.keys(CATEGORY_LABEL).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: k,
								children: CATEGORY_LABEL[k]
							}, k)) })]
						})]
					}),
					FIELDS.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: `ing-${field.key}`,
								children: field.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: `ing-${field.key}`,
								type: "number",
								step: "0.1",
								value: form[field.key],
								onChange: (e) => setNum(field.key, e.target.value)
							}),
							field.hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-muted-foreground",
								children: field.hint
							}) : null
						]
					}, field.key))
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-center gap-2 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: !!form.pacFromOther,
					onChange: (e) => setForm((f) => ({
						...f,
						pacFromOther: e.target.checked
					})),
					className: "size-4 accent-primary"
				}), "Aplicar PAC/POD também aos outros sólidos (ex.: maltodextrina)"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "outline",
					onClick: onCancel,
					children: "Cancelar"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: initial ? "Salvar" : "Cadastrar"
				})]
			})
		]
	});
}
function IngredientesPage() {
	const ingredients = useAppStore((s) => s.ingredients);
	const upsert = useAppStore((s) => s.upsertIngredient);
	const remove = useAppStore((s) => s.deleteIngredient);
	const reset = useAppStore((s) => s.resetIngredients);
	const [q, setQ] = (0, import_react.useState)("");
	const [editing, setEditing] = (0, import_react.useState)(void 0);
	const filtered = (0, import_react.useMemo)(() => {
		const term = q.trim().toLowerCase();
		return ingredients.filter((i) => !term || i.name.toLowerCase().includes(term) || CATEGORY_LABEL[i.category].toLowerCase().includes(term));
	}, [ingredients, q]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, {
			eyebrow: "Banco",
			title: "Insumos",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				size: "icon",
				className: "size-11",
				onClick: () => {
					reset();
					toast.message("Banco restaurado");
				},
				"aria-label": "Restaurar padrão",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-5" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "icon",
				className: "size-11",
				onClick: () => setEditing(null),
				"aria-label": "Novo insumo",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-5" })
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScreenBody, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-4 pt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: q,
				onChange: (e) => setQ(e.target.value),
				placeholder: "Buscar insumo…",
				className: "h-11"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "flex flex-col divide-y divide-border px-2 py-2",
			children: filtered.map((ing) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-2 px-2 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "min-w-0 flex-1 text-left",
						onClick: () => setEditing(ing),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate font-medium",
								children: ing.name
							}), ing.custom ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "secondary",
								children: "próprio"
							}) : null]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								CATEGORY_LABEL[ing.category],
								" · gord. ",
								formatNum(ing.fat, 1),
								"% · SNG ",
								formatNum(ing.sng, 1),
								"% · ",
								formatBRL(ing.costKg),
								"/kg"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon-sm",
						className: "size-11",
						onClick: () => setEditing(ing),
						"aria-label": "Editar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
					}),
					ing.custom ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon-sm",
						className: "size-11 text-primary",
						onClick: () => {
							remove(ing.id);
							toast.message("Insumo removido");
						},
						"aria-label": "Excluir",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
					}) : null
				]
			}, ing.id))
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: editing !== void 0,
			onOpenChange: (o) => {
				if (!o) setEditing(void 0);
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "max-h-[90dvh] overflow-y-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editing ? "Editar insumo" : "Novo insumo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Valores em % do peso. PAC e POD relativos à sacarose (100)." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IngredientForm, {
					initial: editing ?? null,
					onCancel: () => setEditing(void 0),
					onSubmit: (ing) => {
						upsert(ing);
						setEditing(void 0);
						toast.success("Insumo salvo");
					}
				})]
			})
		})
	] });
}
//#endregion
export { IngredientesPage as component };
