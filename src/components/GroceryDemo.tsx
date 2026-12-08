"use client";

import { useEffect, useRef, useState } from "react";
import { unlock } from "@/lib/secrets";

// A playable slice of GroceryBudget's cart screen: tap items, watch Spent and Remaining move.
// The list totals more than the budget on purpose, so the visitor has to choose, like at the shelf.
const BUDGET = 40;
const list = [
  { cat: "Meat", items: [{ id: "chicken", name: "Chicken thighs", price: 9.8, qty: 1, unit: "kg" }] },
  { cat: "Dairy", items: [{ id: "eggs", name: "Eggs (12pcs)", price: 3.25, qty: 1, unit: "pack" }, { id: "milk", name: "Milk", price: 2.4, qty: 1, unit: "L" }] },
  { cat: "Vegetables", items: [{ id: "onions", name: "Onions", price: 1.25, qty: 1, unit: "kg" }, { id: "spinach", name: "Spinach", price: 2.1, qty: 1, unit: "bunch" }] },
  {
    cat: "Pantry",
    items: [
      { id: "tuna", name: "Canned Tuna", price: 1.5, qty: 2, unit: "pcs" },
      { id: "rice", name: "Rice (5kg)", price: 12, qty: 1, unit: "bag" },
      { id: "coffee", name: "Coffee beans", price: 8.5, qty: 1, unit: "bag" },
    ],
  },
  { cat: "Treats", items: [{ id: "icecream", name: "Ice cream", price: 6.9, qty: 1, unit: "tub" }] },
];
const all = list.flatMap((group) => group.items);
const money = (n: number) => `$${n.toFixed(2)}`;

/** Animates a number toward its target so totals tick like they do in the app. */
function useTween(target: number) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const origin = from.current;
    let frame = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 380);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = origin + (target - origin) * eased;
      setValue(next);
      from.current = next;
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return value;
}

export function GroceryDemo() {
  const [inCart, setInCart] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [now, setNow] = useState("9:41");

  useEffect(() => {
    setNow(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M$/i, ""));
  }, []);

  const spentTarget = all.filter((i) => inCart.includes(i.id)).reduce((sum, i) => sum + i.price * i.qty, 0);
  const spent = useTween(spentTarget);
  const remaining = BUDGET - spent;
  const over = spentTarget > BUDGET;
  const share = Math.min(100, (spent / BUDGET) * 100);
  const barColor = over ? "#ef4444" : share > 80 ? "#f59e0b" : "#22c55e";

  const toggle = (id: string) => setInCart((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const addNext = () => {
    const next = all.find((i) => !inCart.includes(i.id));
    if (next) setInCart((c) => [...c, next.id]);
  };
  const checkout = () => {
    setDone(true);
    if (!over && inCart.length >= 5) unlock("under-budget");
  };
  const reset = () => {
    setInCart([]);
    setDone(false);
  };

  return (
    <div className="phone-wrap relative">
      <div className="phone-glow phone-glow-gb" aria-hidden="true" />
      <div className="phone phone-gb">
        <div className="phone-screen gb-screen">
          <div className="flex items-center justify-between px-6 pt-3 text-[0.72rem] font-semibold text-[#111]">
            <span suppressHydrationWarning>{now}</span>
            <span className="phone-island" aria-hidden="true" />
            <span aria-hidden="true">●●● 5G</span>
          </div>

          {!done ? (
            <>
              <div className="px-5 pt-3">
                <div className="flex items-center justify-between text-[#222]" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                  <span className="flex items-center gap-4">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><circle cx="12" cy="5" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="12" cy="19" r="1.8" /></svg>
                  </span>
                </div>
                <p className="mt-3 text-[1.55rem] font-bold leading-tight text-[#111]">Sunday Market</p>
                <p className="text-[0.9rem] font-medium text-[#777]">SaveMore</p>
                <div className="mt-3 grid grid-cols-3 text-[0.68rem] text-[#777]">
                  <span>Budget:</span>
                  <span className="text-center">Spent:</span>
                  <span className="text-right">{remaining < 0 ? "Over by:" : "Remaining:"}</span>
                </div>
                <div className="grid grid-cols-3 text-[1rem] font-bold tabular-nums" aria-live="polite">
                  <span className="text-[#111]">{money(BUDGET)}</span>
                  <span className="text-center text-[#111]">{money(spent)}</span>
                  <span className="text-right" style={{ color: remaining < 0 ? "#ef4444" : "#16a34a" }}>{money(Math.abs(remaining))}</span>
                </div>
                <div className="mt-2 h-[6px] overflow-hidden rounded-full bg-[#e8e8e8]" aria-hidden="true">
                  <div className="h-full rounded-full transition-[background-color] duration-300" style={{ width: `${share}%`, background: barColor }} />
                </div>
              </div>

              <div className="gb-list mt-2 flex-1 overflow-y-auto border-t border-[#eee] px-5 pb-20 pt-1">
                {list.map((group) => (
                  <div key={group.cat}>
                    <p className="mt-3 text-[0.64rem] font-medium uppercase tracking-[0.08em] text-[#888]">
                      {group.cat} <span className="text-[#bbb]">({group.items.length})</span>
                    </p>
                    {group.items.map((item) => {
                      const checked = inCart.includes(item.id);
                      const first = item.id === "chicken" && inCart.length === 0;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggle(item.id)}
                          aria-pressed={checked}
                          className="gb-item flex w-full items-center gap-3 py-1.5 text-left"
                        >
                          <span className={`gb-check ${checked ? "gb-check-on" : ""} ${first ? "gb-hint" : ""}`} aria-hidden="true">
                            {checked && "✓"}
                          </span>
                          <span className="min-w-0">
                            <span className={`block text-[0.86rem] leading-tight ${checked ? "text-[#aaa] line-through" : "text-[#111]"}`}>{item.name}</span>
                            <span className={`block text-[0.7rem] ${checked ? "text-[#bbb] line-through" : "text-[#777]"}`}>
                              {money(item.price)} · ×{item.qty} · {item.unit}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addNext}
                className="gb-fab absolute bottom-[78px] right-4 z-10"
                aria-label="Add the next item to the cart"
              >
                +
              </button>
              <div style={{ left: 0, right: 0, bottom: 0 }} className="gb-checkout pointer-events-none absolute bg-gradient-to-t from-white via-white/95 to-transparent px-5 pb-6 pt-8">
                <button
                  type="button"
                  onClick={checkout}
                  disabled={inCart.length === 0}
                  className="pointer-events-auto w-full rounded-full bg-[#0b5d45] py-2.5 text-[0.85rem] font-semibold text-white transition-opacity disabled:opacity-35"
                >
                  {inCart.length === 0 ? "Tap items to fill the cart" : `Check out · ${inCart.length} item${inCart.length > 1 ? "s" : ""}`}
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center px-6 pb-8 pt-10 text-center">
              <div className={`grid h-16 w-16 place-items-center rounded-full text-[1.8rem] text-white ${over ? "bg-[#ef4444]" : "bg-[#22c55e]"}`}>
                {over ? "!" : "✓"}
              </div>
              <p className="mt-4 text-[1.45rem] font-bold leading-tight text-[#111]">{over ? "Over budget" : "Under budget"}</p>
              <p className="mt-1 text-[0.85rem] text-[#666]">
                {money(spentTarget)} of {money(BUDGET)} · {over ? `${money(spentTarget - BUDGET)} over` : `${money(BUDGET - spentTarget)} left`}
              </p>
              <p className="mt-6 rounded-2xl bg-[#f1f8f3] px-4 py-3 text-[0.82rem] leading-snug text-[#0b5d45]">
                {over
                  ? "That's the point of the app: you see it at the shelf, not at the register."
                  : "Nice trip. That running total is the whole idea."}
                <strong className="mt-1 block">30,000+ people shop with GroceryBudget.</strong>
              </p>
              <div className="mt-auto grid w-full gap-2 pt-6">
                <a href="/work/grocerybudget/" className="rounded-full bg-[#0b5d45] py-2.5 text-[0.85rem] font-semibold text-white">Read the case study</a>
                <button type="button" onClick={reset} className="rounded-full border border-[#ddd] py-2.5 text-[0.85rem] font-semibold text-[#111]">Shop again</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
