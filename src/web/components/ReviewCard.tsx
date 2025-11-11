import { IconStarFilled } from "@tabler/icons-react";
import { format, isThisYear } from "date-fns";
import { Link } from "react-router-dom";
import { enGB } from "date-fns/locale";
import { type ReviewFragment } from "../../types/client.ts";
import { Text } from "./catalyst-ui/Text.tsx";

interface ReviewCardProps {
  review: ReviewFragment;
}

const ReviewCard = ({ review }: ReviewCardProps) => {
  const placeholderReviewDate = new Date();
  const formatString = isThisYear(placeholderReviewDate) ? "MMMM do" : "MMMM do yyyy";
  const placeholderDate = format(placeholderReviewDate, formatString, { locale: enGB });

  return (
    <div className="flex flex-col gap-3 bg-white/5 border border-white/10 rounded-lg p-4" key={review.id}>
      <div className="flex flex-row justify-between">
        <Link className="group flex flex-row gap-2 items-center" to="#">
          <img className="h-6 w-6 rounded-full bg-white" src={review.user.avatarUri} />
          <Text className="group-hover:text-white text-base">{review.user.displayName}</Text>
        </Link>

        <Text className="text-sm">{placeholderDate}</Text>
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
