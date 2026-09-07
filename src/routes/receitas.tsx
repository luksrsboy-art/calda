import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronRight, Trash2 } from "lucide-react";
import { AppShell, ScreenBody, ScreenHeader } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { TYPE_TARGETS } from "@/lib/calc";
import { useAppStore } from "@/lib/store";
import { toast } from "sonner";

export const Route = createFileRoute("/receitas")({ component: ReceitasPage });

function ReceitasPage() {
  const recipes = useAppStore((s) => s.recipes);
  const load = useAppStore((s) => s.loadRecipe);
  const remove = useAppStore((s) => s.deleteRecipe);
  const navigate = useNavigate();

  return (
    <AppShell>
      <ScreenHeader eyebrow="Arquivo" title="Receitas" />
      <ScreenBody>
        {recipes.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="font-display text-xl">Nada salvo ainda</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Na calda, toque no ícone de salvar.
            </p>
            <Button className="mt-5 h-11" onClick={() => navigate({ to: "/" })}>
              Abrir calda
            </Button>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {recipes.map((r) => {
              const type = TYPE_TARGETS.find((t) => t.id === r.type);
              const kg = r.lines.reduce((s, l) => s + l.qty, 0);
              return (
                <li key={r.id} className="flex items-center gap-1 px-2">
                  <button
                    type="button"
                    className="flex min-h-16 min-w-0 flex-1 items-center gap-3 px-2 py-3 text-left"
                    onClick={() => {
                      load(r.id);
                      navigate({ to: "/" });
                    }}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{r.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {type?.label} · {r.lines.length} itens ·{" "}
                        {kg.toLocaleString("pt-BR", {
                          maximumFractionDigits: 1,
                        })}{" "}
                        kg
                      </p>
                    </div>
                    <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                  </button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-11 text-muted-foreground hover:text-primary"
                    onClick={() => {
                      remove(r.id);
                      toast.message("Receita excluída");
                    }}
                    aria-label="Excluir"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </ScreenBody>
    </AppShell>
  );
}
