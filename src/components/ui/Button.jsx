import { cn } from "../../lib/cn";

const variants = {
  primary:
    "bg-gradient-to-r from-violet-neon to-violet-deep text-white shadow-[0_12px_34px_-14px_rgba(139,92,246,0.95)] hover:brightness-110 hover:shadow-[0_18px_46px_-14px_rgba(139,92,246,1)]",
  secondary:
    "glass text-cream hover:border-violet-soft/40 hover:bg-white/[0.07] hover:shadow-[0_12px_34px_-20px_rgba(139,92,246,0.6)]",
  crimson:
    "bg-gradient-to-r from-crimson to-[#d61f4a] text-white shadow-[0_12px_34px_-14px_rgba(255,77,109,0.9)] hover:brightness-110",
  ghost: "text-cream/75 hover:bg-white/5 hover:text-cream",
  outline: "border border-line bg-transparent text-cream/85 hover:border-violet-soft/40 hover:text-cream",
};

const sizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-sm",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "right",
  className,
  children,
  type = "button",
  ...props
}) {
  const Component = href ? "a" : "button";

  return (
    <Component
      href={href}
      type={href ? undefined : type}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-tight transition-all duration-300 active:scale-[0.98]",
        variants[variant] ?? variants.primary,
        sizes[size] ?? sizes.md,
        className,
      )}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        {Icon && iconPosition === "left" ? <Icon className="h-4 w-4" /> : null}
        {children}
        {Icon && iconPosition === "right" ? (
          <Icon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        ) : null}
      </span>
      {!href && variant === "primary" ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      ) : null}
    </Component>
  );
}
