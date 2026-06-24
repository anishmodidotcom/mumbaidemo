"use client";

import { useEffect, useRef, useState } from "react";
import {
  enquiries,
  processingSteps,
  type Enquiry,
  type ProductMatch,
} from "@/lib/demo-data";

type Phase = "idle" | "processing" | "done";

const STEP_MS = 750;

function StockChip({ stock, lead }: { stock: ProductMatch["stock"]; lead: string }) {
  const inStock = stock === "in-stock";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
        style={{
          backgroundColor: inStock ? "var(--success-tint)" : "var(--warn-tint)",
          color: inStock ? "var(--success)" : "var(--warn)",
        }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: inStock ? "var(--success)" : "var(--warn)" }}
        />
        {inStock ? "In stock" : "Partial stock"}
      </span>
      <span className="text-xs text-muted">{lead}</span>
    </div>
  );
}

function CardLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded bg-bg-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">
      {children}
    </span>
  );
}

function ProductRow({ match, tag }: { match: ProductMatch; tag: string }) {
  return (
    <div className="rounded-xl border border-line p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
            {tag}
          </p>
          <p className="mt-1 font-semibold text-ink">{match.name}</p>
          <p className="text-sm text-body">{match.descriptor}</p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
        <div>
          <p className="text-[11px] uppercase tracking-wide text-muted">Principal</p>
          <p className="text-body">{match.supplier}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wide text-muted">Pack size</p>
          <p className="text-body">{match.pack}</p>
        </div>
      </div>
      <div className="mt-3">
        <StockChip stock={match.stock} lead={match.lead} />
      </div>
    </div>
  );
}

function ResultBlock({
  title,
  label,
  children,
}: {
  title: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="fade-up rounded-card border border-line bg-bg p-5 shadow-card">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h4 className="font-display text-lg font-semibold text-ink">{title}</h4>
        <CardLabel>{label}</CardLabel>
      </div>
      {children}
    </div>
  );
}

function Result({ enquiry }: { enquiry: Enquiry }) {
  const q = enquiry.qualified;
  const c = enquiry.landedCost;
  const highIntent = q.intent === "High";

  const costRows = [
    { label: "Product cost", value: c.product },
    { label: "+ Import duty", value: c.duty },
    { label: "+ Freight and clearing", value: c.freight },
    { label: "+ Margin", value: c.margin },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Block 1: Qualified */}
      <ResultBlock title="Qualified" label="From enquiry">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted">Buyer</p>
            <p className="text-body">{enquiry.buyer}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted">Vertical</p>
            <p className="text-body">{q.vertical}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted">
              Product need
            </p>
            <p className="text-body">{q.need}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted">Volume</p>
            <p className="text-body">{q.volume}</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
            style={{
              backgroundColor: highIntent
                ? "var(--success-tint)"
                : "var(--warn-tint)",
              color: highIntent ? "var(--success)" : "var(--warn)",
            }}
          >
            Intent: {q.intent}
          </span>
          <span className="text-sm text-muted">{q.intentReason}</span>
        </div>
      </ResultBlock>

      {/* Block 2: Matched products */}
      <ResultBlock title="Matched products" label="From catalog">
        <div className="flex flex-col gap-3">
          <ProductRow match={enquiry.primaryMatch} tag="Primary match" />
          <ProductRow match={enquiry.alternateMatch} tag="Alternate" />
        </div>
      </ResultBlock>

      {/* Block 3: Landed cost */}
      <ResultBlock title="Indicative landed cost" label="Illustrative">
        <div className="overflow-hidden rounded-xl border border-line">
          <table className="w-full text-sm">
            <tbody>
              {costRows.map((row) => (
                <tr key={row.label} className="border-b border-line">
                  <td className="px-4 py-2.5 text-body">{row.label}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums text-body">
                    {row.value}
                  </td>
                </tr>
              ))}
              <tr className="bg-accent-tint">
                <td className="px-4 py-2.5 font-semibold text-ink">
                  = Indicative price (INR/kg)
                </td>
                <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-accent">
                  {c.indicative}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted">
          Every figure is indicative. Real version computes this live from your
          supplier prices, live FX, and freight.
        </p>
      </ResultBlock>

      {/* Block 4: Drafted reply */}
      <ResultBlock title="Drafted reply" label="Draft for rep review">
        <div className="rounded-xl border border-line bg-bg-soft p-4">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-body">
            {enquiry.draftReply}
          </pre>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <span className="cursor-default rounded-[10px] bg-accent px-4 py-2 text-sm font-semibold text-white">
            Approve and send
          </span>
          <span className="cursor-default rounded-[10px] border border-line px-4 py-2 text-sm font-semibold text-body">
            Edit
          </span>
        </div>
        <p className="mt-3 text-xs text-muted">
          A person always approves before anything goes out.
        </p>
      </ResultBlock>
    </div>
  );
}

function ProcessingChecklist({ activeStep }: { activeStep: number }) {
  return (
    <div className="rounded-card border border-line bg-bg p-6 shadow-card">
      <p className="label-eyebrow mb-4">Agent at work</p>
      <ol className="flex flex-col gap-4">
        {processingSteps.map((step, i) => {
          const state =
            i < activeStep ? "done" : i === activeStep ? "active" : "pending";
          return (
            <li key={step} className="flex items-center gap-3">
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center">
                {state === "done" && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success-tint text-success">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                )}
                {state === "active" && (
                  <span className="spinner h-5 w-5 rounded-full border-2 border-accent-tint border-t-accent" />
                )}
                {state === "pending" && (
                  <span className="h-2.5 w-2.5 rounded-full bg-line" />
                )}
              </span>
              <span
                className={
                  state === "pending"
                    ? "text-muted"
                    : state === "active"
                      ? "font-medium text-ink"
                      : "text-body"
                }
              >
                {step}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function EnquiryDemo() {
  const [selected, setSelected] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [activeStep, setActiveStep] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const enquiry = enquiries[selected];

  function clearTimers() {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  }

  useEffect(() => clearTimers, []);

  function handleSelect(index: number) {
    clearTimers();
    setSelected(index);
    setPhase("idle");
    setActiveStep(0);
  }

  function handleProcess() {
    clearTimers();
    setPhase("processing");
    setActiveStep(0);

    processingSteps.forEach((_, i) => {
      const t = setTimeout(() => setActiveStep(i + 1), STEP_MS * (i + 1));
      timers.current.push(t);
    });

    const done = setTimeout(
      () => setPhase("done"),
      STEP_MS * processingSteps.length + 250
    );
    timers.current.push(done);
  }

  function handleReset() {
    clearTimers();
    setPhase("idle");
    setActiveStep(0);
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      {/* Left column ~40% */}
      <div className="lg:col-span-2">
        <div className="flex flex-col gap-4 lg:sticky lg:top-24">
          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Sample enquiries"
            className="flex flex-col gap-2 sm:flex-row sm:flex-wrap lg:flex-col"
          >
            {enquiries.map((e, i) => {
              const active = i === selected;
              return (
                <button
                  key={e.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelect(i)}
                  className={`rounded-[10px] border px-4 py-2.5 text-left text-sm font-semibold transition ${
                    active
                      ? "border-accent bg-accent-tint text-accent"
                      : "border-line bg-bg text-body hover:border-accent/30"
                  }`}
                >
                  {e.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Raw enquiry card */}
          <div className="rounded-card border border-line bg-bg p-5 shadow-card">
            <span className="inline-block rounded-full bg-navy/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-navy">
              {enquiry.channel}
            </span>
            <div className="mt-3">
              <p className="font-semibold text-ink">{enquiry.buyer}</p>
              <p className="text-sm text-muted">{enquiry.location}</p>
            </div>
            <p className="mt-3 border-t border-line pt-3 text-[15px] leading-relaxed text-body">
              {enquiry.message}
            </p>
          </div>

          {/* Action button */}
          {phase === "done" ? (
            <button
              onClick={handleReset}
              className="w-full rounded-[10px] border border-line bg-bg px-5 py-3 text-sm font-semibold text-body transition hover:border-accent/40"
            >
              Reset
            </button>
          ) : (
            <button
              onClick={handleProcess}
              disabled={phase === "processing"}
              className="w-full rounded-[10px] bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {phase === "processing"
                ? "Processing..."
                : "Process with AI agent"}
            </button>
          )}
        </div>
      </div>

      {/* Right column ~60% */}
      <div className="lg:col-span-3">
        {phase === "idle" && (
          <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-card border border-dashed border-line bg-bg-soft p-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-tint text-accent">
              <svg
                width="22"
                height="22"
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
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted">
              Select an enquiry and run the agent to see the qualified lead,
              matched products, landed cost, and a drafted reply.
            </p>
          </div>
        )}

        {phase === "processing" && (
          <ProcessingChecklist activeStep={activeStep} />
        )}

        {phase === "done" && <Result enquiry={enquiry} />}
      </div>
    </div>
  );
}
