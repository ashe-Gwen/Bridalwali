"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export function AdminLogin() {
  const [state, formAction] = useActionState(login, {});

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center px-5">
      <span className="eyebrow text-center">Staff only</span>
      <h1 className="display-tight mt-3 text-center font-display text-4xl text-ink">
        Admin Dashboard
      </h1>
      <form action={formAction} className="surface-card mt-8 space-y-4 p-7">
        <label className="block">
          <span className="mb-1.5 block text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ink-soft">
            Password
          </span>
          <input
            name="password"
            type="password"
            required
            autoFocus
            className="w-full rounded-lg border border-brass bg-ivory px-4 py-2.5 text-sm text-ink outline-none focus:border-ink"
          />
        </label>
        {state.error && <p className="text-sm text-ink-soft">{state.error}</p>}
        <button type="submit" className="btn btn-primary w-full">
          Enter
        </button>
      </form>
    </div>
  );
}
