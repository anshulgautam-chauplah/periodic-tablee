"use client";

import {
  Atom,
  BookText,
  FlaskConical,
  Layers,
  Scale,
  Thermometer,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { ElementData } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

interface ElementDetailsModalProps {
  element: ElementData | null;
  isOpen: boolean;
  onClose: () => void;
}

const DetailItem = ({
  icon: Icon,
  label,
  value,
  unit,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number | null;
  unit?: string;
}) => (
  <div className="flex items-start gap-4">
    <Icon className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
    <div>
      <p className="font-semibold text-foreground">{label}</p>
      <p className="text-sm text-muted-foreground">
        {value ?? "N/A"}
        {value && unit ? ` ${unit}` : ""}
      </p>
    </div>
  </div>
);

export function ElementDetailsModal({
  element,
  isOpen,
  onClose,
}: ElementDetailsModalProps) {
  if (!element) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-5xl bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-primary flex items-center gap-4">
            <span>{element.name}</span>
            <span className="text-5xl font-black text-foreground">
              {element.symbol}
            </span>
          </DialogTitle>
          <DialogDescription asChild>
            <div className="flex justify-between items-center pt-2">
              <span>Atomic Number: {element.atomicNumber}</span>
              <Badge variant="secondary" className="capitalize">
                {element.category}
              </Badge>
            </div>
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
          <DetailItem
            icon={Atom}
            label="Atomic Mass"
            value={element.atomicMass}
            unit="u"
          />
          <DetailItem
            icon={Scale}
            label="Density"
            value={element.density}
            unit="g/cm³"
          />
          <DetailItem
            icon={Thermometer}
            label="Melting Point"
            value={element.meltingPoint}
            unit="K"
          />
          <DetailItem
            icon={Thermometer}
            label="Boiling Point"
            value={element.boilingPoint}
            unit="K"
          />
          <DetailItem
            icon={Layers}
            label="Electron Configuration"
            value={element.electronConfiguration}
          />
          <DetailItem
            icon={BookText}
            label="Description"
            value={element.description}
          />
          <DetailItem icon={FlaskConical} label="Uses" value={element.uses} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
