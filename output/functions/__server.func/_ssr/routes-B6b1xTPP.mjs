import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as Save, f as Ellipsis, i as Search, l as Minus, o as RotateCcw, p as Copy, r as Trash2, s as Plus, u as FolderPlus } from "../_libs/lucide-react.mjs";
import { a as ScreenHeader, c as formatNum, d as useAppStore, i as ScreenBody, l as formatPct, n as Button, o as cn, r as CATEGORY_LABEL, s as formatBRL, t as AppShell } from "./button-CjfsEkO_.mjs";
import { a as Separator2, i as Root2, n as Item2, o as Trigger, r as Portal2, t as Content2 } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
import { a as DialogHeader, c as Label, d as SelectItem, f as SelectTrigger, i as DialogDescription, l as Select, n as Dialog, o as DialogTitle, p as SelectValue, r as DialogContent, s as Input, t as Badge, u as SelectContent } from "./select-BbZXn1Gn.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as sngForFat, i as rangeStatus, n as balanceMix, o as targetsFor, r as diagnose, t as TYPE_TARGETS } from "./calc-S_bLVVqX.mjs";
import { i as Trigger$1, n as Portal, r as Root2$1, t as Content2$1 } from "../_libs/radix-ui__react-popover.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B6b1xTPP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Gauge({ label, value, unit = "%", range, hint }) {
	const span = Math.max(range.max * 1.35, range.min + 4, 8);
	const pos = Math.min(100, Math.max(0, value / span * 100));
	const zoneLeft = range.min / span * 100;
	const zoneWidth = (range.max - range.min) / span * 100;
	const status = rangeStatus(value, range);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-2 rounded-lg bg-secondary/60 p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: cn("font-mono text-lg tabular-nums leading-none", status === "ok" && "text-ok", status === "low" && "text-warn", status === "high" && "text-primary"),
					children: [formatNum(value, 2), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-0.5 text-[11px] text-muted-foreground",
						children: unit
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-2 overflow-hidden rounded-full bg-border/80",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-y-0 bg-ok/25",
					style: {
						left: `${zoneLeft}%`,
						width: `${zoneWidth}%`
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card", status === "ok" && "bg-ok", status === "low" && "bg-warn", status === "high" && "bg-primary", status === "empty" && "bg-muted-foreground"),
					style: { left: `${pos}%` }
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between text-[10px] tabular-nums text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"alvo ",
					formatNum(range.min, 0),
					"–",
					formatNum(range.max, 0)
				] }), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hint }) : null]
			})
		]
	});
}
function BalancePanel({ totals, type }) {
	const t = targetsFor(type);
	const dx = diagnose(totals, type);
	const suggested = sngForFat(totals.fat);
	const parts = [
		{
			key: "água",
			value: totals.water,
			color: "bg-muted-foreground/35"
		},
		{
			key: "gordura",
			value: totals.fat,
			color: "bg-primary/80"
		},
		{
			key: "SNG",
			value: totals.sng,
			color: "bg-ok/80"
		},
		{
			key: "açúcar",
			value: totals.sugars,
			color: "bg-warn/80"
		},
		{
			key: "outros",
			value: totals.otherSolids,
			color: "bg-foreground/50"
		}
	];
	const issues = dx.filter((d) => d.tone !== "ok");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 px-4 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-widest text-muted-foreground",
					children: "Tipo"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-semibold",
					children: t.label
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-right font-mono text-sm tabular-nums",
					children: [formatBRL(totals.costPerKg), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs text-muted-foreground",
						children: "por kg"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-2.5 overflow-hidden rounded-full bg-secondary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-full w-full",
					children: parts.map((p) => p.value > .05 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("h-full", p.color),
						style: { width: `${p.value}%` },
						title: `${p.key} ${p.value.toFixed(1)}%`
					}, p.key) : null)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-wrap gap-x-3 gap-y-1 text-xs uppercase tracking-wider text-muted-foreground",
				children: parts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-2 rounded-full", p.color) }),
						p.key,
						" ",
						formatNum(p.value, 1),
						"%"
					]
				}, p.key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, {
						label: "Gordura",
						value: totals.fat,
						range: t.fat
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, {
						label: "SNG",
						value: totals.sng,
						range: t.sng
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, {
						label: "Açúcares",
						value: totals.sugars,
						range: t.sugars
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, {
						label: "Sólidos",
						value: totals.totalSolids,
						range: t.totalSolids
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, {
						label: "PAC adoçante",
						value: totals.pac,
						unit: "",
						range: t.pac
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, {
						label: "POD anticong.",
						value: totals.pod,
						unit: "",
						range: t.pod
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "grid grid-cols-2 gap-x-4 gap-y-2 rounded-lg bg-card p-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Proteína",
						value: formatPct(totals.protein)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Lactose",
						value: formatPct(totals.lactose)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Água",
						value: formatPct(totals.water)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Ponto de soro",
						value: formatPct(totals.serumPoint, 1)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted-foreground",
				children: [
					"Para ",
					formatNum(totals.fat, 1),
					"% de gordura, SNG clássico",
					" ",
					formatNum(suggested.min, 1),
					"–",
					formatNum(suggested.max, 1),
					"%."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-2 font-display text-lg font-semibold",
					children: "Diagnóstico"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-sm text-muted-foreground",
					children: t.blurb
				}),
				issues.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-lg bg-ok/10 px-3 py-3 text-sm text-ok",
					children: "Calda equilibrada. Pode produzir."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-2",
					children: issues.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-lg bg-card px-3 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: d.tone === "bad" ? "bad" : "warn",
								children: d.tone === "bad" ? "atenção" : "ajuste"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-medium",
								children: d.title
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs leading-relaxed text-muted-foreground",
							children: d.detail
						})]
					}, d.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-1.5",
					children: dx.filter((d) => d.tone === "ok").map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "ok",
						children: d.title.replace(" no alvo", "")
					}, d.id))
				})
			] })
		]
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs uppercase tracking-wider text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "font-mono tabular-nums",
		children: value
	})] });
}
var COLS = [
	{
		key: "pct",
		label: "%"
	},
	{
		key: "fat",
		label: "Gord"
	},
	{
		key: "sng",
		label: "SNG"
	},
	{
		key: "sugars",
		label: "Açúc"
	},
	{
		key: "lactose",
		label: "Lact"
	},
	{
		key: "protein",
		label: "Prot"
	},
	{
		key: "pac",
		label: "PAC"
	},
	{
		key: "pod",
		label: "POD"
	}
];
function ContribTable({ result }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-4 pb-2 pt-3 text-sm text-muted-foreground",
			children: "% da calda × composição de cada insumo."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[36rem] border-collapse text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "text-left text-xs uppercase tracking-wider text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "sticky left-0 bg-background px-4 py-2 font-medium",
								children: "Insumo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-2 py-2 text-right font-medium",
								children: "kg"
							}),
							COLS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-2 py-2 text-right font-medium",
								children: c.label
							}, c.key))
						]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: result.lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t border-border/70",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "sticky left-0 bg-background px-4 py-2.5 font-medium",
								children: line.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-2.5 text-right font-mono tabular-nums",
								children: formatNum(line.qty, 2)
							}),
							COLS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-2.5 text-right font-mono tabular-nums text-muted-foreground",
								children: formatNum(line[c.key], 2)
							}, c.key))
						]
					}, line.lineId)) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t-2 border-foreground/20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "sticky left-0 bg-background px-4 py-3 font-semibold",
								children: "Total"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-3 text-right font-mono font-semibold tabular-nums",
								children: formatNum(result.totals.totalQty, 2)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-3 text-right font-mono font-semibold tabular-nums",
								children: formatNum(100, 2)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-3 text-right font-mono font-semibold tabular-nums",
								children: formatNum(result.totals.fat, 2)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-3 text-right font-mono font-semibold tabular-nums",
								children: formatNum(result.totals.sng, 2)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-3 text-right font-mono font-semibold tabular-nums",
								children: formatNum(result.totals.sugars, 2)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-3 text-right font-mono font-semibold tabular-nums",
								children: formatNum(result.totals.lactose, 2)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-3 text-right font-mono font-semibold tabular-nums",
								children: formatNum(result.totals.protein, 2)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-3 text-right font-mono font-semibold tabular-nums",
								children: formatNum(result.totals.pac, 2)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-3 text-right font-mono font-semibold tabular-nums",
								children: formatNum(result.totals.pod, 2)
							})
						]
					}) })
				]
			})
		})]
	});
}
function KpiStrip({ totals, type }) {
	const t = targetsFor(type);
	const cells = [
		{
			label: "Gord.",
			value: totals.fat,
			range: t.fat,
			unit: "%"
		},
		{
			label: "SNG",
			value: totals.sng,
			range: t.sng,
			unit: "%"
		},
		{
			label: "Açúc.",
			value: totals.sugars,
			range: t.sugars,
			unit: "%"
		},
		{
			label: "Sólidos",
			value: totals.totalSolids,
			range: t.totalSolids,
			unit: "%"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid shrink-0 grid-cols-4 border-b border-border bg-card",
		children: cells.map((c) => {
			const st = rangeStatus(c.value, c.range);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center gap-0.5 px-1 py-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: cn("font-mono text-base font-medium tabular-nums leading-none", st === "ok" && "text-ok", st === "low" && "text-warn", st === "high" && "text-primary"),
					children: [formatNum(c.value, 1), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: c.unit
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs uppercase tracking-wider text-muted-foreground",
					children: c.label
				})]
			}, c.label);
		})
	});
}
var DropdownMenu = Root2;
var DropdownMenuTrigger = Trigger;
function DropdownMenuContent({ className, sideOffset = 6, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
		sideOffset,
		className: cn("z-50 min-w-44 overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-[var(--shadow-card)]", className),
		...props
	}) });
}
function DropdownMenuItem({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item2, {
		className: cn("relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-2 text-sm outline-none focus:bg-secondary data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
		...props
	});
}
function DropdownMenuSeparator({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator2, {
		className: cn("-mx-1 my-1 h-px bg-border", className),
		...props
	});
}
function MixerMenu() {
	const saveCurrent = useAppStore((s) => s.saveCurrent);
	const saveAs = useAppStore((s) => s.saveAs);
	const loadVideoExample = useAppStore((s) => s.loadVideoExample);
	const newRecipe = useAppStore((s) => s.newRecipe);
	const current = useAppStore((s) => s.current);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "ghost",
			size: "icon",
			className: "size-11",
			onClick: () => {
				saveCurrent();
				toast.success("Receita salva");
			},
			"aria-label": "Salvar",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-5" })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				size: "icon",
				className: "size-11",
				"aria-label": "Mais",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "size-5" })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
			align: "end",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
					onSelect: () => {
						setName(`${current.name} (cópia)`);
						setOpen(true);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), "Salvar como"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
					onSelect: () => newRecipe(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderPlus, { className: "size-4" }), "Nova calda"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
					onSelect: () => {
						loadVideoExample();
						toast.message("Exemplo do vídeo");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" }), "Exemplo do vídeo"]
				})
			]
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open,
			onOpenChange: setOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Salvar como" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Cópia da calda atual neste aparelho." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "save-as-name",
						children: "Nome"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "save-as-name",
						value: name,
						onChange: (e) => setName(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => setOpen(false),
						children: "Cancelar"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => {
							saveAs(name.trim() || "Nova calda");
							setOpen(false);
							toast.success("Cópia salva");
						},
						children: "Salvar"
					})]
				})
			] })
		})
	] });
}
var Popover = Root2$1;
var PopoverTrigger = Trigger$1;
function PopoverContent({ className, align = "start", sideOffset = 6, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2$1, {
		align,
		sideOffset,
		className: cn("z-50 w-80 rounded-lg border border-border bg-popover p-0 text-popover-foreground shadow-[var(--shadow-card)] outline-none", className),
		...props
	}) });
}
function AddIngredient() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [q, setQ] = (0, import_react.useState)("");
	const ingredients = useAppStore((s) => s.ingredients);
	const lines = useAppStore((s) => s.current.lines);
	const addLine = useAppStore((s) => s.addLine);
	const used = (0, import_react.useMemo)(() => new Set(lines.map((l) => l.ingredientId)), [lines]);
	const filtered = (0, import_react.useMemo)(() => {
		const term = q.trim().toLowerCase();
		return ingredients.filter((i) => {
			if (used.has(i.id)) return false;
			if (!term) return true;
			return i.name.toLowerCase().includes(term) || CATEGORY_LABEL[i.category].toLowerCase().includes(term);
		});
	}, [
		ingredients,
		q,
		used
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: (v) => {
			setOpen(v);
			if (!v) setQ("");
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "h-11 w-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Adicionar insumo"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
			className: "w-[min(22rem,calc(100vw-2rem))] p-0",
			align: "start",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 border-b border-border px-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					autoFocus: true,
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Buscar matéria-prima…",
					className: "h-11 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-h-72 overflow-y-auto p-1",
				children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-3 py-6 text-center text-sm text-muted-foreground",
					children: "Nada encontrado. Cadastre em Ingredientes."
				}) : filtered.map((ing) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						addLine(ing.id, 0);
						setOpen(false);
						setQ("");
					},
					className: cn("flex w-full items-center justify-between rounded-sm px-3 py-2.5 text-left text-sm hover:bg-secondary"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ing.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] uppercase tracking-wider text-muted-foreground",
						children: CATEGORY_LABEL[ing.category]
					})]
				}, ing.id))
			})]
		})]
	});
}
function RecipeEditor({ result }) {
	const current = useAppStore((s) => s.current);
	const ingredients = useAppStore((s) => s.ingredients);
	const setType = useAppStore((s) => s.setType);
	const setName = useAppStore((s) => s.setName);
	const updateQty = useAppStore((s) => s.updateQty);
	const removeLine = useAppStore((s) => s.removeLine);
	const scaleTo = useAppStore((s) => s.scaleTo);
	const [lote, setLote] = (0, import_react.useState)("100");
	const byId = new Map(ingredients.map((i) => [i.id, i]));
	const contribByLine = new Map(result.lines.map((l) => [l.lineId, l]));
	const bump = (id, qty, delta) => {
		updateQty(id, Math.round((qty + delta) * 1e3) / 1e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 px-4 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "recipe-name",
					children: "Nome"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "recipe-name",
					value: current.name,
					onChange: (e) => setName(e.target.value),
					className: "h-11",
					placeholder: "Nome da calda"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: current.type,
				onValueChange: (v) => setType(v),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
					className: "h-11",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: TYPE_TARGETS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: t.id,
					children: t.label
				}, t.id)) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddIngredient, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2",
				children: current.lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-lg border border-dashed border-border px-4 py-12 text-center text-sm text-muted-foreground",
					children: "Toque em adicionar e monte a fórmula."
				}) : current.lines.map((line) => {
					const ing = byId.get(line.ingredientId);
					const c = contribByLine.get(line.id);
					const qty = Number((Math.round(line.qty * 1e3) / 1e3).toFixed(3));
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-lg bg-card px-3 py-2.5 shadow-[var(--shadow-card)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate font-medium leading-tight",
									children: ing?.name ?? "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [ing ? CATEGORY_LABEL[ing.category] : "", c ? ` · ${formatPct(c.pct, 1)}` : ""]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								size: "icon-sm",
								className: "size-11 shrink-0 text-muted-foreground hover:text-primary",
								onClick: () => removeLine(line.id),
								"aria-label": "Remover",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "secondary",
									size: "icon",
									className: "size-11",
									onClick: () => bump(line.id, line.qty, -.1),
									"aria-label": "Diminuir",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										inputMode: "decimal",
										min: 0,
										step: .1,
										value: qty,
										onChange: (e) => updateQty(line.id, Number(e.target.value) || 0),
										className: "h-11 pr-9 text-center font-mono tabular-nums",
										"aria-label": `Quantidade de ${ing?.name ?? "ingrediente"}`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground",
										children: "kg"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "secondary",
									size: "icon",
									className: "size-11",
									onClick: () => bump(line.id, line.qty, .1),
									"aria-label": "Aumentar",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
								})
							]
						})]
					}, line.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between rounded-lg bg-secondary px-3 py-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted-foreground",
					children: "Total"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono text-base tabular-nums",
					children: [formatNum(result.totals.totalQty, 2), " kg"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 pb-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "lote",
						type: "number",
						min: .1,
						step: 1,
						value: lote,
						onChange: (e) => setLote(e.target.value),
						className: "h-11 flex-1 tabular-nums",
						"aria-label": "Escalar para"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted-foreground",
						children: "kg"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						className: "h-11",
						onClick: () => {
							const v = Number(lote.replace(",", "."));
							if (v > 0) scaleTo(v);
						},
						children: "Escalar"
					})
				]
			})
		]
	});
}
var TABS = [
	{
		id: "formula",
		label: "Fórmula"
	},
	{
		id: "balanco",
		label: "Balanço"
	},
	{
		id: "tabela",
		label: "Tabela"
	}
];
function Home() {
	const current = useAppStore((s) => s.current);
	const ingredients = useAppStore((s) => s.ingredients);
	const result = balanceMix(current.lines, ingredients);
	const [tab, setTab] = (0, import_react.useState)("formula");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, {
			eyebrow: "Caldaria",
			title: current.name || "Nova calda",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MixerMenu, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiStrip, {
			totals: result.totals,
			type: current.type
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "shrink-0 border-b border-border bg-card px-3 py-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 rounded-md bg-secondary p-1",
				children: TABS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTab(t.id),
					className: cn("h-9 rounded-sm text-sm font-medium transition-colors", tab === t.id ? "bg-card text-foreground shadow-[var(--shadow-card)]" : "text-muted-foreground"),
					children: t.label
				}, t.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScreenBody, { children: [
			tab === "formula" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecipeEditor, { result }) : null,
			tab === "balanco" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BalancePanel, {
				totals: result.totals,
				type: current.type
			}) : null,
			tab === "tabela" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContribTable, { result }) : null
		] })
	] });
}
//#endregion
export { Home as component };
