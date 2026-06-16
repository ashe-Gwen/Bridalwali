"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitBooking, type BookingState } from "@/app/_actions/booking";
import { CITIES } from "@/lib/constants";

const initialState: BookingState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn btn-primary w-full disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send Booking Request"}
    </button>
  );
}

export function BookingForm({
  vendorId,
  vendorName,
  defaultCity,
  serviceTypes,
}: {
  vendorId: string;
  vendorName: string;
  defaultCity: string;
  serviceTypes: readonly string[];
}) {
  const [state, formAction] = useActionState(submitBooking, initialState);

  if (state.status === "success") {
    return (
      <div className="surface-card p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald text-2xl text-ivory">
          ✓
        </div>
        <h3 className="display-tight mt-5 font-display text-3xl text-ink">
          Request sent!
        </h3>
        <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
          {vendorName} will reach out shortly to confirm your booking. Keep an
          eye on your phone.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="vendorId" value={vendorId} />

      <Field label="Your name" error={state.errors?.customerName}>
        <input
          name="customerName"
          required
          placeholder="e.g. Priya Sharma"
          className={inputCls}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone" error={state.errors?.phone}>
          <input
            name="phone"
            required
            inputMode="tel"
            placeholder="+91 98XXX XXXXX"
            className={inputCls}
          />
        </Field>
        <Field label="Email (optional)" error={state.errors?.email}>
          <input name="email" type="email" placeholder="you@email.com" className={inputCls} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your city" error={state.errors?.city}>
          <select name="city" required defaultValue={defaultCity} className={inputCls}>
            <option value="">Select city</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Service" error={state.errors?.serviceType}>
          <select name="serviceType" required defaultValue="" className={inputCls}>
            <option value="">Select service</option>
            {serviceTypes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Event date (optional)" error={state.errors?.eventDate}>
        <input name="eventDate" type="date" className={inputCls} />
      </Field>

      <Field label="Message (optional)" error={state.errors?.message}>
        <textarea
          name="message"
          rows={3}
          placeholder="Share your event date, look, timelines or any details…"
          className={`${inputCls} resize-none`}
        />
      </Field>

      {state.status === "error" && state.message && (
        <p className="rounded-lg border border-ink/30 bg-ink/5 px-4 py-2.5 text-sm text-ink">
          {state.message}
        </p>
      )}

      <SubmitButton />
      <p className="text-center text-[0.7rem] text-ink-soft/70">
        No payment required. {vendorName} confirms availability before any work
        begins.
      </p>
    </form>
  );
}

const inputCls =
  "w-full rounded-lg border border-brass bg-ivory px-4 py-2.5 font-body text-sm text-ink outline-none transition-colors placeholder:text-ink-soft/50 focus:border-ink";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ink-soft">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-ink-soft">{error}</span>}
    </label>
  );
}
