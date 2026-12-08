"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/assetPath";
import { unlock } from "@/lib/secrets";
import { site } from "@/content/site";

type State = "ringing" | "connected" | "ended" | "declined";

// Every fact here is an approved one (../troy-job-search/profile.md). Fifi talks; Troy doesn't brag.
const script = (greeting: string) => [
  `${greeting}! It's Fifi. Troy asked me to call you.`,
  "Quick version: he's a product designer who also builds.",
  "He designed me, built me and shipped me to the App Store. I'm an alarm that rings like a call.",
  "He also designed, built and grew GroceryBudget to 30,000+ users. It hit #1 in US App Store search for “grocery budget”.",
  "Before that, B2B SaaS at Velaro: inboxes, AI chatbots, workflow builders.",
  "He works remote from the Philippines, and fits around your team’s time zone.",
  "That's my time. Want to see how he built me?",
];

const greetingFor = (hour: number) => (hour < 5 ? "Hey, night owl" : hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening");
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** The hero's phone: Fifi rings, you pick up, and she introduces Troy in captions (voice optional). */
export function FifiCall({ onClose }: { onClose?: () => void }) {
  const [state, setState] = useState<State>("ringing");
  const [lines, setLines] = useState(() => script("Hi"));
  const [line, setLine] = useState(0);
  const [typed, setTyped] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [voice, setVoice] = useState(false);
  const [now, setNow] = useState("9:41");
  const advanceTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const date = new Date();
    setLines(script(greetingFor(date.getHours())));
    setNow(date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M$/i, ""));
  }, []);

  const text = lines[line] ?? "";
  const done = typed >= text.length;
  const last = line === lines.length - 1;

  // Type the current line out, a few characters a frame.
  useEffect(() => {
    if (state !== "connected" || done) return;
    const id = window.setTimeout(() => setTyped((t) => Math.min(text.length, t + 2)), 28);
    return () => window.clearTimeout(id);
  }, [state, typed, done, text]);

  // Read the line aloud when voice is on.
  useEffect(() => {
    if (state !== "connected" || !voice || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.replace(/[“”]/g, ""));
    utterance.pitch = 1.5;
    utterance.rate = 1.05;
    window.speechSynthesis.speak(utterance);
  }, [state, voice, line, text]);

  // Once a line is fully shown, move on after a reading pause.
  useEffect(() => {
    window.clearTimeout(advanceTimer.current);
    if (state !== "connected" || !done || last) return;
    advanceTimer.current = window.setTimeout(() => next(), 1400 + text.length * 22);
    return () => window.clearTimeout(advanceTimer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, done, last, line]);

  useEffect(() => {
    if (state === "connected" && last && done) unlock("full-call");
  }, [state, last, done]);

  useEffect(() => {
    if (state !== "connected") return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [state]);

  useEffect(() => () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  const next = useCallback(() => {
    if (!done) return setTyped(text.length);
    if (last) return;
    setLine((l) => l + 1);
    setTyped(0);
  }, [done, last, text.length]);

  const answer = () => {
    setLine(0);
    setTyped(0);
    setSeconds(0);
    setState("connected");
    unlock("picked-up");
  };
  const hangUp = () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setState("ended");
  };
  const decline = () => {
    setState("declined");
    unlock("declined");
  };

  const pose = state === "ended" ? "celebrate" : last && done ? "pointing" : "talking";

  return (
    <div className="phone-wrap relative mx-auto w-[min(78%,260px)] sm:w-[min(100%,310px)] stack-fill">
      <div className="phone-glow" aria-hidden="true" />
      <div className={`phone ${state === "ringing" ? "phone-ringing" : ""}`}>
        <div className="phone-screen">
          <div className="flex items-center justify-between px-6 pt-3 text-[0.72rem] font-semibold text-white/90">
            <span suppressHydrationWarning>{now}</span>
            <span className="phone-island" aria-hidden="true" />
            <span aria-hidden="true">●●● 5G</span>
          </div>

          {state === "ringing" && (
            <div className="flex flex-1 flex-col items-center px-6 pb-8 pt-10 text-center">
              <p className="text-[0.8rem] text-white/60">Incoming call…</p>
              <div className="relative mt-6 grid place-items-center">
                <span className="ring-pulse" aria-hidden="true" />
                <span className="ring-pulse ring-pulse-2" aria-hidden="true" />
                <Image src={assetPath("/work/fifi/char-caller.webp")} alt="" width={112} height={112} className="relative rounded-full border-2 border-white/20" />
              </div>
              <p className="display mt-5 text-[2rem] font-bold leading-none text-white">Fifi</p>
              <p className="mt-2 text-[0.82rem] text-white/60">calling about Troy</p>
              <div className="mt-auto grid w-full grid-cols-2 gap-6 pt-10">
                <button type="button" onClick={decline} className="call-btn group" aria-label="Decline Fifi's call">
                  <span className="call-circle bg-[#ff453a]"><PhoneIcon down /></span>
                  <span className="text-[0.75rem] text-white/80">Decline</span>
                </button>
                <button type="button" onClick={answer} className="call-btn group" aria-label="Answer Fifi's call">
                  <span className="call-circle call-accept bg-[#30d158]"><PhoneIcon /></span>
                  <span className="text-[0.75rem] text-white/80">Accept</span>
                </button>
              </div>
            </div>
          )}

          {state === "connected" && (
            <div className="flex flex-1 flex-col px-5 pb-6 pt-5">
              <div className="text-center">
                <p className="text-[0.95rem] font-semibold text-white">Fifi</p>
                <p className="mono text-[0.75rem] text-[#30d158]">{clock(seconds)}</p>
              </div>
              <div className="relative mx-auto mt-2 h-[170px] w-[150px]">
                <Image key={pose} src={assetPath(`/work/fifi/char-${pose}.webp`)} alt="Fifi the cat, talking" fill sizes="150px" className="cat-bob object-contain" />
              </div>
              <button type="button" onClick={next} className="caption mt-3 min-h-[118px] text-left" aria-live="polite" aria-label="Next line">
                <span>{text.slice(0, typed)}</span>
                {!done && <span className="caret" aria-hidden="true" />}
              </button>
              <div className="mt-2 flex justify-center gap-1.5" aria-hidden="true">
                {lines.map((_, i) => <span key={i} className={`h-1 rounded-full transition-all ${i === line ? "w-4 bg-[#ffee98]" : "w-1 bg-white/25"}`} />)}
              </div>
              {last && done ? (
                <div className="mt-4 grid gap-2">
                  <a href="/work/fifi/" onClick={hangUp} className="rounded-full bg-[#ffee98] py-2.5 text-center text-[0.85rem] font-semibold text-[#06182e]">See how I built Fifi</a>
                  <a href={`mailto:${site.email}`} className="rounded-full border border-white/25 py-2.5 text-center text-[0.85rem] font-semibold text-white">Email Troy</a>
                </div>
              ) : (
                <div className="mt-auto flex items-center justify-between pt-4">
                  <button type="button" onClick={() => setVoice((v) => !v)} className="phone-chip" aria-pressed={voice}>
                    {voice ? "🔊 Voice on" : "🔈 Voice off"}
                  </button>
                  <button type="button" onClick={hangUp} className="call-circle h-11 w-11 bg-[#ff453a]" aria-label="End call"><PhoneIcon down /></button>
                </div>
              )}
            </div>
          )}

          {(state === "ended" || state === "declined") && (
            <div className="flex flex-1 flex-col items-center px-6 pb-8 pt-8 text-center">
              <p className="text-[0.8rem] text-white/60">{state === "ended" ? `Call ended · ${clock(seconds)}` : "Missed call · Fifi"}</p>
              <div className="relative mt-4 h-[180px] w-[170px]">
                <Image src={assetPath(`/work/fifi/char-${state === "ended" ? "celebrate" : "wave"}.webp`)} alt="" fill sizes="170px" className="object-contain" />
              </div>
              <p className="caption mt-4 text-left">
                {state === "ended" ? "Thanks for picking up! The case study has the rest." : "No worries. I'll be on the case study page if you change your mind."}
              </p>
              <div className="mt-auto grid w-full gap-2 pt-6">
                <a href="/work/fifi/" className="rounded-full bg-[#ffee98] py-2.5 text-[0.85rem] font-semibold text-[#06182e]">See how I built Fifi</a>
                <button type="button" onClick={answer} className="rounded-full border border-white/25 py-2.5 text-[0.85rem] font-semibold text-white">
                  {state === "ended" ? "Call again" : "Call back"}
                </button>
                {onClose && <button type="button" onClick={onClose} className="py-1.5 text-[0.8rem] text-white/60 hover:text-white">Close</button>}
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
    <svg viewBox="0 0 24 24" width="22" height="22" fill="white" aria-hidden="true" style={down ? { transform: "rotate(135deg)" } : undefined}>
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8z" />
    </svg>
  );
}
