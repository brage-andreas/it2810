import { type ComponentPropsWithoutRef, type PropsWithChildren } from "react";
import { cn } from "../utils/cn.ts";

type GlowProps<T extends React.ElementType = "div"> = ComponentPropsWithoutRef<T> &
  PropsWithChildren & {
    as?: React.ElementType;
    backgroundClassName?: string;
    className?: string;
    innerClassName?: string;
    rounding?: `rounded-${string}` | null;
    withBorder?: boolean;
    withPadding?: boolean;
  };

export function Glow<T extends React.ElementType = "div">({
  as,
  backgroundClassName,
  children,
  className,
  innerClassName,
  rounding = "rounded-lg",
  withBorder,
  withPadding,
  ...props
}: GlowProps<T>) {
  const Component = as || "div";

  return (
    <Component {...props} className={cn("relative", rounding, className)}>
      <div
        aria-hidden
        className={cn("absolute inset-0 pointer-events-none blur-lg bg-zinc-400/35", rounding, backgroundClassName)}
      />

      <div
        className={cn(
          "flex flex-col gap-3 backdrop-blur-lg",
          rounding,
          withPadding && "p-3",
          withBorder && "border border-white/10",
          innerClassName
        )}
      >
        {children}
      </div>
    </Component>
  );
}
