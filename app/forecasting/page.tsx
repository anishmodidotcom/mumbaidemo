import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FlowDiagram from "@/components/FlowDiagram";
import ForecastingDemo from "@/components/ForecastingDemo";

interface StatCard {
  stat: string;
  claim: string;
  label: string;
}

const problemStats: StatCard[] = [
  {
    stat: "20 to 30% per year",
    claim:
      "Typical cost of carrying inventory as a share of its value, financed on your credit lines.",
    label: "Industry benchmark",
  },
  {
    stat: "20 to 30% dead",
    claim:
      "Share of stock that is commonly dead or slow-moving even in well-run operations.",
    label: "Industry benchmark",
  },
  {
    stat: "Stockouts cost twice",
    claim:
      "A stockout loses the sale and pushes the customer to dual-source, eroding wallet share.",
    label: "Distributor reality",
  },
];

const impactCards: StatCard[] = [
  {
    stat: "20 to 50% lower",
    claim: "Forecast error reduction from AI-driven forecasting.",
    label: "McKinsey",
  },
  {
    stat: "10 to 15% less",
    claim: "Inventory cost, by stocking to real demand.",
    label: "McKinsey",
  },
  {
    stat: "Up to 65% fewer",
    claim: "Lost sales from product unavailability.",
    label: "McKinsey",
  },
  {
    stat: "Cash freed",
    claim:
      "Dead stock cleared turns frozen working capital back into spread.",
    label: "Projected",
  },
];

const flowNodes = [
  { title: "ERP sales history", caption: "What sold, per SKU, over time." },
  { title: "Live stock data", caption: "What is on hand right now." },
  {
    title: "Forecast engine",
    caption: "Predicts demand per SKU and vertical.",
  },
  {
    title: "Flags and reorders",
    caption: "Stockout, dead stock, and reorder calls.",
  },
  {
    title: "Buy and sell act",
    caption: "Procurement reorders, sales clears dead stock.",
  },
];

export default function ForecastingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* B1. Hero */}
        <section className="mx-auto max-w-container px-6 py-14 sm:py-24">
          <p className="label-eyebrow">Demand and Inventory Forecasting</p>
          <h1 className="mt-3 max-w-4xl font-display text-[34px] font-semibold leading-[1.1] text-ink sm:text-[52px]">
            See demand coming. Stock right, not heavy.
          </h1>
          <p className="mt-5 max-w-[660px] text-xl text-body">
            Per SKU, across every vertical: what is about to run out, what is
            sitting dead, and exactly what to reorder. So your working capital
            works.
          </p>
          <div className="mt-8">
            <a
              href="#demo"
              className="inline-block rounded-[10px] bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent/90"
            >
              See it work
            </a>
            <p className="mt-4 text-[13px] text-muted">
              Demo uses illustrative synthetic distributor data. The live version
              learns from your own ERP sales and stock history.
            </p>
          </div>
        </section>

        {/* B2. The problem */}
        <section className="bg-bg-soft">
          <div className="mx-auto max-w-container px-6 py-14 sm:py-24">
            <h2 className="font-display text-[32px] font-semibold text-ink">
              Inventory is where the cash hides.
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {problemStats.map((s) => (
                <div
                  key={s.stat}
                  className="flex flex-col rounded-card border border-line bg-bg p-6 shadow-card"
                >
                  <p className="font-display text-3xl font-semibold text-ink">
                    {s.stat}
                  </p>
                  <p className="mt-3 flex-1 text-body">{s.claim}</p>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* B3. The working demo */}
        <section id="demo" className="scroll-mt-20">
          <div className="mx-auto max-w-container px-6 py-14 sm:py-24">
            <h2 className="font-display text-[32px] font-semibold text-ink">
              Watch it work
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-body">
              Your SKU mix, scored and flagged. Click any SKU for the detail.
            </p>
            <div className="mt-10">
              <ForecastingDemo />
            </div>
          </div>
        </section>

        {/* B4. How it runs */}
        <section className="bg-navy text-white">
          <div className="mx-auto max-w-container px-6 py-14 sm:py-24">
            <h2 className="font-display text-[32px] font-semibold text-white">
              How it runs inside your business
            </h2>
            <div className="mt-10">
              <FlowDiagram nodes={flowNodes} />
            </div>

            {/* Honesty box */}
            <div className="mt-10 grid grid-cols-1 gap-6 rounded-card bg-bg-soft p-6 text-body sm:p-8 md:grid-cols-2">
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  What this demo simulates
                </h3>
                <p className="mt-2 text-body">
                  Every number here is synthetic but realistic. No client data is
                  used.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  What the live build does
                </h3>
                <p className="mt-2 text-body">
                  Trains on your real ERP sales and stock history. Accuracy rises
                  with your data, so we start with fast-moving SKUs where the
                  forecast is strong, then widen.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* B5. Impact */}
        <section>
          <div className="mx-auto max-w-container px-6 py-14 sm:py-24">
            <h2 className="font-display text-[32px] font-semibold text-ink">
              What it can move
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {impactCards.map((s) => (
                <div
                  key={s.stat}
                  className="flex flex-col rounded-card border border-line bg-bg p-6 shadow-card"
                >
                  <p className="font-display text-2xl font-semibold text-ink">
                    {s.stat}
                  </p>
                  <p className="mt-3 flex-1 text-sm text-body">{s.claim}</p>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-10 max-w-[620px] text-center text-base text-body">
              Less cash frozen in the wrong stock, fewer stockouts that send
              customers elsewhere.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
