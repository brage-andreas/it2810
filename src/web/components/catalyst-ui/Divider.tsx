import { cn } from "../../utils/cn.ts";

export function Divider({
  className,
  soft = false,
  ...props
}: React.ComponentPropsWithoutRef<"hr"> & { soft?: boolean }) {
  return (
    <hr
      role="presentation"
      {...props}
      className={cn(
        "w-full border-t",
        soft && "border-zinc-950/5 dark:border-white/5",
        !soft && "border-zinc-950/10 dark:border-white/10",
        className
      )}
    />
  );
}
