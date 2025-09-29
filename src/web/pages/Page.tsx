import { useQuery } from "urql";
import { type Song } from "../../types/gql/graphql.ts";
import { queries } from "../client/queries.ts";

// TODO: Delete this
function MockSongDisplay({ song }: { song: Song }) {
  return (
    <div
      style={{
        border: "1px solid black",
        borderRadius: "0.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.125rem",
        padding: "0.5rem",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "2rem",
        }}
      >
        <p style={{ margin: 0 }}>{song.title}</p>
        <p style={{ margin: 0 }}>
          Average rating: {song.averageRating ? `${song.averageRating.toFixed(2)}/5` : "No ratings yet"}
        </p>
        <p style={{ margin: 0 }}>Reviews: {song.reviews.length}</p>
      </div>
      <pre style={{ fontSize: "0.6rem" }}>{JSON.stringify(song, null, 2)}</pre>
    </div>
  );
}

function Page() {
  const [{ data, error, fetching }] = useQuery(queries.songs(10));

  if (fetching || data === undefined) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
    >
      <h2>Hello, World!</h2>

      {data.songs.map((song) => {
        return <MockSongDisplay key={song.id} song={song} />;
      })}
    </div>
  );
}

export default Page;
