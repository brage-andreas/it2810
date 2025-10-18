import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { useMutation, useQuery } from "urql";
import { format } from "date-fns";
import { useState } from "react";
import { Heading, Subheading } from "../components/catalyst-ui/Heading.tsx";
import { CreateReviewModal } from "../components/CreateReviewModal.tsx";
import { FavoriteButton } from "../components/FavoriteButton.tsx";
import { toggleFavorite } from "../reducers/favorites-slice.ts";
import { Button } from "../components/catalyst-ui/Button.tsx";
import { Text } from "../components/catalyst-ui/Text.tsx";
import ReviewCard from "../components/ReviewCard.tsx";
import { mutations } from "../client/mutations.ts";
import { queries } from "../client/queries.ts";
import { type RootState } from "../store.ts";
import { cn } from "../utils/cn.ts";

function SongPage() {
  const [isOpen, setIsOpen] = useState(false);
  const { id: songId } = useParams<{ id: string }>();

  const [{ data, error, fetching }] = useQuery(queries.song(songId ?? ""));
  const [, createSong] = useMutation(mutations.createSong);
  const [, createReview] = useMutation(mutations.createReview);

  const dispatch = useDispatch();
  const isFavorite = useSelector((s: RootState) => {
    return s.favorites.ids.includes(songId ?? "");
  });

  if (fetching || data === undefined) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return <Text>Error: {error.message}</Text>;
  }

  const song = data.song;

  if (!song) {
    return <Text>Song not found.</Text>;
  }

  return (
    <section>
      <Link className="underline mb-4 inline-block" to="/">
        Return to songs
      </Link>
      <div className="flex sm:flex-row flex-col row-1 gap-4 pb-10 bg-white rounded-md p-6 shadow-sm">
        <img
          alt={`Album cover for ${song.title}`}
          className={cn("aspect-square object-cover rounded-md size-32")}
          src={song.thumbnailUrl}
        />
        <div className="flex flex-2 flex-col justify-between">
          <div>
            <Heading>{song.title}</Heading>
            <span>
              {song.artists.map((artist) => {
                return <Subheading key={artist.id}>{artist.name} </Subheading>;
              })}
            </span>
            <Subheading level={4}>{format(song.date, "d. MMMM yyyy")}</Subheading>
          </div>
          {song.averageRating ? (
            <div className="justify-self-end">
              <Text>Average score {Math.round(song.averageRating * 100) / 100}/5 🔥</Text>
            </div>
          ) : (
            <Text>No reviews yet</Text>
          )}
          <FavoriteButton
            className="w-fit mt-2"
            isFavorite={isFavorite}
            toggle={() => {
              dispatch(toggleFavorite(song.id));
            }}
          />
        </div>
      </div>

      <CreateReviewModal
        createReview={createReview}
        createSong={createSong}
        isOpen={isOpen}
        onClose={() => {
          return setIsOpen(false);
        }}
        spotifyUrlProp={song.embedUrl}
      />
      <div className="flex flex-row justify-between items-center mt-10">
        <Heading>Reviews</Heading>
        <Button
          className="h-9"
          color="blue"
          onClick={() => {
            return setIsOpen(true);
          }}
        >
          Write a review
        </Button>
      </div>
      <div className="mt-4 flex flex-col gap-4">
        {song.reviews.map((review) => {
          return <ReviewCard key={review.id} review={review} />;
        })}
      </div>
    </section>
  );
}

export default SongPage;
