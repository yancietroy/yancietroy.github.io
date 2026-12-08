"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

/** A compose window. There's no server: Send opens the visitor's own mail app with it filled in. */
export function HireForm() {
  const [from, setFrom] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const send = (event: FormEvent) => {
    event.preventDefault();
    const body = from ? `${message}\n\n${from}` : message;
    const params = new URLSearchParams({ subject: subject || "Hi Troy", body }).toString().replace(/\+/g, "%20");
    window.location.href = `mailto:${site.email}?${params}`;
  };

  return (
    <form onSubmit={send} className="compose card overflow-hidden" aria-label="Write Troy an email">
      <div className="flex items-center gap-2 border-b rule bg-[var(--surface-2)] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="label ml-3 text-[0.7rem] text-[var(--ink-3)]">New message</span>
      </div>
      <div className="compose-row">
        <span>To</span>
        <span className="text-[var(--ink)]">{site.email}</span>
      </div>
      <label className="compose-row">
        <span>From</span>
        <input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Your name, company" autoComplete="organization" />
      </label>
      <label className="compose-row">
        <span>Subject</span>
        <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Product designer role at …" />
      </label>
      <label className="block">
        <span className="sr-only">Message</span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={6}
          placeholder="Hi Troy, we're building … and your GroceryBudget work caught our eye."
          className="block w-full resize-none bg-transparent px-5 py-4 text-[0.98rem] text-[var(--ink)] outline-none placeholder:text-[var(--ink-3)]"
        />
      </label>
      <div className="flex items-center justify-between gap-3 border-t rule px-5 py-3">
        <span className="label text-[0.66rem] text-[var(--ink-3)]">Opens in your mail app</span>
        <button type="submit" className="button button-solid">Send ↗</button>
      </div>
    </form>
  );
}
