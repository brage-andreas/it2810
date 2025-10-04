import { useState } from "react";
import { CreateReviewModal } from "../components/CreateReviewModal.tsx";
import { Heading } from "../components/catalyst-ui/Heading.tsx";
import { Button } from "../components/catalyst-ui/Button.tsx";
import { SongCard } from "../components/SongCard.tsx";

function Page() {
  // const [{ data, error, fetching }] = useQuery(queries.songs(10));
  const [isOpen, setIsOpen] = useState(false);

  // if (fetching || data === undefined) {
  //   return <Text>Loading...</Text>;
  // }

  // if (error) {
  //   return <Text>Error: {error.message}</Text>;
  // }

  // Mocking data until the backend is up
  const data = {
    songs: [
      {
        averageRating: 4,
        id: "1",
        reviews: [],
        title: "Song 1",
      },
    ],
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-row justify-between">
        <Heading>Songs</Heading>
        <Button
          color="blue"
          onClick={() => {
            return setIsOpen(true);
          }}
        >
          Create Review
        </Button>
      </div>

      <CreateReviewModal
        isOpen={isOpen}
        onClose={() => {
          return setIsOpen(false);
        }}
      />

      <div className="grid grid-cols-3 gap-6">
        {data.songs.map((song) => {
          return <SongCard fill key={song.id} song={song} />;
        })}
      </div>
    </div>
  );
}

export default Page;
