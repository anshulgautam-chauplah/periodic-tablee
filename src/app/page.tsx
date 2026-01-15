
"use client";

import { useState } from "react";
import Image from "next/image";
import type { ElementData } from "@/lib/types";
import { elements } from "@/lib/elements";
import { ElementTile, RadioactiveIcon } from "@/components/element-tile";
import { ElementDetailsModal } from "@/components/element-details-modal";
import { LanthanideActinidePlaceholder } from "@/components/lanthanide-actinide-placeholder";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export default function Home() {
  const [selectedElement, setSelectedElement] = useState<ElementData | null>(
    null
  );
  const [easterEggClicks, setEasterEggClicks] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  const handleEasterEggClick = () => {
    const newClickCount = easterEggClicks + 1;
    setEasterEggClicks(newClickCount);
    if (newClickCount >= 5) {
      setShowEasterEgg(true);
      setEasterEggClicks(0); // Reset for next time
    }
  };


  return (
    <main className="min-h-screen p-4 sm:p-6 md:p-8 flex flex-col">
      <header className="text-center mb-4">
        <h1 
          className="text-4xl md:text-5xl font-bold font-headline text-primary cursor-pointer"
          onClick={handleEasterEggClick}
        >
          Periodic Table
        </h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Click on any element to discover its properties. The periodic table, a gateway to the building blocks of the universe.
        </p>
      </header>

      <div className="w-full flex-1 overflow-auto rounded-lg border">
        <div
          className="grid gap-1 p-4"
          style={{ 
            gridTemplateColumns: `repeat(18, minmax(60px, 1fr))`,
          }}
        >
          {elements.map((element) => (
            <ElementTile
              key={element.atomicNumber}
              element={element}
              onClick={() => setSelectedElement(element)}
            />
          ))}
          <LanthanideActinidePlaceholder ypos={6} label="57-71" />
          <LanthanideActinidePlaceholder ypos={7} label="89-103" />
        </div>
      </div>
      <ElementDetailsModal
        element={selectedElement}
        isOpen={!!selectedElement}
        onClose={() => setSelectedElement(null)}
      />
      <div 
        className="fixed bottom-4 right-4 flex items-center gap-2 text-sm text-muted-foreground bg-card p-2 rounded-md border shadow-md"
      >
        <RadioactiveIcon />
        <span>Indicates a radioactive element</span>
      </div>

      <Dialog open={showEasterEgg} onOpenChange={setShowEasterEgg}>
        <DialogContent className="p-0 border-0 bg-transparent shadow-none max-w-fit">
          <Image
            src="/hidden_image.png"
            alt="Easter Egg"
            width={500}
            height={500}
            className="rounded-lg"
          />
        </DialogContent>
      </Dialog>
    </main>
  );
}
