"use client";

import { useTransition } from "react";

interface DeleteButtonProps {
  id: string;
  title: string;
  action: (id: string) => Promise<void>;
}

export default function DeleteButton({ id, title, action }: DeleteButtonProps) {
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
