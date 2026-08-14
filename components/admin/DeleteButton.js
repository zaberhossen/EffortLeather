"use client";

import { useTransition } from "react";

export default function DeleteButton({ id, title, action }) {
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    startTransition(() => {
      action(id);
    });
  }

  return (
    <button
      type="button"
      className="admin-link-btn danger"
      onClick={handleClick}
      disabled={isPending}
    >
      {isPending ? "Deleting…" : "Delete"}
    </button>
  );
}
