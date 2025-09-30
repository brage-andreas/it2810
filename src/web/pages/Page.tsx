import { useQuery } from "urql";
import { Heading } from "../components/catalyst-ui/Heading.tsx";
import { Text } from "../components/catalyst-ui/Text.tsx";
import { type Song } from "../../types/graphql.ts";
import { queries } from "../client/queries.ts";

// TODO: Delete this
function MockSongDisplay({ song }: { song: Song }) {
  return (
    <div className="flex flex-col gap-1 p-2 border border-zinc-300 rounded-md">
      <div className="flex flex-row items-center gap-6">
        <Text>{song.title}</Text>
        <Text>Average rating: {song.averageRating ? `${song.averageRating.toFixed(2)}/5` : "No ratings yet"}</Text>
        <Text>Reviews: {song.reviews.length}</Text>
      </div>
      <pre className="text-xs">{JSON.stringify(song, null, 2)}</pre>
    </div>
  );
}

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
      <Heading>Hello, World!</Heading>

      {data.songs.map((song) => {
        return <MockSongDisplay key={song.id} song={song} />;
      })}
    </div>
  );
}

export default Page;
