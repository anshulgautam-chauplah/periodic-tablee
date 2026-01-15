"use client";

import { cn } from "@/lib/utils";

interface LanthanideActinidePlaceholderProps {
  ypos: number;
  label: string;
}

export function LanthanideActinidePlaceholder({ ypos, label }: LanthanideActinidePlaceholderProps) {
  return (
    <div
      style={{ gridColumn: 3, gridRow: ypos }}
      className={cn(
        "relative flex flex-col items-center justify-center p-1 aspect-square rounded-md bg-slate-800 text-white text-center"
      )}
    >
      <div className="text-xs">{label}</div>
    </div>
  );
}
