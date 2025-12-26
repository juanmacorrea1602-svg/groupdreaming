'use client';

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { PlusCircle } from "lucide-react";
import { useState } from "react";
import { groups, getMyGroups } from "@/lib/data"; // Using mock data for simulation

export function CreateGroupDialog() {
  const [open, setOpen] = useState(false);
  const [capital, setCapital] = useState('');
  const [term, setTerm] = useState('');
  const { toast } = useToast();
  const myGroups = getMyGroups();


  const handleCreateGroup = () => {
    if (myGroups.length >= 5) {
      toast({
        variant: "destructive",
        title: "Límite de grupos alcanzado",
        description: "Ya eres miembro de 5 grupos. No puedes unirte a más.",
      });
      setOpen(false);
      return;
    }

    const capitalNum = parseInt(capital);
    const termNum = parseInt(term);

    if (isNaN(capitalNum) || isNaN(termNum) || capitalNum <= 0 || termNum <= 0) {
      toast({
        variant: "destructive",
        title: "Datos inválidos",
        description: "Por favor, ingresa un capital y plazo válidos.",
      });
      return;
    }

    const openGroup = groups.find(
      g => g.capital === capitalNum && g.term === termNum && g.status === 'Abierto'
    );

    if (openGroup) {
      toast({
        title: "Grupo existente",
        description: `Ya existe un grupo abierto (ID: ${openGroup.id}). ¡Únete para completarlo más rápido!`,
      });
    } else {
        const fullGroup = groups.find(
            g => g.capital === capitalNum && g.term === termNum && (g.status === 'Pendiente' || g.status === 'Activo')
        );

        if (fullGroup) {
             toast({
                title: "Grupo lleno, creando alternativa",
                description: "Se creó un nuevo grupo abierto con las mismas características para que puedas unirte.",
            });
        } else {
            toast({
                title: "¡Éxito!",
                description: "Nuevo grupo creado. Serás redirigido en breve.",
            });
        }
    }
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Crear Grupo
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Crear Nuevo Grupo</DialogTitle>
          <DialogDescription>
            Define el capital y el plazo para tu nuevo grupo de inversión.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="capital" className="text-right">
              Capital (USD)
            </Label>
            <Input
              id="capital"
              type="number"
              value={capital}
              onChange={(e) => setCapital(e.target.value)}
              className="col-span-3"
              placeholder="Ej: 50000"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="term" className="text-right">
              Plazo (cuotas)
            </Label>
            <Input
              id="term"
              type="number"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="col-span-3"
              placeholder="Ej: 60"
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleCreateGroup} className="w-full">Crear Grupo</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
