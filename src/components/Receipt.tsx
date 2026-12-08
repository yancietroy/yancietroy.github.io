"use client";

import { useEffect, useRef, useState } from "react";
import { unlock } from "@/lib/secrets";

// Approved, durable metrics only (../troy-job-search/profile.md). Printed GroceryBudget-style.
const items = [
  { label: "GroceryBudget users", value: "30,000+" },
  { label: "US App Store search, “grocery budget”", value: "#1" },
  { label: "Monthly revenue, six months", value: "20x" },
  { label: "Conversion to paid", value: "9x" },
  { label: "Fifi character voices", value: "10" },
  { label: "Velaro integrations QA’d", value: "20+" },
  { label: "Apps designed, built and shipped", value: "2" },
];

/** The track record as a receipt that prints when it scrolls into view. */
export function Receipt() {
  const ref = useRef<HTMLDivElement>(null);
  const [printed, setPrinted] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setPrinted(true);
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const reprint = () => {
    setRun((r) => r + 1);
    unlock("receipt");
  };

  return (
    <div ref={ref} className="receipt-wrap">
      <div className="receipt-slot" aria-hidden="true" />
      <div key={run} className={`receipt ${printed ? "receipt-printed" : ""}`}>
        <div className="text-center">
          <p className="font-bold tracking-[0.2em]">TRACK RECORD</p>
          <p className="mt-1 text-[0.72rem] opacity-70">Yancie Troy Saludo · Rizal, PH</p>
          <p className="text-[0.72rem] opacity-70">Product designer who builds</p>
        </div>
        <p className="receipt-rule" aria-hidden="true" />
        <dl>
          {items.map((item, i) => (
            <div key={item.label} className="receipt-row" style={{ "--i": i } as React.CSSProperties}>
              <dt>{item.label}</dt>
              <span className="receipt-dots" aria-hidden="true" />
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
        <p className="receipt-rule" aria-hidden="true" />
        <div className="receipt-row font-bold">
          <span>TOTAL</span>
          <span className="receipt-dots" aria-hidden="true" />
          <span>1 designer who ships</span>
        </div>
        <div className="receipt-row text-[0.72rem] opacity-70">
          <span>Paid with</span>
          <span className="receipt-dots" aria-hidden="true" />
          <span>curiosity</span>
        </div>
        <div className="receipt-barcode mt-5" aria-hidden="true" />
        <p className="mt-3 text-center text-[0.7rem] opacity-70">Returns: interviews welcome. Thank you for scrolling!</p>
      </div>
      <button type="button" onClick={reprint} className="label mt-4 block w-full text-center text-[0.68rem] text-[var(--ink-3)] hover:text-[var(--ink)]">
        ↻ Reprint receipt
      </button>
    </div>
  );
}
