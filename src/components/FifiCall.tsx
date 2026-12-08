"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/assetPath";
import { unlock } from "@/lib/secrets";
import { site } from "@/content/site";

// Rebuilt from Fifi's real call screen (ringrise src/wake/callSurface.tsx): full-bleed scene, the caller in front,
// story-style dashes up top, one caption line, and replay / hang up / pause underneath.
// The alarm itself rings through AlarmKit, so the "before" state is a lock-screen alarm, not a fake CallKit screen.
type State = "alarm" | "call" | "ended" | "snoozed";

// Approved facts only (../troy-job-search/profile.md).
const script = (greeting: string) => [
  `${greeting}! It's Fifi. Troy asked me to call you.`,
  "Quick version: he's a product designer who also builds.",
  "He designed and built me. I'm an alarm that rings like a call.",
  "He also designed, built and grew GroceryBudget to 30,000+ users.",
  "Before that, three years of B2B SaaS at Velaro and GrowthBox.",
  "And the big news: he's looking for his next full-time role.",
  "Remote from the Philippines, and happy to work your team's hours.",
  "That's my time. Go say hi to him!",
];
const poses = ["greeting", "talking", "talking", "reporting", "reporting", "celebrate", "talking", "wave"];

const greetingFor = (hour: number) => (hour < 5 ? "Hey, night owl" : hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening");
const lineMs = (text: string) => 1600 + text.length * 42;

export function FifiCall({ onClose }: { onClose?: () => void }) {
  const [state, setState] = useState<State>("alarm");
  const [lines, setLines] = useState(() => script("Hi"));
  const [line, setLine] = useState(0);
  const [paused, setPaused] = useState(false);
  const [run, setRun] = useState(0); // restarts the current dash when a line is replayed
  const [now, setNow] = useState("6:00");
  const timer = useRef<number | undefined>(undefined);
  const startedAt = useRef(0);
  const remaining = useRef(0);
  const waitFor = useRef(0);

  useEffect(() => {
    const date = new Date();
    setLines(script(greetingFor(date.getHours())));
    setNow(date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M$/i, ""));
  }, []);

  const text = lines[line] ?? "";
  const last = line === lines.length - 1;

  // Advance line by line; pausing freezes the timer and the dash together.
  useEffect(() => {
    if (state !== "call" || paused) return;
    const wait = remaining.current || lineMs(text);
    remaining.current = 0;
    startedAt.current = Date.now();
    waitFor.current = wait;
    timer.current = window.setTimeout(() => {
      remaining.current = 0;
      if (last) {
        unlock("full-call");
        setState("ended");
      } else {
        setLine((l) => l + 1);
      }
    }, wait);
    return () => window.clearTimeout(timer.current);
  }, [state, paused, line, run, text, last]);

  const answer = () => {
    remaining.current = 0;
    setLine(0);
    setPaused(false);
    setState("call");
    unlock("picked-up");
  };
  const replay = () => {
    remaining.current = 0;
    setPaused(false);
    setRun((r) => r + 1);
  };
  // Keep what's left of the line, so resuming finishes it instead of starting over.
  const togglePause = () => {
    if (!paused) remaining.current = Math.max(1, waitFor.current - (Date.now() - startedAt.current));
    setPaused((p) => !p);
  };
  const hangUp = () => {
    remaining.current = 0;
    setState("ended");
  };
  const snooze = () => {
    setState("snoozed");
    unlock("declined");
  };

  return (
    <div className="phone-wrap relative mx-auto w-[min(78%,260px)] sm:w-[min(100%,310px)]">
      <div className="phone-glow" aria-hidden="true" />
      <div className={`phone ${state === "alarm" ? "phone-ringing" : ""}`}>
        <div className="phone-screen fifi-screen">
          <Image src={assetPath("/work/fifi/scene-dawn.webp")} alt="" fill sizes="310px" className={`object-cover transition-[filter] duration-500 ${state === "call" ? "" : "blur-[6px] brightness-[0.55]"}`} />

          {state === "call" && (
            <>
              <div className="fifi-scrim-top" aria-hidden="true" />
              <div className="fifi-scrim-bottom" aria-hidden="true" />
              <div className="relative z-10 flex gap-[3px] px-5 pt-11" aria-hidden="true">
                {lines.map((_, i) => (
                  <span key={i} className="fifi-dash">
                    <span
                      key={i === line ? `${line}-${run}` : i}
                      className={i < line ? "fifi-dash-done" : i === line ? "fifi-dash-on" : ""}
                      style={i === line ? { animationDuration: `${lineMs(text)}ms`, animationPlayState: paused ? "paused" : "running" } : undefined}
                    />
                  </span>
                ))}
              </div>
              <div className="absolute inset-x-0 bottom-[96px] z-[5] mx-auto h-[56%] w-[86%]">
                <Image key={poses[line]} src={assetPath(`/work/fifi/char-${poses[line]}.webp`)} alt="Fifi the cat, talking" fill sizes="270px" className="cat-bob object-contain object-bottom" />
              </div>
              <p key={`${line}-${run}`} className="fifi-caption" aria-live="polite">{text}</p>
              <div className="absolute inset-x-0 bottom-6 z-10 flex items-center justify-center gap-6">
                <button type="button" onClick={replay} className="fifi-ctl" aria-label="Replay this line">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.4-5.7" /><path d="M20 4v5h-5" /></svg>
                </button>
                <button type="button" onClick={hangUp} className="call-circle h-[60px] w-[60px] bg-[#ff3b30]" aria-label="Hang up"><PhoneIcon down /></button>
                <button type="button" onClick={togglePause} className="fifi-ctl" aria-label={paused ? "Resume" : "Pause"} aria-pressed={paused}>
                  {paused ? (
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="white" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="white" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1.5" /><rect x="14" y="4" width="4" height="16" rx="1.5" /></svg>
                  )}
                </button>
              </div>
            </>
          )}

          {state === "alarm" && (
            <div className="relative z-10 flex flex-1 flex-col items-center px-5 pb-7 pt-14 text-center text-white">
              <p className="text-[0.85rem] font-medium text-white/80">Wake-up call</p>
              <p className="display text-[4.2rem] font-semibold leading-none tracking-[-0.03em]" suppressHydrationWarning>{now}</p>
              <div className="fifi-alert mt-auto w-full">
                <div className="flex items-center gap-3">
                  <Image src={assetPath("/work/fifi/icon.png")} alt="" width={40} height={40} className="rounded-[10px]" />
                  <div className="min-w-0 text-left">
                    <p className="text-[0.9rem] font-semibold">Fifi is calling</p>
                    <p className="text-[0.75rem] text-white/70">She has a minute about Troy.</p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button type="button" onClick={snooze} className="rounded-full bg-white/15 py-2.5 text-[0.82rem] font-semibold">Snooze</button>
                  <button type="button" onClick={answer} className="call-accept-pill rounded-full bg-[#ffee98] py-2.5 text-[0.82rem] font-semibold text-[#06182e]">Answer</button>
                </div>
              </div>
            </div>
          )}

          {(state === "ended" || state === "snoozed") && (
            <div className="relative z-10 flex flex-1 flex-col items-center px-6 pb-7 pt-12 text-center text-white">
              <p className="text-[0.8rem] text-white/70">{state === "ended" ? "Call ended" : "Snoozed · Fifi"}</p>
              <div className="relative mt-3 h-[170px] w-[160px]">
                <Image src={assetPath(`/work/fifi/char-${state === "ended" ? "celebrate" : "wave"}.webp`)} alt="" fill sizes="160px" className="object-contain" />
              </div>
              <p className="mt-3 text-[0.92rem] font-medium leading-snug">
                {state === "ended" ? "Troy's open to full-time roles. He'd love to hear from you." : "No worries. Troy's work is all on this page, and so is his email."}
              </p>
              <div className="mt-auto grid w-full gap-2 pt-5">
                <a href={`mailto:${site.email}`} className="rounded-full bg-[#ffee98] py-2.5 text-[0.85rem] font-semibold text-[#06182e]">Email Troy</a>
                <a href="/work/fifi/" className="rounded-full border border-white/30 py-2.5 text-[0.85rem] font-semibold">See how I built Fifi</a>
                <button type="button" onClick={answer} className="py-1 text-[0.78rem] text-white/70 hover:text-white">{state === "ended" ? "Call again" : "Answer now"}</button>
                {onClose && <button type="button" onClick={onClose} className="py-1 text-[0.78rem] text-white/60 hover:text-white">Close</button>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PhoneIcon({ down = false }: { down?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="white" aria-hidden="true" style={down ? { transform: "rotate(135deg)" } : undefined}>
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8z" />
    </svg>
  );
}
