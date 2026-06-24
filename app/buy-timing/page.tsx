import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FlowDiagram from "@/components/FlowDiagram";
import BuyTimingDemo from "@/components/BuyTimingDemo";

interface StatCard {
  stat: string;
  claim: string;
  label: string;
}

const problemStats: StatCard[] = [
  {
    stat: "~45% imported",
    claim:
      "Share of India's petrochemical intermediates that are imported, so landed cost swings with global feedstock, freight, and FX.",
    label: "IEEFA",
  },
  {
    stat: "Under 3% margin",
    claim:
      "Specialty chemical trading runs on thin operating margins, so a small move in buy price is a large move in profit.",
    label: "Industry benchmark",
  },
  {
    stat: "Financed inventory",
    claim:
      "Stock bought at the wrong time sits on credit lines and erodes the spread you sell on.",
    label: "Distributor reality",
  },
];

const impactCards: StatCard[] = [
  {
    stat: "1 to 4% on buy price",
    claim: "Improvement from better-timed procurement in studied approaches.",
    label: "Benchmark",
  },
  {
    stat: "Protected margin",
    claim:
      "On a thin-margin import book, small timing gains compound straight to profit.",
    label: "Projected",
  },
  {
    stat: "Fewer mistimed buys",
    claim: "Stop locking in at the top of a move.",
    label: "Projected",
  },
  {
    stat: "Faster decisions",
    claim:
      "One dashboard instead of scattered gut calls across the team.",
    label: "Projected",
  },
];

const flowNodes = [
  { title: "Market feeds", caption: "Live FX, crude, naphtha, freight." },
  { title: "Your buy history", caption: "What you actually paid, when." },
  {
    title: "Signal engine",
    caption: "Weighs the signals per product line.",
  },
  { title: "Buy or wait call", caption: "One clear flag, with the why." },
  {
    title: "Procurement acts",
    caption: "Lock now, or hold for the window.",
  },
];

export default function BuyTimingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* A1. Hero */}
        <section className="mx-auto max-w-container px-6 py-14 sm:py-24">
          <p className="label-eyebrow">Buy-Timing Intelligence</p>
          <h1 className="mt-3 max-w-4xl font-display text-[34px] font-semibold leading-[1.1] text-ink sm:text-[52px]">
            Know when to buy, before the market moves.
          </h1>
          <p className="mt-5 max-w-[660px] text-xl text-body">
            A live read on the signals that move your landed cost, feedstock,
            freight, and the rupee, turned into one call per product line: buy
            now, or wait.
          </p>
          <div className="mt-8">
            <a
              href="#demo"
              className="inline-block rounded-[10px] bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent/90"
            >
              See it work
            </a>
            <p className="mt-4 text-[13px] text-muted">
              Demo uses representative market data. The live version pulls real
              FX, crude, and freight feeds plus your own buy history.
            </p>
          </div>
        </section>

        {/* A2. The problem */}
        <section className="bg-bg-soft">
          <div className="mx-auto max-w-container px-6 py-14 sm:py-24">
            <h2 className="font-display text-[32px] font-semibold text-ink">
              Your margin is made or lost at the buy.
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

        {/* A3. The working demo */}
        <section id="demo" className="scroll-mt-20">
          <div className="mx-auto max-w-container px-6 py-14 sm:py-24">
            <h2 className="font-display text-[32px] font-semibold text-ink">
              Watch it work
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-body">
              Pick a product line. See the signals and the call.
            </p>
            <div className="mt-10">
              <BuyTimingDemo />
            </div>

            {/* Honesty callout */}
            <div className="mt-10 rounded-card bg-bg-soft p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-ink">
                What is real here
              </h3>
              <p className="mt-2 max-w-4xl text-body">
                Feedstock proxies (crude, naphtha), FX, and ocean freight are all
                live-gettable via APIs and drive the call in production. Granular
                specialty-grade price feeds (ICIS, Argus, Platts) are proprietary
                and paid, so this demo uses representative series. We are upfront
                about that.
              </p>
            </div>
          </div>
        </section>

        {/* A4. How it runs */}
        <section className="bg-navy text-white">
          <div className="mx-auto max-w-container px-6 py-14 sm:py-24">
            <h2 className="font-display text-[32px] font-semibold text-white">
              How it runs inside your business
            </h2>
            <div className="mt-10">
              <FlowDiagram nodes={flowNodes} />
            </div>
          </div>
        </section>

        {/* A5. Impact */}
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
              You already advise customers when to buy. This makes that instinct
              systematic, and points it at your own purchasing too.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
