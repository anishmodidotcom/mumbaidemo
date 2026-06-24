"use client";

import { useState } from "react";
import {
  skus,
  summaryTiles,
  verticalFilters,
  type Status,
  type VerticalFilter,
  type Sku,
} from "@/lib/forecasting-data";
import TrendChart from "@/components/TrendChart";
import Sparkline from "@/components/Sparkline";

function statusClasses(status: Status): string {
  switch (status) {
    case "HEALTHY":
      return "bg-success-tint text-success";
    case "STOCKOUT RISK":
      return "bg-danger text-white";
    case "DEAD STOCK":
      return "bg-warn-tint text-warn";
    case "OVERSTOCK":
      return "border border-line bg-bg-soft text-muted";
  }
}

function StatusChip({ status, large }: { status: Status; large?: boolean }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full font-semibold ${statusClasses(
        status
      )} ${large ? "px-3 py-1 text-xs" : "px-2.5 py-1 text-[11px]"}`}
    >
      {status}
    </span>
  );
}

function DetailPanel({ sku }: { sku: Sku }) {
  return (
    <div className="fade-up mt-6 rounded-card border border-line bg-bg p-6 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-semibold text-ink">
            {sku.name}
          </h3>
          <p className="text-sm text-muted">{sku.vertical}</p>
        </div>
        <StatusChip status={sku.status} large />
      </div>

      {/* Demand chart */}
      <div className="mt-5 rounded-xl border border-line p-4">
        <TrendChart gid={sku.id} data={sku.history} forecast={sku.forecast} />
        <p className="mt-2 text-xs text-muted">
          Monthly demand, MT. Dashed is forecast.
        </p>
      </div>

      {/* 3-stat row */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-bg-soft p-4">
          <p className="text-[11px] uppercase tracking-wide text-muted">Stock</p>
          <p className="mt-1 font-semibold text-ink">{sku.stock} MT</p>
        </div>
        <div className="rounded-xl bg-bg-soft p-4">
          <p className="text-[11px] uppercase tracking-wide text-muted">Cover</p>
          <p className="mt-1 font-semibold text-ink">{sku.cover} months</p>
        </div>
        <div className="rounded-xl bg-bg-soft p-4">
          <p className="text-[11px] uppercase tracking-wide text-muted">
            Recommendation
          </p>
          <p className="mt-1 font-semibold text-ink">{sku.rec}</p>
        </div>
      </div>

      <p className="mt-4 text-body">{sku.rationale}</p>
      <p className="mt-2 text-sm font-medium text-accent">{sku.impact}</p>

      <p className="mt-4">
        <span className="inline-block rounded bg-bg-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">
          Illustrative synthetic data
        </span>
      </p>
    </div>
  );
}

export default function ForecastingDemo() {
  const [filter, setFilter] = useState<VerticalFilter>("All");
  const [selectedId, setSelectedId] = useState<string>(skus[0].id);

  const rows =
    filter === "All" ? skus : skus.filter((s) => s.vertical === filter);

  const selected = skus.find((s) => s.id === selectedId) ?? null;

  return (
    <div>
      {/* Summary strip */}
      <div className="rounded-card border border-line bg-bg p-5 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <p className="label-eyebrow">Portfolio snapshot</p>
          <span className="rounded bg-bg-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">
            Illustrative
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {summaryTiles.map((t) => (
            <div key={t.label}>
              <p className="font-display text-2xl font-semibold text-ink">
                {t.stat}
              </p>
              <p className="mt-1 text-sm text-muted">{t.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {verticalFilters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={active}
              className={`rounded-[10px] border px-3.5 py-2 text-sm font-semibold transition ${
                active
                  ? "border-accent bg-accent-tint text-accent"
                  : "border-line bg-bg text-body hover:border-accent/30"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* SKU table */}
      <div className="mt-6 overflow-x-auto rounded-card border border-line shadow-card">
        <table className="w-full min-w-[860px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line bg-bg-soft text-left">
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                SKU
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                Vertical
              </th>
              <th className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                Stock
              </th>
              <th className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                Avg monthly demand
              </th>
              <th className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                Cover (months)
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                60-day trend
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                Status
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                Recommendation
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => {
              const active = s.id === selectedId;
              return (
                <tr
                  key={s.id}
                  onClick={() => setSelectedId(s.id)}
                  className={`cursor-pointer border-b border-line transition last:border-b-0 ${
                    active ? "bg-accent-tint" : "bg-bg hover:bg-bg-soft"
                  }`}
                >
                  <td className="px-4 py-3 font-semibold text-ink">{s.name}</td>
                  <td className="px-4 py-3 text-body">{s.vertical}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-body">
                    {s.stock}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-body">
                    {s.demand}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-body">
                    {s.cover}
                  </td>
                  <td className="px-4 py-3">
                    <Sparkline data={s.history} />
                  </td>
                  <td className="px-4 py-3">
                    <StatusChip status={s.status} />
                  </td>
                  <td className="px-4 py-3 text-body">{s.rec}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Detail panel */}
      {selected && <DetailPanel sku={selected} />}
    </div>
  );
}
