"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Tulis email yang valid dulu, ya.");
      return;
    }

    setError("");
    setSubscribed(true);
  }

  if (subscribed) {
    return (
      <div
        className="flex items-start gap-3 rounded-xl border-[3px] border-ink bg-pop p-4 shadow-[5px_5px_0_0_var(--ink)]"
        role="status"
      >
        <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-display text-xl leading-none tracking-wide">
            Kamu masuk daftar tunggu!
          </p>
          <p className="mt-2 text-sm font-semibold text-ink/75">
            Edisi #10 mendarat di inbox kamu hari Jumat.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <label
        htmlFor="email"
        className="block text-xs font-extrabold uppercase tracking-widest text-ink/70"
      >
        Email kamu
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="kamu@email.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "email-error" : undefined}
          className="sm:flex-1"
        />
        <Button type="submit" variant="pop">
          Gabung
          <Send className="size-4" aria-hidden="true" />
        </Button>
      </div>
      {error ? (
        <p id="email-error" className="text-sm font-bold text-flame">
          {error}
        </p>
      ) : (
        <p className="text-xs font-semibold text-ink/50">
          Gratis, tanpa spam. Berhenti berlangganan kapan saja.
        </p>
      )}
    </form>
  );
}
