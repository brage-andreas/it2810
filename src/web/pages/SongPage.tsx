import { useParams } from "react-router-dom";
import { useQuery } from "urql";
import { Heading, Subheading } from "../components/catalyst-ui/Heading.tsx";
import { Button } from "../components/catalyst-ui/Button.tsx";
import { Text } from "../components/catalyst-ui/Text.tsx";
import ReviewCard from "../components/ReviewCard.tsx";
import { queries } from "../client/queries.ts";
import { cn } from "../utils/cn.ts";

function SongPage() {
  const { id: songId } = useParams<{ id: string }>();
  const [{ data, error, fetching }] = useQuery(queries.song(songId ?? ""));

  if (fetching || data === undefined) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return <Text>Error: {error.message}</Text>;
  }

  const song = data.song;
  const placeholderImage =
    "https://www.rollingstone.com/wp-content/uploads/2020/09/R1344-460-Lorde-Melodrama.jpg?w=1000";

  const placeholderArtist = "Unknown artist";

  if (!song) {
    return <Text>Song not found.</Text>;
  }

  return (
    <section>
      <div className="flex row-1 gap-4 pb-10">
        <img
          alt={`Album cover for ${song.title}`}
          className={cn("aspect-square object-cover rounded-md", "h-48", "w-48")}
          src={placeholderImage}
        />
        <div className="flex flex-2 flex-col justify-center">
          <Heading>{song.title}</Heading>
          <Subheading>{placeholderArtist}</Subheading>
          {song.averageRating ? (
            <Text>Average score {Math.round(song.averageRating * 100) / 100}/5 🔥</Text>
          ) : (
            <Text>No reviews yet</Text>
          )}
        </div>
        <Button className="h-9" color="blue">
          Review this song
        </Button>
      </div>

      <Subheading>Reviews</Subheading>
      {song.reviews.map((review) => {
        return <ReviewCard key={review.id} review={review} />;
      })}
    </section>
  );
}

export default SongPage;
