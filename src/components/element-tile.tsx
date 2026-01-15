
"use client";

import type { ElementData } from "@/lib/types";
import { isRadioactive } from "@/lib/elements";
import { cn } from "@/lib/utils";

const categoryColors: Record<string, string> = {
  "diatomic nonmetal": "bg-emerald-700 hover:bg-emerald-600",
  "noble gas": "bg-violet-700 hover:bg-violet-600",
  "alkali metal": "bg-red-700 hover:bg-red-600",
  "alkaline earth metal": "bg-orange-700 hover:bg-orange-600",
  "metalloid": "bg-teal-700 hover:bg-teal-600",
  "polyatomic nonmetal": "bg-emerald-800 hover:bg-emerald-700",
  "post-transition metal": "bg-sky-700 hover:bg-sky-600",
  "lanthanide": "bg-fuchsia-800 hover:bg-fuchsia-700",
  "actinide": "bg-purple-800 hover:bg-purple-700",
  "transition metal": "bg-amber-700 hover:bg-amber-600",
  "halogen": "bg-primary/80 hover:bg-primary",
  "unknown, probably transition metal": "bg-slate-500 hover:bg-slate-400",
  "unknown, probably post-transition metal": "bg-slate-500 hover:bg-slate-400",
  "unknown, probably metalloid": "bg-slate-500 hover:bg-slate-400",
  "unknown, predicted to be noble gas": "bg-slate-500 hover:bg-slate-400",
};

export const RadioactiveIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="#FFC107"
      className="h-4 w-4"
    >
      <circle cx="12" cy="12" r="10" fill="black" />
      <path
        d="M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 1 1 0 16z"
        fill="#FFC107"
      />
      <circle cx="12" cy="12" r="2.5" fill="black" />
      <path
        d="M12 5.5a1.5 1.5 0 0 1-3 0 1.5 1.5 0 0 1 3 0zm5.2 2.6a1.5 1.5 0 0 1 0 3 1.5 1.5 0 0 1 0-3zm-10.4 0a1.5 1.5 0 0 1 0 3 1.5 1.5 0 0 1 0-3z"
        transform="rotate(60 12 12)"
        fill="black"
      />
      <path
        d="M12 5.5a1.5 1.5 0 0 1-3 0 1.5 1.5 0 0 1 3 0zm5.2 2.6a1.5 1.5 0 0 1 0 3 1.5 1.5 0 0 1 0-3zm-10.4 0a1.5 1.5 0 0 1 0 3 1.5 1.5 0 0 1 0-3z"
        transform="rotate(180 12 12)"
        fill="black"
      />
      <path
        d="M12 5.5a1.5 1.5 0 0 1-3 0 1.5 1.5 0 0 1 3 0zm5.2 2.6a1.5 1.5 0 0 1 0 3 1.5 1.5 0 0 1 0-3zm-10.4 0a1.5 1.5 0 0 1 0 3 1.5 1.5 0 0 1 0-3z"
        transform="rotate(300 12 12)"
        fill="black"
      />
    </svg>
  );

interface ElementTileProps {
  element: ElementData;
  onClick: () => void;
}

export function ElementTile({ element, onClick }: ElementTileProps) {
  const colorClass =
    categoryColors[element.category] || "bg-slate-700 hover:bg-slate-600";
  const radioactive = isRadioactive(element);

  return (
    <button
      onClick={onClick}
      style={{ gridColumn: element.xpos, gridRow: element.ypos }}
      className={cn(
        "relative flex flex-col items-center justify-center p-1 aspect-square rounded-md shadow-md text-white transition-all duration-200 ease-in-out transform hover:scale-110 hover:shadow-lg hover:z-10 focus:outline-none focus:ring-2 focus:ring-accent focus:z-20",
        colorClass
      )}
      aria-label={element.name}
    >
      <div className="absolute top-1 left-1 text-[0.6rem] sm:text-xs opacity-70">
        {element.atomicNumber}
      </div>
      <div className="absolute top-1.5 right-1.5 flex items-center gap-1">
        {radioactive && <RadioactiveIcon />}
      </div>
      <div className="text-lg sm:text-xl md:text-2xl font-bold">{element.symbol}</div>
      <div className="text-[10px] sm:text-xs text-center break-words">{element.name}</div>
    </button>
  );
}
