"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/assetPath";
import { foundSecrets, secretCount, secrets, unlock, type SecretId } from "@/lib/secrets";

/** Secrets counter, the toast that announces a find, and the cat who peeks in from the corner. */
export function SecretsHud() {
  const [found, setFound] = useState<SecretId[]>([]);
  const [toast, setToast] = useState<{ id: SecretId; count: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [peek, setPeek] = useState(false);
  const [pets, setPets] = useState(0);
  const [hearts, setHearts] = useState<number[]>([]);
  const [run, setRun] = useState(0);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setFound(foundSecrets());
    const onSecret = (event: Event) => {
      const { id, count } = (event as CustomEvent<{ id: SecretId; count: number }>).detail;
      setFound(foundSecrets());
      setToast({ id, count });
      window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => setToast(null), 3600);
    };
    window.addEventListener("secret", onSecret);

    const hour = new Date().getHours();
    if (hour < 5) window.setTimeout(() => unlock("night-owl"), 2500);

    // Typing her name anywhere outside a field sends her running across the screen.
    let typed = "";
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea")) return;
      typed = (typed + event.key.toLowerCase()).slice(-4);
      if (typed === "fifi") {
        setRun((r) => r + 1);
        unlock("summoned");
      }
    };
    window.addEventListener("keydown", onKey);

    const onScroll = () => {
      setPeek(window.scrollY > window.innerHeight * 0.9);
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) unlock("bottom");
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("secret", onSecret);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const pet = () => {
    const next = pets + 1;
    setPets(next);
    setHearts((h) => [...h.slice(-5), Date.now()]);
    if (next >= 5) unlock("petted");
  };

  return (
    <>
      {/* The cat, peeking in once you're past the hero. */}
      <button
        type="button"
        onClick={pet}
        className={`peek-cat ${peek ? "peek-cat-in" : ""}`}
        aria-label="Pet the cat"
        tabIndex={peek ? 0 : -1}
      >
        <Image src={assetPath("/work/fifi/char-wave.webp")} alt="" width={96} height={115} />
        {hearts.map((h) => <span key={h} className="heart" aria-hidden="true">♥</span>)}
      </button>

      {run > 0 && (
        <div key={run} className="run-cat" aria-hidden="true">
          <Image src={assetPath("/work/fifi/char-celebrate.webp")} alt="" width={120} height={120} />
        </div>
      )}

      <div className="fixed bottom-4 left-4 z-40">
        {open && (
          <div className="card mb-2 w-64 p-4 shadow-2xl" role="dialog" aria-label="Secrets">
            <p className="label text-[0.68rem] text-[var(--ink-3)]">Secrets · {found.length}/{secretCount}</p>
            <ul className="mt-3 space-y-1.5 text-[0.85rem]">
              {(Object.keys(secrets) as SecretId[]).map((id) => (
                <li key={id} className={found.includes(id) ? "text-[var(--ink)]" : "text-[var(--ink-3)]"}>
                  {found.includes(id) ? `★ ${secrets[id].name}` : "☆ ???"}
                  {found.includes(id) && <span className="block text-[0.75rem] text-[var(--ink-3)]">{secrets[id].hint}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
        <button type="button" onClick={() => setOpen((o) => !o)} className="secret-chip" aria-expanded={open}>
          ★ {found.length}/{secretCount}
        </button>
      </div>

      <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4" aria-live="polite">
        {toast && (
          <p key={toast.id} className="secret-toast">
            Secret found: <strong>{secrets[toast.id].name}</strong> · {toast.count}/{secretCount}
          </p>
        )}
      </div>
    </>
  );
}
