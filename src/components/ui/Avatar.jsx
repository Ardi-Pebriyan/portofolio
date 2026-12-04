import { cn } from "../../lib/cn";
import { getInitials } from "../../lib/format";

const sizes = {
  xs: "h-9 w-9 text-[11px]",
  sm: "h-11 w-11 text-sm",
  md: "h-16 w-16 text-lg",
  lg: "h-24 w-24 text-2xl",
  xl: "h-32 w-32 text-4xl",
  "2xl": "h-40 w-40 text-5xl sm:h-44 sm:w-44",
};

export default function Avatar({
  name,
  src,
  size = "md",
  className,
  ring = true,
  status = false,
}) {
  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <span
        className={cn(
          "relative grid place-items-center overflow-hidden rounded-full bg-gradient-to-br from-violet-neon via-violet-deep to-crimson font-display font-semibold text-cream shadow-[0_0_38px_-8px_rgba(139,92,246,0.75)]",
          sizes[size] ?? sizes.md,
          ring && "ring-2 ring-white/15 ring-offset-2 ring-offset-ink",
        )}
      >
        {src ? (
          <img src={src} alt={name} className="h-full w-full object-cover" />
        ) : (
          <span className="translate-y-[1px]">{getInitials(name)}</span>
        )}
      </span>
      {status ? (
        <span className="absolute bottom-1 right-1 grid h-4 w-4 place-items-center rounded-full bg-ink">
          <span className="absolute h-3 w-3 animate-ping rounded-full bg-emerald-400/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-ink" />
        </span>
      ) : null}
    </span>
  );
}
