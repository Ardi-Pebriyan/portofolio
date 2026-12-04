import { useInView } from "../../hooks/useInView";
import { cn } from "../../lib/cn";

export default function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  once = true,
  ...props
}) {
  const [ref, inView] = useInView({ once });

  return (
    <Tag
      ref={ref}
      className={cn("reveal", inView && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
}
