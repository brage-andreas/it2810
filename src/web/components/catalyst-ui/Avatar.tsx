import * as Headless from "@headlessui/react";
import React, { forwardRef } from "react";
import { cn } from "../../utils/cn.ts";
import { TouchTarget } from "./Button";
import { Link } from "./Link";

interface AvatarProps {
  alt?: string;
  className?: string;
  initials?: string;
  square?: boolean;
  src?: null | string;
}

export function Avatar({
  alt = "",
  className,
  initials,
  square = false,
  src = null,
  ...props
}: AvatarProps & React.ComponentPropsWithoutRef<"span">) {
  return (
    <span
      data-slot="avatar"
      {...props}
      className={cn(
        // Basic layout
        "inline-grid shrink-0 align-middle [--avatar-radius:20%] *:col-start-1 *:row-start-1",
        "outline -outline-offset-1 outline-black/10 dark:outline-white/10",
        // Border radius
        square ? "rounded-(--avatar-radius,className) *:rounded-(--avatar-radius)" : "rounded-full *:rounded-full"
      )}
    >
      {initials && (
        <svg
          aria-hidden={alt ? undefined : "true"}
          className="size-full fill-current p-[5%] text-[48px] font-medium uppercase select-none"
          viewBox="0 0 100 100"
        >
          {alt && <title>{alt}</title>}
          <text alignmentBaseline="middle" dominantBaseline="middle" dy=".125em" textAnchor="middle" x="50%" y="50%">
            {initials}
          </text>
        </svg>
      )}
      {src && <img alt={alt} className="size-full" src={src} />}
    </span>
  );
}

export const AvatarButton = forwardRef(
  (
    {
      alt,
      className,
      initials,
      square = false,
      src,
      ...props
    }: AvatarProps &
      (
        | (Omit<Headless.ButtonProps, "as" | "className"> & { href?: never })
        | (Omit<React.ComponentPropsWithoutRef<typeof Link>, "className"> & { href: string })
      ),
    ref: React.ForwardedRef<HTMLButtonElement>
  ) => {
    const classes = cn(
      square ? "rounded-[20%]" : "rounded-full",
      "relative inline-grid focus:not-data-focus:outline-hidden data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-blue-500",
      className
    );

    return typeof props.href === "string" ? (
      <Link {...props} className={classes} ref={ref as React.ForwardedRef<HTMLAnchorElement>}>
        <TouchTarget>
          <Avatar alt={alt} initials={initials} square={square} src={src} />
        </TouchTarget>
      </Link>
    ) : (
      <Headless.Button {...props} className={classes} ref={ref}>
        <TouchTarget>
          <Avatar alt={alt} initials={initials} square={square} src={src} />
        </TouchTarget>
      </Headless.Button>
    );
  }
);
