import { Link, useRouterState } from "@tanstack/react-router";
import { Beaker, BookOpen, FlaskConical } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/store";

const NAV = [
  { to: "/", label: "Calda", icon: FlaskConical },
  { to: "/ingredientes", label: "Insumos", icon: Beaker },
  { to: "/receitas", label: "Receitas", icon: BookOpen },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    void useAppStore.persist.rehydrate();
  }, []);

  return (
    <div className="flex min-h-dvh justify-center bg-stage">
      <div className="relative flex h-dvh w-full max-w-md flex-col overflow-hidden bg-background text-foreground shadow-[var(--shadow-card)]">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>

        <nav className="shrink-0 border-t border-border bg-card pb-[env(safe-area-inset-bottom)]">
          <div className="grid grid-cols-3 pr-16">
            {NAV.map((item) => {
              const active =
                item.to === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium",
                    active ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  <item.icon className="size-5" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}

export function ScreenHeader({
  eyebrow,
  title,
  actions,
}: {
  eyebrow?: string;
  title: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="flex shrink-0 items-center gap-3 border-b border-border bg-card px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
      <div className="min-w-0 flex-1">
        {eyebrow ? (
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            {eyebrow}
          </p>
        ) : null}
        <div className="truncate font-display text-xl font-semibold leading-tight">
          {title}
        </div>
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
    </header>
  );
}

export function ScreenBody({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
  );
}
