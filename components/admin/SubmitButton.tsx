"use client";

import { useFormStatus } from "react-dom";

/**
 * Submit button that reports the parent form's pending state.
 *
 * Must be rendered *inside* the <form> it belongs to — useFormStatus reads the
 * status of the nearest form ancestor, and returns pending: false anywhere else.
 */
export default function SubmitButton({
  label,
  pendingLabel = "Working…",
}: {
  label: string;
  pendingLabel?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className="admin-btn" disabled={pending} aria-busy={pending}>
      {pending && <span className="admin-spinner" aria-hidden="true" />}
      {pending ? pendingLabel : label}
    </button>
  );
}
