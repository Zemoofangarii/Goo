"use client";
import { Trash2 } from "lucide-react";

/** Server-action delete with a native confirm. */
export function DeleteButton({ action, message, label }: { action: () => Promise<void>; message: string; label: string }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
    >
      <button className="btn btn-danger btn-sm" aria-label={label} title={label}>
        <Trash2 size={14} />
      </button>
    </form>
  );
}
