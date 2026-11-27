"use client";

import { useState, type FormEvent } from "react";

type Text = {
  placeholder: string;
  inputLabel: string;
  button: string;
  success: string;
  error: string;
};

type State = { status: "idle" | "sending" | "done" | "error"; message: string };

export default function NewsletterForm({ text }: { text: Text }) {
  const [state, setState] = useState<State>({ status: "idle", message: "" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    setState({ status: "sending", message: "" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      if (res.ok && data?.ok) {
        form.reset();
        setState({ status: "done", message: data.message ?? text.success });
      } else {
        setState({ status: "error", message: data?.message ?? text.error });
      }
    } catch {
      setState({ status: "error", message: text.error });
    }
  }

  const sending = state.status === "sending";
  return (
    <div className="flex w-full max-w-[460px] flex-[1_1_340px] flex-col gap-3">
      <form onSubmit={onSubmit} className="flex flex-wrap gap-[10px]">
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder={text.placeholder}
          aria-label={text.inputLabel}
          aria-describedby="newsletter-status"
          className="min-h-[52px] min-w-0 flex-[1_1_220px] rounded-full border border-sand bg-white px-[18px] text-base text-coal"
        />
        <button
          type="submit"
          disabled={sending}
          className="min-h-[52px] cursor-pointer rounded-full border-0 bg-coal px-[26px] text-[15px] font-semibold text-paper disabled:cursor-wait disabled:opacity-70"
        >
          {text.button}
        </button>
      </form>
      <p
        id="newsletter-status"
        role="status"
        aria-live="polite"
        className={`m-0 min-h-[1.5em] text-sm leading-[1.5] ${
          state.status === "error" ? "font-medium text-coal" : "text-copy"
        }`}
      >
        {state.message}
      </p>
    </div>
  );
}
