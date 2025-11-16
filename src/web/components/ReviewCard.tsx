import { IconStarFilled } from "@tabler/icons-react";
import { format, isThisYear } from "date-fns";
import { Link } from "react-router-dom";
import { enGB } from "date-fns/locale";
import { type ReviewFragment } from "../types/client-graphql-types.ts";
import { Text } from "./catalyst-ui/Text.tsx";

interface ReviewCardProps {
  displaySong?: boolean;
  displayUser?: boolean;
  review: ReviewFragment;
}

const ReviewCard = ({ displaySong = false, displayUser = false, review }: ReviewCardProps) => {
  const formatString = isThisYear(review.createdAt) ? "MMMM do, HH:mm" : "MMMM do yyyy";
  const reviewedAt = format(review.createdAt, formatString, { locale: enGB });

  return (
    <div className="flex flex-col gap-3 bg-white/5 border border-white/10 rounded-lg p-4" key={review.id}>
      <div className="flex flex-row justify-between">
        {displayUser && (
          <Link className="group flex flex-row gap-2 items-center" to={`/user/${review.user.username}`}>
            <img className="h-6 w-6 rounded-full bg-white" src={review.user.avatarUri} />
            <Text className="group-hover:text-white text-base" data-testid="review-user-display-name">
              {review.user.displayName}
            </Text>
          </Link>
        )}

        {displaySong && (
          <Link className="group flex flex-row gap-2 items-center" to={`/song/${review.song.id}`}>
            <img
              alt={`Album cover for ${review.song.title}`}
              className="size-16 object-cover rounded-lg bg-white/5 border border-white/10 group-hover:scale-105 transition-transform"
              src={review.song.imageUrl}
            />
            <div className="flex flex-col flex-1 min-w-0">
              <Text className="group-hover:text-white text-lg">{review.song.title}</Text>
              <Text className="group-hover:text-white text-sm">
                {review.song.artists
                  .map((artist) => {
                    return artist.name;
                  })
                  .join(", ")}
              </Text>
            </div>
          </Link>
        )}
        <Text className="text-sm">{reviewedAt}</Text>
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
