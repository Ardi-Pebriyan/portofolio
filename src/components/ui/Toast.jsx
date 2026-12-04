import { useEffect } from "react";
import { cn } from "../../lib/cn";
import { Check, X } from "../icons";

export default function Toast({ message, onClose, tone = "success" }) {
  useEffect(() => {
    if (!message) return undefined;
    const timeout = setTimeout(() => onClose?.(), 4200);
    return () => clearTimeout(timeout);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-[90] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0"
    >
      <div className="glass-strong flex items-start gap-3 rounded-2xl border-violet-soft/25 p-4 shadow-2xl shadow-black/50">
        <span
          className={cn(
            "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full",
            tone === "error"
              ? "bg-crimson/15 text-crimson-soft"
              : "bg-emerald-400/15 text-emerald-300",
          )}
        >
          <Check className="h-4 w-4" />
        </span>
        <p className="flex-1 text-sm leading-relaxed text-cream/90">{message}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup notifikasi"
          className="rounded-md p-1 text-muted transition hover:bg-white/5 hover:text-cream"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
