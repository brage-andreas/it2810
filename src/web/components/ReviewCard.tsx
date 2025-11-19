import { IconStarFilled } from "@tabler/icons-react";
import { format, isThisYear } from "date-fns";
import { Link } from "react-router-dom";
import { enGB } from "date-fns/locale";
import { type ReviewFragment } from "../types/client-graphql-types.ts";
import { getReviewColorScheme } from "../utils/review-colors.ts";
import { Text } from "./catalyst-ui/Text.tsx";
import { listify } from "../utils/listify.ts";
import { Glow } from "./Glow.tsx";

interface ReviewCardProps {
  displaySong?: boolean;
  displayUser?: boolean;
  review: ReviewFragment;
}

const ReviewCard = ({ displaySong = false, displayUser = false, review }: ReviewCardProps) => {
  const formatString = isThisYear(review.createdAt) ? "MMMM do, HH:mm" : "MMMM do yyyy";
  const reviewedAt = format(review.createdAt, formatString, { locale: enGB });

  const artistNames = review.song.artists.map((artist) => {
    return artist.name;
  });

  const songColors = getReviewColorScheme(review.song.averageRating ?? null, review.song.reviewCount);

  return (
    <div
      aria-label="Review card"
      className="flex flex-col gap-3 bg-white/5 border border-white/10 rounded-lg p-4 backdrop-blur-md"
      key={review.id}
    >
      <div className="flex flex-col-reverse sm:flex-row gap-3 justify-between">
        {displayUser && (
          <Link className="group flex flex-row gap-2 items-center" to={`/user/${review.user.username}`}>
            <img className="h-6 w-6 rounded-full bg-white" src={review.user.avatarUri} />
            <Text
              className="group-hover:text-white text-base font-lacquer truncate"
              data-testid="review-user-display-name"
            >
              {review.user.displayName}
            </Text>
          </Link>
        )}

        {displaySong && (
          <Glow backgroundClassName={songColors.bg} className="min-w-30 sm:min-w-96" innerClassName="backdrop-blur-3xl">
            <Link
              className="group flex flex-row gap-4 items-center p-2 pr-4 rounded-lg border border-transparent hover:border-white/10 transition-colors"
              to={`/song/${review.song.id}`}
            >
              <img
                alt={`Album cover for ${review.song.title}`}
                className="size-16 object-cover rounded-md"
                src={review.song.imageUrl}
              />
              <div className="flex flex-col flex-1 min-w-0">
                <Text className="group-hover:dark:text-white truncate text-lg">{review.song.title}</Text>
                <Text className="group-hover:dark:text-white truncate text-sm">{listify(artistNames)}</Text>
              </div>
            </Link>
          </Glow>
        )}

        <Text className="text-sm shrink-0">{reviewedAt}</Text>
      </div>

      <div className="flex flex-row w-fit items-center gap-2 px-2 rounded-md bg-white/5">
        <IconStarFilled className="text-amber-400" size={16} />
        <Text>{review.rating} stars</Text>
      </div>

      {review.text ? <Text>{review.text}</Text> : <Text className="italic">No review comment.</Text>}
    </div>
  );
};

export default ReviewCard;
