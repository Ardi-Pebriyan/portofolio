import { cn } from "../../lib/cn";
import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}) {
  const centered = align === "center";

  return (
    <Reveal className={cn("max-w-2xl", centered && "mx-auto text-center", className)}>
      <div className={cn("mb-4 flex items-center gap-3", centered && "justify-center")}>
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-violet-neon" />
        <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-violet-soft">
          {eyebrow}
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-violet-neon" />
      </div>
      <h2 className="text-balance text-3xl font-semibold leading-[1.12] text-cream sm:text-4xl lg:text-[2.7rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-pretty text-sm leading-relaxed text-muted sm:text-[15px]">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
