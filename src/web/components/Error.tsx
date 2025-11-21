import { IconBarrierBlock, IconWorldOff } from "@tabler/icons-react";
import { type CombinedError } from "urql";
import { Subheading } from "./catalyst-ui/Heading.tsx";
import { Text } from "./catalyst-ui/Text.tsx";

export function ErrorCard({ error }: { error: CombinedError }) {
  const networkError = error.networkError != null;

  const Icon = networkError ? IconWorldOff : IconBarrierBlock;

  const heading = networkError //
    ? "Failed to connect to our outstandingly awesome server."
    : "Something went wrong...";

  const description = networkError //
    ? "Check your internet connection and try again."
    : "Oopsie. Try again later.";

  return (
    <section className="flex flex-row gap-4 items-center">
      <Icon className="dark:text-zinc-400 size-6" />

      <div className="flex flex-col gap-1">
        <Subheading className="dark:text-zinc-400" level={1}>
          {heading}
        </Subheading>
        <Text className="text-xs">{description}</Text>
      </div>
    </section>
  );
}
