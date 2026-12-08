"use client";

import { useEffect, useRef, useState } from "react";
import { FifiCall } from "./FifiCall";

/** "Fifi is calling" on her card: opens the call in a dialog. The phone only mounts while open. */
export function FifiCallButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const close = () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setOpen(false);
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="call-open">
        <span className="ring-dot" aria-hidden="true" /> Fifi is calling
      </button>
      <dialog
        ref={dialog}
        className="call-dialog"
        aria-label="A call from Fifi"
        onClose={close}
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        {open && <FifiCall onClose={close} />}
      </dialog>
    </>
  );
}
