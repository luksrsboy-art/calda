import { y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { m as ChevronRight, r as Trash2 } from "../_libs/lucide-react.mjs";
import { a as ScreenHeader, d as useAppStore, i as ScreenBody, n as Button, t as AppShell } from "./button-CjfsEkO_.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as TYPE_TARGETS } from "./calc-S_bLVVqX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/receitas-Ct_nrhwB.js
var import_jsx_runtime = require_jsx_runtime();
function ReceitasPage() {
	const recipes = useAppStore((s) => s.recipes);
	const load = useAppStore((s) => s.loadRecipe);
	const remove = useAppStore((s) => s.deleteRecipe);
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, {
		eyebrow: "Arquivo",
		title: "Receitas"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenBody, { children: recipes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-6 py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xl",
				children: "Nada salvo ainda"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: "Na calda, toque no ícone de salvar."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-5 h-11",
				onClick: () => navigate({ to: "/" }),
				children: "Abrir calda"
			})
		]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "divide-y divide-border",
		children: recipes.map((r) => {
			const type = TYPE_TARGETS.find((t) => t.id === r.type);
			const kg = r.lines.reduce((s, l) => s + l.qty, 0);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-1 px-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "flex min-h-16 min-w-0 flex-1 items-center gap-3 px-2 py-3 text-left",
					onClick: () => {
						load(r.id);
						navigate({ to: "/" });
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate font-medium",
							children: r.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								type?.label,
								" · ",
								r.lines.length,
								" itens ·",
								" ",
								kg.toLocaleString("pt-BR", { maximumFractionDigits: 1 }),
								" ",
								"kg"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4 shrink-0 text-muted-foreground" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					className: "size-11 text-muted-foreground hover:text-primary",
					onClick: () => {
						remove(r.id);
						toast.message("Receita excluída");
					},
					"aria-label": "Excluir",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
				})]
			}, r.id);
		})
	}) })] });
}
//#endregion
export { ReceitasPage as component };
