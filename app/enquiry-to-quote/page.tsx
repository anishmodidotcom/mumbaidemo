import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnquiryDemo from "@/components/EnquiryDemo";

interface StatCard {
  stat: string;
  claim: string;
  label: string;
}

const problemStats: StatCard[] = [
  {
    stat: "Hours to days",
    claim:
      "Typical time to turn a manual enquiry into an accurate quote across B2B distribution.",
    label: "Industry benchmark",
  },
  {
    stat: "~2 in 3",
    claim:
      "Share of sales-team time spent on non-selling work like quote assembly and lookup.",
    label: "McKinsey",
  },
  {
    stat: "First accurate quote",
    claim:
      "In B2B distribution the supplier who responds first with a correct quote wins disproportionately.",
    label: "Industry benchmark",
  },
];

const impactCards: StatCard[] = [
  {
    stat: "30 to 50% faster",
    claim: "Quote cycle time, based on B2B quoting-automation benchmarks.",
    label: "Benchmark",
  },
  {
    stat: "Hours reclaimed weekly",
    claim: "Per rep, by removing manual quote assembly and lookup.",
    label: "Projected",
  },
  {
    stat: "Higher win rate",
    claim: "Responding first with an accurate quote wins more enquiries.",
    label: "Benchmark",
  },
  {
    stat: "Fewer pricing errors",
    claim: "Consistent landed-cost logic on every quote.",
    label: "Projected",
  },
];

const flowNodes = [
  { title: "Enquiry sources", caption: "Website funnel, email, exhibition leads." },
  { title: "AI agent", caption: "Qualifies, matches, prices, drafts." },
  {
    title: "Rep review",
    caption: "Your team approves or edits. Always in control.",
  },
  { title: "Quote sent", caption: "Faster, consistent, fewer errors." },
  { title: "Logged to CRM", caption: "Every enquiry captured and searchable." },
];

export default function EnquiryToQuotePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* 4a. Hero */}
        <section className="mx-auto max-w-container px-6 py-14 sm:py-24">
          <p className="label-eyebrow">AI Enquiry-to-Quote Agent</p>
          <h1 className="mt-3 max-w-4xl font-display text-[34px] font-semibold leading-[1.1] text-ink sm:text-[52px]">
            Turn every enquiry into a quote in minutes, not days.
          </h1>
          <p className="mt-5 max-w-[640px] text-xl text-body">
            A working prototype. It reads an incoming enquiry, qualifies it,
            matches it to your catalog and suppliers, checks stock and landed
            cost, then drafts a quote your team approves and sends.
          </p>
          <div className="mt-8">
            <a
              href="#demo"
              className="inline-block rounded-[10px] bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent/90"
            >
              See it work
            </a>
            <p className="mt-4 text-[13px] text-muted">
              Illustrative sample data. The live version runs on your own
              catalog and enquiry funnel.
            </p>
          </div>
        </section>

        {/* 4b. The problem */}
        <section className="bg-bg-soft">
          <div className="mx-auto max-w-container px-6 py-14 sm:py-24">
            <h2 className="font-display text-[32px] font-semibold text-ink">
              Where enquiries lose you money today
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

        {/* 4c. The working demo */}
        <section id="demo" className="scroll-mt-20">
          <div className="mx-auto max-w-container px-6 py-14 sm:py-24">
            <h2 className="font-display text-[32px] font-semibold text-ink">
              Watch it work
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-body">
              Pick an incoming enquiry. The agent processes it the way it would
              inside your business.
            </p>
            <div className="mt-10">
              <EnquiryDemo />
            </div>
          </div>
        </section>

        {/* 4d. How it works */}
        <section className="bg-navy text-white">
          <div className="mx-auto max-w-container px-6 py-14 sm:py-24">
            <h2 className="font-display text-[32px] font-semibold text-white">
              How it runs inside your business
            </h2>

            <div className="mt-10 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
              {flowNodes.map((node, i) => (
                <div key={node.title} className="flex flex-1 items-center gap-3">
                  <div className="flex-1 rounded-card border border-white/15 bg-white/5 p-4">
                    <p className="font-semibold text-white">{node.title}</p>
                    <p className="mt-1 text-sm text-white/70">{node.caption}</p>
                  </div>
                  {i < flowNodes.length - 1 && (
                    <span
                      className="hidden flex-shrink-0 text-white/40 lg:inline"
                      aria-hidden="true"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  )}
                  {i < flowNodes.length - 1 && (
                    <span
                      className="mx-auto text-white/40 lg:hidden"
                      aria-hidden="true"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 5v14" />
                        <path d="m5 12 7 7 7-7" />
                      </svg>
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 rounded-card bg-bg-soft p-6 text-body sm:p-8 md:grid-cols-2">
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  What this demo simulates
                </h3>
                <p className="mt-2 text-body">
                  The agent&apos;s reasoning is scripted here so it runs reliably
                  on a call. The sample catalog, suppliers, and prices are
                  illustrative.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  What the live build does
                </h3>
                <p className="mt-2 text-body">
                  Connects to your real catalog and enquiry funnel, calls a
                  language model to qualify and draft, and pulls live FX and
                  freight into landed cost. A rep approves every quote.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4e. Impact */}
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
              On a thin-margin import business, faster and more consistent
              quoting compounds straight to the bottom line.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
