'use client';

import type { FeePayment, Group } from '@/lib/definitions';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download } from 'lucide-react';

type FeeReceiptDialogProps = {
  fee: FeePayment;
  group: Group;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

const ReceiptRow = ({ label, value, isTotal = false }: { label: string; value: number | undefined; isTotal?: boolean }) => {
  if (value === undefined || value === 0) return null;
  return (
    <div className={`flex justify-between items-center ${isTotal ? 'font-bold text-lg' : 'text-sm'}`}>
      <span className={isTotal ? '' : 'text-muted-foreground'}>{label}</span>
      <span>${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
    </div>
  );
};


export function FeeReceiptDialog({ fee, group, isOpen, onOpenChange }: FeeReceiptDialogProps) {
  const statusConfig = {
    'Pagado': 'bg-green-100 text-green-800',
    'Pendiente': 'bg-yellow-100 text-yellow-800',
    'Vencido': 'bg-red-100 text-red-800',
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline">Recibo de Cuota #{fee.feeNumber}</DialogTitle>
          <DialogDescription>
            Grupo ID {group.id} - Capital USD {group.capital.toLocaleString('en-US')}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
            <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Fecha de Pago</span>
                <span className="font-medium">{fee.date}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Estado</span>
                <Badge variant="outline" className={`${statusConfig[fee.status]} font-semibold`}>{fee.status}</Badge>
            </div>

            <Separator />

            <div className="space-y-2">
                <h4 className="font-semibold">Débitos</h4>
                <ReceiptRow label="Alícuota Pura" value={fee.alicuota} />
                <ReceiptRow label="Gastos Administrativos (IVA incl.)" value={fee.gastosAdmin} />
                <ReceiptRow label="Seguro de Vida" value={fee.seguroVida} />
                <ReceiptRow label="Cargo Suscripción (IVA incl.)" value={fee.suscripcion} />
                <ReceiptRow label="Licitación Ofertada" value={fee.licitacion} />
                <ReceiptRow label="Intereses por Mora" value={fee.mora} />
                <ReceiptRow label="Seguro de Caución" value={fee.seguroCaucion} />
            </div>

            {fee.ajuste && (
                <div className="space-y-2">
                    <h4 className="font-semibold">Créditos/Ajustes</h4>
                    <ReceiptRow label={fee.ajuste.description} value={fee.ajuste.amount} />
                </div>
            )}
            
            <Separator />
            
            <ReceiptRow label="Total Pagado" value={fee.total} isTotal />

        </div>

        <DialogFooter>
          <Button variant="outline" className="w-full">
            <Download className="mr-2 h-4 w-4" />
            Descargar PDF
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
