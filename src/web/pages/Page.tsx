import { useQuery } from "urql";
import { Heading } from "../components/catalyst-ui/Heading.tsx";
import { SongCard } from "../components/SongCard.tsx";
import { Text } from "../components/catalyst-ui/Text.tsx";
import { queries } from "../client/queries.ts";

function Page() {
  const [{ data, error, fetching }] = useQuery(queries.songs(10));

  if (fetching || data === undefined) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return <Text>Error: {error.message}</Text>;
  }

  return (
    <div className="flex flex-col gap-4">
      <Heading>Songs</Heading>

      <div className="grid grid-cols-3 gap-6">
        {data.songs.map((song) => {
          return <SongCard fill key={song.id} song={song} />;
        })}
      </div>
    </div>
  );
}

export default Page;
