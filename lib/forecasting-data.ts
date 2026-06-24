export type Status =
  | "HEALTHY"
  | "STOCKOUT RISK"
  | "DEAD STOCK"
  | "OVERSTOCK";

export type VerticalFilter =
  | "All"
  | "Coatings"
  | "Adhesives"
  | "Personal Care"
  | "Rubber"
  | "Other";

export interface Sku {
  id: string;
  name: string;
  vertical: Exclude<VerticalFilter, "All">;
  stock: number;
  demand: number;
  cover: number;
  status: Status;
  rec: string;
  rationale: string;
  impact: string;
  history: number[];
  forecast: number[];
}

export const skus: Sku[] = [
  {
    id: "tio2-r902",
    name: "Titanium Dioxide R-902",
    vertical: "Coatings",
    stock: 18,
    demand: 9.5,
    cover: 1.9,
    status: "HEALTHY",
    rec: "Reorder 12 MT, place in ~2 weeks",
    rationale:
      "Demand is trending up and cover is under two months, so place the next order soon.",
    impact: "Avoids a stockout on a fast mover.",
    history: [8, 8.5, 9, 9, 9.5, 9, 10, 10.5],
    forecast: [11, 11.5, 12],
  },
  {
    id: "df-2200",
    name: "Defoamer DF-2200",
    vertical: "Coatings",
    stock: 1.2,
    demand: 2.1,
    cover: 0.6,
    status: "STOCKOUT RISK",
    rec: "Reorder now, expedite",
    rationale: "Less than three weeks of cover against steady demand.",
    impact: "Protects a recurring 2 MT/month account.",
    history: [1.8, 1.9, 2, 2.1, 2, 2.2, 2.1, 2.3],
    forecast: [2.3, 2.4, 2.4],
  },
  {
    id: "er-128",
    name: "Epoxy Resin ER-128",
    vertical: "Adhesives",
    stock: 22,
    demand: 6,
    cover: 3.7,
    status: "HEALTHY",
    rec: "Hold, next order in ~6 weeks",
    rationale: "Flat demand and healthy cover, no action needed yet.",
    impact: "No excess cash tied up.",
    history: [6, 5.8, 6.2, 6, 5.9, 6.1, 6, 6],
    forecast: [6, 6, 6],
  },
  {
    id: "tr-90",
    name: "Tackifier TR-90",
    vertical: "Adhesives",
    stock: 0.8,
    demand: 3.1,
    cover: 0.3,
    status: "STOCKOUT RISK",
    rec: "Reorder now",
    rationale: "About a week of cover against rising demand.",
    impact: "Prevents losing a scaling trial customer.",
    history: [2.8, 3, 3.2, 3, 3.1, 3, 3.3, 3.2],
    forecast: [3.3, 3.4, 3.5],
  },
  {
    id: "n330",
    name: "Carbon Black N330",
    vertical: "Rubber",
    stock: 40,
    demand: 5,
    cover: 8.0,
    status: "OVERSTOCK",
    rec: "Slow intake, cut next order",
    rationale: "Eight months of cover while demand is declining.",
    impact: "Frees cash by not over-ordering.",
    history: [7, 6.5, 6, 5.8, 5.5, 5.2, 5, 4.8],
    forecast: [4.5, 4.3, 4],
  },
  {
    id: "pb-15",
    name: "Pigment Blue PB-15",
    vertical: "Coatings",
    stock: 3.5,
    demand: 0.1,
    cover: 35.0,
    status: "DEAD STOCK",
    rec: "Liquidate or promote, no movement in 5 months",
    rationale: "Almost no offtake for months, capital is frozen.",
    impact: "Recovers cash on stranded stock.",
    history: [0.4, 0.3, 0.2, 0.1, 0, 0, 0.1, 0],
    forecast: [0, 0, 0],
  },
  {
    id: "em-cc",
    name: "Emollient EM-CC",
    vertical: "Personal Care",
    stock: 6,
    demand: 1.7,
    cover: 3.5,
    status: "HEALTHY",
    rec: "Reorder 4 MT before festive demand",
    rationale: "Demand is rising into the festive season, get ahead of it.",
    impact: "Captures seasonal upside without a stockout.",
    history: [1.2, 1.3, 1.4, 1.5, 1.5, 1.7, 1.9, 2.1],
    forecast: [2.4, 2.7, 2.9],
  },
  {
    id: "phenoxyethanol",
    name: "Phenoxyethanol",
    vertical: "Personal Care",
    stock: 0.5,
    demand: 1.2,
    cover: 0.4,
    status: "STOCKOUT RISK",
    rec: "Reorder now",
    rationale: "Under two weeks of cover on steady demand.",
    impact: "Keeps a core preservative line available.",
    history: [1, 1.1, 1.2, 1.2, 1.3, 1.2, 1.3, 1.3],
    forecast: [1.3, 1.4, 1.4],
  },
  {
    id: "dop",
    name: "Plasticizer DOP",
    vertical: "Other",
    stock: 14,
    demand: 7,
    cover: 2.0,
    status: "HEALTHY",
    rec: "Reorder 10 MT in ~2 weeks",
    rationale: "Stable demand, cover at two months, reorder on schedule.",
    impact: "Steady supply, no excess.",
    history: [7, 6.8, 7.1, 7, 7.2, 7, 6.9, 7],
    forecast: [7, 7, 7],
  },
  {
    id: "fr-12",
    name: "Foundry Resin FR-12",
    vertical: "Other",
    stock: 9,
    demand: 0.4,
    cover: 22.0,
    status: "DEAD STOCK",
    rec: "Liquidate, 22 months of cover",
    rationale: "Years of cover on a slow line, clear it.",
    impact: "Unfreezes working capital.",
    history: [0.5, 0.4, 0.4, 0.3, 0.4, 0.4, 0.3, 0.4],
    forecast: [0.4, 0.4, 0.4],
  },
];

export const verticalFilters: VerticalFilter[] = [
  "All",
  "Coatings",
  "Adhesives",
  "Personal Care",
  "Rubber",
  "Other",
];

export const summaryTiles = [
  { stat: "10 of 240", label: "SKUs shown" },
  { stat: "Rs 14.2 Cr", label: "Working capital in stock" },
  { stat: "Rs 1.8 Cr", label: "Dead stock flagged, 18 SKUs" },
  { stat: "12 SKUs", label: "Stockout risk" },
];
