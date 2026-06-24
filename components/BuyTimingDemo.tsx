"use client";

import { useState } from "react";
import {
  productLines,
  type Direction,
  type Flag,
  type ProductLine,
} from "@/lib/buy-timing-data";
import TrendChart from "@/components/TrendChart";

function flagClasses(flag: Flag): string {
  switch (flag) {
    case "BUY NOW":
      return "bg-accent text-white border border-accent";
    case "WAIT":
      return "border border-warn text-warn bg-warn-tint";
    case "HOLD":
      return "border border-line text-muted bg-bg-soft";
  }
}

function flagBorderColor(flag: Flag): string {
  switch (flag) {
    case "BUY NOW":
      return "var(--accent)";
    case "WAIT":
      return "var(--warn)";
    case "HOLD":
      return "var(--muted)";
  }
}

function FlagChip({ flag, large }: { flag: Flag; large?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold ${flagClasses(
        flag
      )} ${large ? "px-3 py-1 text-xs" : "px-2.5 py-1 text-[11px]"}`}
    >
      {flag}
    </span>
  );
}

function directionMeta(dir: Direction): { color: string; arrow: string; word: string } {
  switch (dir) {
    case "up":
      return { color: "var(--danger)", arrow: "M12 19V5 M5 12l7-7 7 7", word: "Rising cost" };
    case "down":
      return { color: "var(--success)", arrow: "M12 5v14 M5 12l7 7 7-7", word: "Easing cost" };
    case "flat":
      return { color: "var(--muted)", arrow: "M5 12h14", word: "Flat" };
  }
}

function SignalRow({
  name,
  direction,
  read,
}: {
  name: string;
  direction: Direction;
  read: string;
}) {
  const meta = directionMeta(direction);
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line py-3 last:border-b-0">
      <div className="min-w-[88px]">
        <p className="font-semibold text-ink">{name}</p>
      </div>
      <div className="flex flex-1 items-start justify-end gap-3 text-right">
        <span
          className="inline-flex items-center gap-1.5 text-sm font-semibold"
          style={{ color: meta.color }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={meta.arrow} />
          </svg>
          {meta.word}
        </span>
        <span className="max-w-[200px] text-sm text-body">{read}</span>
      </div>
    </div>
  );
}

function Detail({ product }: { product: ProductLine }) {
  return (
    <div className="fade-up flex flex-col gap-5">
      {/* Top */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-semibold text-ink">
            {product.name}
          </h3>
          <p className="text-sm text-muted">{product.vertical}</p>
        </div>
        <FlagChip flag={product.flag} large />
      </div>

      {/* Signals */}
      <div className="rounded-card border border-line bg-bg p-5 shadow-card">
        <p className="label-eyebrow mb-2">Signals</p>
        <div>
          {product.signals.map((s) => (
            <SignalRow
              key={s.name}
              name={s.name}
              direction={s.direction}
              read={s.read}
            />
          ))}
        </div>
      </div>

      {/* The call */}
      <div
        className="rounded-card border border-line bg-bg p-5 shadow-card"
        style={{ borderLeft: `3px solid ${flagBorderColor(product.flag)}` }}
      >
        <p className="label-eyebrow mb-2">The call</p>
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-display text-2xl font-semibold text-ink">
            {product.call}
          </p>
          <span className="rounded-full bg-accent-tint px-2.5 py-1 text-[11px] font-semibold text-accent">
            {product.confidence} confidence
          </span>
        </div>
        <p className="mt-3 text-body">{product.rationale}</p>
      </div>

      {/* Chart */}
      <div className="rounded-card border border-line bg-bg p-5 shadow-card">
        <p className="label-eyebrow mb-3">Landed cost trend</p>
        <TrendChart gid={product.id} data={product.series} />
        <p className="mt-2 text-xs text-muted">
          Representative landed-cost index, last 12 weeks.
        </p>
      </div>
    </div>
  );
}

export default function BuyTimingDemo() {
  const [selected, setSelected] = useState(0);
  const product = productLines[selected];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[38fr_62fr]">
      {/* Left: product line list */}
      <div>
        <div className="flex flex-col gap-3 lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <p className="label-eyebrow">Product lines</p>
            <span className="rounded bg-bg-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">
              Representative market data
            </span>
          </div>
          <ul className="flex flex-col gap-2">
            {productLines.map((p, i) => {
              const active = i === selected;
              return (
                <li key={p.id}>
                  <button
                    onClick={() => setSelected(i)}
                    aria-pressed={active}
                    className={`flex w-full items-center justify-between gap-3 rounded-card border px-4 py-3 text-left transition ${
                      active
                        ? "border-accent bg-accent-tint"
                        : "border-line bg-bg hover:border-accent/30"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-semibold text-ink">
                        {p.name}
                      </span>
                      <span className="block text-xs text-muted">
                        {p.vertical}
                      </span>
                    </span>
                    <FlagChip flag={p.flag} />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Right: detail panel */}
      <div>
        <Detail product={product} />
      </div>
    </div>
  );
}
