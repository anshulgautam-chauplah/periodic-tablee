export type ElementData = {
  atomicNumber: number;
  symbol: string;
  name: string;
  atomicMass: number;
  category: string;
  electronConfiguration: string;
  meltingPoint: number | null;
  boilingPoint: number | null;
  density: number | null;
  description: string;
  uses: string;
  xpos: number;
  ypos: number;
  phase: 'Gas' | 'Liquid' | 'Solid';
};
