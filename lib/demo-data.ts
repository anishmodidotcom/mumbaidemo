import { CLIENT_NAME } from "./config";

export type StockStatus = "in-stock" | "partial";

export interface ProductMatch {
  name: string;
  descriptor: string;
  supplier: string;
  pack: string;
  stock: StockStatus;
  lead: string;
}

export interface LandedCost {
  product: number;
  duty: number;
  freight: number;
  margin: number;
  indicative: number;
}

export interface Enquiry {
  id: string;
  tabLabel: string;
  channel: string;
  buyer: string;
  location: string;
  message: string;
  qualified: {
    vertical: string;
    need: string;
    volume: string;
    intent: "High" | "Medium";
    intentReason: string;
  };
  primaryMatch: ProductMatch;
  alternateMatch: ProductMatch;
  landedCost: LandedCost;
  draftReply: string;
}

export const enquiries: Enquiry[] = [
  {
    id: "coatings",
    tabLabel: "Coatings and Paints",
    channel: "VIA WEBSITE ENQUIRY",
    buyer: "Sahyadri Coatings Pvt Ltd",
    location: "Pune",
    message:
      "We manufacture water based architectural emulsions. Looking for a low VOC defoamer that performs in high PVC formulations. Need roughly 2 MT per month, steady. Please share a sample and your best landed price.",
    qualified: {
      vertical: "Coatings and Paints",
      need: "Low VOC defoamer for waterborne emulsion, high PVC",
      volume: "~2 MT/month, recurring",
      intent: "High",
      intentReason: "Recurring volume and a specific spec.",
    },
    primaryMatch: {
      name: "Mineral-oil-free defoamer, grade DF-2200",
      descriptor: "Silicone-free, low VOC, for waterborne systems",
      supplier: "Principal (Germany)",
      pack: "200 kg drum",
      stock: "in-stock",
      lead: "Ex-stock, 3 to 5 days",
    },
    alternateMatch: {
      name: "Defoamer grade DF-1800",
      descriptor: "Cost-optimized, mineral-oil based",
      supplier: "Principal (Korea)",
      pack: "180 kg drum",
      stock: "in-stock",
      lead: "Ex-stock",
    },
    landedCost: {
      product: 268,
      duty: 19,
      freight: 14,
      margin: 22,
      indicative: 323,
    },
    draftReply: `Dear Sahyadri Coatings team,

Thank you for your enquiry. Based on your brief, our mineral-oil-free defoamer DF-2200 is a strong match: silicone-free, low VOC, and built to hold up in high PVC waterborne emulsions. We can ship a sample this week for your trials.

Indicative landed price works out to around INR 323/kg (indicative), and we will firm this up against your confirmed monthly offtake. MSDS and COA are ready to share on request.

If you can confirm your steady monthly volume of about 2 MT, we will lock in your best pricing.

Team ${CLIENT_NAME}`,
  },
  {
    id: "adhesives",
    tabLabel: "Adhesives and Packaging",
    channel: "VIA EMAIL",
    buyer: "Konkan Flexipack",
    location: "Vasai",
    message:
      "Need a tackifier resin for a hot melt adhesive used in flexible packaging lamination. Around 5 MT for a trial run, scaling after. Please send price, COA and MSDS, and confirm availability.",
    qualified: {
      vertical: "Adhesives and Packaging",
      need: "Tackifier resin for hot melt, flexible packaging lamination",
      volume: "5 MT trial, scaling",
      intent: "High",
      intentReason: "Trial with clear scale-up path.",
    },
    primaryMatch: {
      name: "Hydrocarbon tackifier resin, grade TR-90",
      descriptor: "C5 aliphatic, for hot melt adhesives",
      supplier: "Principal (Japan)",
      pack: "25 kg bag",
      stock: "partial",
      lead: "2 MT ex-stock, balance 2 to 3 weeks",
    },
    alternateMatch: {
      name: "Tackifier resin, grade TR-85",
      descriptor: "In full stock, slightly softer tack",
      supplier: "Principal (India)",
      pack: "25 kg bag",
      stock: "in-stock",
      lead: "Ex-stock",
    },
    landedCost: {
      product: 142,
      duty: 11,
      freight: 8,
      margin: 13,
      indicative: 174,
    },
    draftReply: `Dear Konkan Flexipack team,

Thanks for reaching out. Our hydrocarbon tackifier resin TR-90 (C5 aliphatic) is well suited to hot melt adhesives for flexible packaging lamination. We currently hold 2 MT ex-stock, with the balance landing in 2 to 3 weeks.

So your trial is not held up, our TR-85 grade is in full stock and ready to ship now, with a slightly softer tack. Indicative landed price is around INR 174/kg (indicative). COA and MSDS will follow on your confirmation.

Let us know which grade you would prefer to start the 5 MT trial and we will get it moving.

Team ${CLIENT_NAME}`,
  },
  {
    id: "personal-care",
    tabLabel: "Home and Personal Care",
    channel: "VIA EXHIBITION LEAD",
    buyer: "Bloom Naturals",
    location: "Mumbai",
    message:
      "Met you at the show. We are reformulating a face cream and need a light, natural origin emollient ester. COSMOS approved preferred. Volume to start is about 500 kg. What can you offer?",
    qualified: {
      vertical: "Home and Personal Care",
      need: "Natural-origin emollient ester, light skin feel, COSMOS preferred",
      volume: "~500 kg to start",
      intent: "Medium",
      intentReason: "Early reformulation, smaller opening volume.",
    },
    primaryMatch: {
      name: "Coco-caprylate/caprate emollient, grade EM-CC",
      descriptor: "Light dry-touch ester, natural origin, COSMOS approved",
      supplier: "Principal (France)",
      pack: "180 kg drum",
      stock: "in-stock",
      lead: "Ex-stock, 3 to 5 days",
    },
    alternateMatch: {
      name: "Isoamyl laurate emollient, grade EM-IL",
      descriptor: "Natural origin, silky feel",
      supplier: "Principal (France)",
      pack: "180 kg drum",
      stock: "in-stock",
      lead: "Ex-stock",
    },
    landedCost: {
      product: 410,
      duty: 31,
      freight: 18,
      margin: 41,
      indicative: 500,
    },
    draftReply: `Dear Bloom Naturals team,

Great to meet you at the show. For your face cream reformulation, our coco-caprylate/caprate emollient EM-CC fits the brief well: a light, dry-touch ester of natural origin, and it is COSMOS approved. We can send a sample for your bench work.

Indicative landed price is around INR 500/kg (indicative), and full COSMOS documentation is available for your records.

Happy to set up a short call to walk through the fit and next steps whenever suits you.

Team ${CLIENT_NAME}`,
  },
];

export const processingSteps = [
  "Reading the enquiry",
  "Extracting requirements",
  "Matching catalog and suppliers",
  "Checking stock and landed cost",
  "Drafting the quote",
];
