export type Direction = "up" | "down" | "flat";
export type Flag = "BUY NOW" | "WAIT" | "HOLD";
export type Confidence = "High" | "Medium";

export interface Signal {
  name: string;
  direction: Direction;
  read: string;
}

export interface ProductLine {
  id: string;
  name: string;
  vertical: string;
  flag: Flag;
  signals: Signal[];
  call: string;
  confidence: Confidence;
  rationale: string;
  series: number[];
}

export const productLines: ProductLine[] = [
  {
    id: "tio2",
    name: "Titanium Dioxide (Rutile)",
    vertical: "Coatings and Paints",
    flag: "WAIT",
    signals: [
      { name: "Feedstock", direction: "down", read: "Ore prices softening." },
      {
        name: "FX (USD/INR)",
        direction: "flat",
        read: "Rupee steady this month.",
      },
      {
        name: "Freight",
        direction: "down",
        read: "Container rates easing on this lane.",
      },
    ],
    call: "Wait 2 to 3 weeks.",
    confidence: "High",
    rationale:
      "Ore and ocean freight are both softening with a stable rupee, so landed cost should be lower if you hold non-urgent buys.",
    series: [104, 103, 103, 102, 101, 101, 100, 99, 99, 98, 97, 96],
  },
  {
    id: "epoxy",
    name: "Epoxy Resin",
    vertical: "Adhesives and Coatings",
    flag: "BUY NOW",
    signals: [
      { name: "Feedstock", direction: "up", read: "Crude and BPA both climbing." },
      {
        name: "FX (USD/INR)",
        direction: "up",
        read: "Rupee weakening past recent range.",
      },
      { name: "Freight", direction: "up", read: "Freight ticking higher." },
    ],
    call: "Buy now.",
    confidence: "High",
    rationale:
      "All three signals are pushing landed cost up at once, so waiting is likely to cost more.",
    series: [92, 93, 94, 95, 96, 98, 99, 101, 103, 105, 107, 109],
  },
  {
    id: "acrylic",
    name: "Acrylic Emulsion",
    vertical: "Coatings and Paints",
    flag: "BUY NOW",
    signals: [
      { name: "Feedstock", direction: "up", read: "Propylene firm." },
      { name: "FX (USD/INR)", direction: "up", read: "Rupee soft." },
      { name: "Freight", direction: "flat", read: "Freight steady." },
    ],
    call: "Buy near-term cover now.",
    confidence: "Medium",
    rationale:
      "Propylene is firm and the rupee is soft. Freight is neutral, so cover near-term needs but you can stagger the rest.",
    series: [97, 98, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107],
  },
  {
    id: "carbon-black",
    name: "Carbon Black (N330)",
    vertical: "Rubber",
    flag: "WAIT",
    signals: [
      {
        name: "Feedstock",
        direction: "down",
        read: "Feedstock easing with crude.",
      },
      { name: "FX (USD/INR)", direction: "flat", read: "Rupee steady." },
      { name: "Freight", direction: "down", read: "Rates lower." },
    ],
    call: "Wait.",
    confidence: "Medium",
    rationale:
      "Feedstock and freight are easing, so a better window is opening for non-urgent volume.",
    series: [106, 105, 105, 104, 103, 102, 102, 101, 100, 99, 98, 97],
  },
  {
    id: "toluene",
    name: "Toluene (Solvent)",
    vertical: "Multiple verticals",
    flag: "HOLD",
    signals: [
      { name: "Feedstock", direction: "flat", read: "Mixed signals." },
      { name: "FX (USD/INR)", direction: "flat", read: "Rupee steady." },
      { name: "Freight", direction: "flat", read: "No clear move." },
    ],
    call: "Neutral, buy to need.",
    confidence: "Medium",
    rationale:
      "Signals are offsetting with no clear direction, so buy to immediate requirement rather than position.",
    series: [100, 101, 100, 99, 100, 101, 100, 100, 101, 100, 99, 100],
  },
  {
    id: "fatty-alcohols",
    name: "Fatty Alcohols (Surfactant feedstock)",
    vertical: "Home and Personal Care",
    flag: "BUY NOW",
    signals: [
      {
        name: "Feedstock",
        direction: "up",
        read: "Palm-based oleochemicals rising.",
      },
      { name: "FX (USD/INR)", direction: "up", read: "Rupee weakening." },
      { name: "Freight", direction: "up", read: "Freight up on the lane." },
    ],
    call: "Buy now.",
    confidence: "High",
    rationale:
      "Oleochemical feedstock is rising seasonally with a soft rupee and higher freight, so lock requirements now.",
    series: [95, 96, 97, 97, 99, 100, 102, 103, 105, 106, 108, 110],
  },
];
