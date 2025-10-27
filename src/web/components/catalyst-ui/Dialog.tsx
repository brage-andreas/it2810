import type React from "react";
import * as Headless from "@headlessui/react";
import { cn } from "../../utils/cn.ts";
import { Text } from "./Text";

const sizes = {
  "2xl": "sm:max-w-2xl",
  "3xl": "sm:max-w-3xl",
  "4xl": "sm:max-w-4xl",
  "5xl": "sm:max-w-5xl",
  "lg": "sm:max-w-lg",
  "md": "sm:max-w-md",
  "sm": "sm:max-w-sm",
  "xl": "sm:max-w-xl",
  "xs": "sm:max-w-xs",
};

export function Dialog({
  children,
  className,
  size = "lg",
  ...props
}: Omit<Headless.DialogProps, "as" | "className"> & {
  children: React.ReactNode;
  className?: string;
  size?: keyof typeof sizes;
}) {
  return (
    <Headless.Dialog {...props}>
      <Headless.DialogBackdrop
        className="fixed inset-0 flex w-screen justify-center overflow-y-auto bg-zinc-950/25 px-2 py-2 transition duration-100 focus:outline-0 data-closed:opacity-0 data-enter:ease-out data-leave:ease-in sm:px-6 sm:py-8 lg:px-8 lg:py-16 dark:bg-zinc-950/50"
        transition
      />

      <div className="fixed inset-0 w-screen overflow-y-auto pt-6 sm:pt-0">
        <div className="grid min-h-full justify-items-center grid-rows-[1fr_auto_3fr] p-4">
          <Headless.DialogPanel
            className={cn(
              sizes[size],
              "row-start-2 w-full min-w-0 bg-white p-(--gutter,className) shadow-lg ring-1 ring-zinc-950/10 [--gutter:--spacing(8)] sm:mb-auto rounded-2xl dark:bg-zinc-900 dark:ring-white/10 forced-colors:outline",
              "transition duration-100 will-change-transform data-closed:translate-y-12 data-closed:opacity-0 data-enter:ease-out data-leave:ease-in sm:data-closed:translate-y-0 sm:data-closed:data-enter:scale-95"
            )}
            transition
          >
            {children}
          </Headless.DialogPanel>
        </div>
      </div>
    </Headless.Dialog>
  );
}

export function DialogActions({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      {...props}
      className={cn(
        "mt-8 flex flex-col-reverse items-center justify-end gap-3 *:w-full sm:flex-row sm:*:w-auto",
        className
      )}
    />
  );
}

export function DialogBody({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div {...props} className={cn("mt-6", className)} />;
}

export function DialogDescription({
  className,
  ...props
}: Omit<Headless.DescriptionProps<typeof Text>, "as" | "className"> & { className?: string }) {
  return <Headless.Description as={Text} {...props} className={cn("mt-2 text-pretty", className)} />;
}

export function DialogTitle({
  className,
  ...props
}: Omit<Headless.DialogTitleProps, "as" | "className"> & { className?: string }) {
  return (
    <Headless.DialogTitle
      {...props}
      className={cn("text-lg/6 font-semibold text-balance text-zinc-950 sm:text-base/6 dark:text-white", className)}
    />
  );
}

export function DialogCloseButton({
  className,
  ...props
}: Omit<Headless.CloseButtonProps, "as" | "className"> & { className?: string }) {
  return (
    <Headless.CloseButton
      aria-label="Close"
      className={cn("dark:text-white cursor-pointer hover:text-black/75 dark:hover:text-white/75", className)}
      type="button"
      {...props}
    >
      <svg
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M6 18 18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Headless.CloseButton>
  );
}
