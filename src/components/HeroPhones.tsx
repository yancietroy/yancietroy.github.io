"use client";

import { useState } from "react";
import { FifiCall } from "./FifiCall";
import { GroceryDemo } from "./GroceryDemo";

type App = "grocerybudget" | "fifi";
const apps: { id: App; name: string; note: string }[] = [
  { id: "grocerybudget", name: "GroceryBudget", note: "Tap items into the cart" },
  { id: "fifi", name: "Fifi", note: "Pick up the call" },
];

/** Both apps, stacked like phones on a desk. GroceryBudget sits in front; tap the one behind to swap. */
export function HeroPhones() {
  const [front, setFront] = useState<App>("grocerybudget");

  return (
    <div className="mx-auto w-full max-w-[400px]">
      <div className="phone-stack">
        {apps.map((app) => {
          const isFront = app.id === front;
          return (
            <div key={app.id} className={`stack-card ${isFront ? "stack-front" : "stack-back"}`} data-app={app.id}>
              <div inert={!isFront || undefined} className="h-full">
                {app.id === "grocerybudget" ? <GroceryDemo /> : <FifiCall />}
              </div>
              {!isFront && (
                <button type="button" onClick={() => setFront(app.id)} className="stack-cover" aria-label={`Bring ${app.name} to the front`}>
                  <span className="stack-badge">
                    {app.id === "fifi" ? <><span className="ring-dot" aria-hidden="true" /> Fifi is calling</> : "Back to GroceryBudget"}
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Choose an app">
        {apps.map((app) => (
          <button
            key={app.id}
            type="button"
            role="tab"
            aria-selected={app.id === front}
            onClick={() => setFront(app.id)}
            className="stack-tab"
            data-app={app.id}
          >
            {app.name}
          </button>
        ))}
      </div>
    </div>
  );
}
