"use client";

import { FormEvent, useState } from "react";
import { Reveal } from "./reveal";

type Status = "idle" | "loading" | "success" | "already" | "error";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "Something went wrong. Try again.");
        return;
      }

      setStatus(data.alreadyJoined ? "already" : "success");
    } catch {
      setStatus("error");
      setErrorMessage("Couldn't reach the server. Check your connection and try again.");
    }
  }

  return (
    <section id="early-access" className="px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange">
            Early access
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Join the SAGA early access list
          </h2>
          <p className="mx-auto mt-4 max-w-md text-ink-muted">
            We'll reach out as new profiles, Ask SAGA, and Builder
            Opportunities open up.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          {status === "success" || status === "already" ? (
            <div
              role="status"
              className="mx-auto max-w-md rounded-md border border-hair bg-surface px-6 py-5 text-ink"
            >
              {status === "already"
                ? "You're already on the list — we'll be in touch."
                : "You're on the list. We'll be in touch."}
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="focus-ring w-full rounded-md border border-hair bg-surface px-4 py-3 text-ink placeholder:text-ink-muted"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="focus-ring shrink-0 rounded-md bg-orange px-6 py-3 font-semibold text-[#080B0D] transition-transform hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100"
              >
                {status === "loading" ? "Joining…" : "Join SAGA"}
              </button>
            </form>
          )}

          {status === "error" && (
            <p role="alert" className="mt-3 font-mono text-xs text-orange">
              {errorMessage}
            </p>
          )}

          <div className="mx-auto mt-4 flex max-w-md items-center justify-center gap-2">
            <label htmlFor="role" className="font-mono text-xs text-ink-muted">
              Optional — I'm a
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              disabled={status === "loading" || status === "success" || status === "already"}
              className="focus-ring rounded-md border border-hair bg-surface px-2 py-1 font-mono text-xs text-ink"
            >
              <option value="">Prefer not to say</option>
              <option value="builder">Builder</option>
              <option value="investor">Investor</option>
              <option value="researcher">Researcher</option>
              <option value="community">Community member</option>
            </select>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
