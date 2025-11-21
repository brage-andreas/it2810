import { IconMoodPuzzled } from "@tabler/icons-react";
import { Heading } from "../components/catalyst-ui/Heading.tsx";
import { Button } from "../components/catalyst-ui/Button.tsx";
import { Text } from "../components/catalyst-ui/Text.tsx";

export function NotFoundPage({ name = "Page" }: { name?: string }) {
  return (
    <article className="flex grow items-center justify-center">
      <section className="flex flex-col sm:flex-row gap-8">
        <IconMoodPuzzled className="dark:text-zinc-400 size-12" />

        <div className="flex flex-col gap-3">
          <Heading className="dark:text-zinc-400 text-2xl" level={1}>
            {name} not found
          </Heading>

          <Text>But... my page...</Text>

          <div className="flex flex-col gap-1 mt-5">
            <Button className="mt-5" to="/">
              Go back home
            </Button>
            <Text>It's warm and cozy there.</Text>
          </div>
        </div>
      </section>
    </article>
  );
}
