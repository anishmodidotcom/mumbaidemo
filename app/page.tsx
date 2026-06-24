import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { STUDIO_NAME } from "@/lib/config";

interface DemoCard {
  title: string;
  description: string;
  href?: string;
  live: boolean;
}

const demos: DemoCard[] = [
  {
    title: "Enquiry-to-Quote Agent",
    description:
      "Reads an incoming enquiry, qualifies it, matches your catalog and suppliers, checks stock and landed cost, then drafts a quote for approval.",
    href: "/enquiry-to-quote",
    live: true,
  },
  {
    title: "Buy-Timing Intelligence",
    description:
      "Reads feedstock, FX, and freight signals per product line, then makes one clear call: buy now, or wait.",
    href: "/buy-timing",
    live: true,
  },
  {
    title: "Demand and Inventory Forecasting",
    description:
      "Forecasts demand per SKU, flags stockout risk and dead stock, and tells you exactly what to reorder.",
    href: "/forecasting",
    live: true,
  },
];

export default function HubPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-container px-6 py-14 sm:py-24">
          <p className="label-eyebrow">Deeper Designs</p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            AI prototypes
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-body">
            Three working concepts. Built by {STUDIO_NAME}.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {demos.map((demo) =>
              demo.live && demo.href ? (
                <Link
                  key={demo.title}
                  href={demo.href}
                  className="group flex flex-col rounded-card border border-line bg-bg p-6 shadow-card transition hover:-translate-y-0.5 hover:border-accent/40"
                >
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-success-tint px-2.5 py-1 text-[11px] font-semibold text-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" />
                    LIVE
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
                    {demo.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-body">
                    {demo.description}
                  </p>
                  <span className="mt-4 text-sm font-semibold text-accent">
                    Open demo
                    <span className="ml-1 inline-block transition group-hover:translate-x-0.5">
                      &rarr;
                    </span>
                  </span>
                </Link>
              ) : (
                <div
                  key={demo.title}
                  className="flex cursor-default flex-col rounded-card border border-line bg-bg-soft p-6 opacity-80"
                  aria-disabled="true"
                >
                  <span className="inline-flex w-fit items-center rounded-full bg-line px-2.5 py-1 text-[11px] font-semibold text-muted">
                    COMING SOON
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-semibold text-ink/80">
                    {demo.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-muted">
                    {demo.description}
                  </p>
                  <span className="mt-4 text-sm font-semibold text-muted">
                    Not yet available
                  </span>
                </div>
              )
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
