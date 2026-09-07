import { useState } from "react";
import { Copy, Ellipsis, FolderPlus, RotateCcw, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/lib/store";
import { toast } from "sonner";

export function MixerMenu() {
  const saveCurrent = useAppStore((s) => s.saveCurrent);
  const saveAs = useAppStore((s) => s.saveAs);
  const loadVideoExample = useAppStore((s) => s.loadVideoExample);
  const newRecipe = useAppStore((s) => s.newRecipe);
  const current = useAppStore((s) => s.current);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="size-11"
        onClick={() => {
          saveCurrent();
          toast.success("Receita salva");
        }}
        aria-label="Salvar"
      >
        <Save className="size-5" />
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="size-11" aria-label="Mais">
            <Ellipsis className="size-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onSelect={() => {
              setName(`${current.name} (cópia)`);
              setOpen(true);
            }}
          >
            <Copy className="size-4" />
            Salvar como
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => newRecipe()}>
            <FolderPlus className="size-4" />
            Nova calda
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={() => {
              loadVideoExample();
              toast.message("Exemplo do vídeo");
            }}
          >
            <RotateCcw className="size-4" />
            Exemplo do vídeo
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Salvar como</DialogTitle>
            <DialogDescription>Cópia da calda atual neste aparelho.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-2">
            <Label htmlFor="save-as-name">Nome</Label>
            <Input
              id="save-as-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button
              onClick={() => {
                saveAs(name.trim() || "Nova calda");
                setOpen(false);
                toast.success("Cópia salva");
              }}
            >
              Salvar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
