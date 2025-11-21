import { IconLoader2 } from "@tabler/icons-react";
import { Text } from "./catalyst-ui/Text.tsx";

export function Loading({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="flex flex-row gap-2 items-center">
      <IconLoader2 className="dark:text-zinc-400 size-3 animate-spin" />

      <Text>{message}</Text>
    </div>
  );
}
