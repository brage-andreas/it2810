import { Subheading } from "./catalyst-ui/Heading.tsx";
import { type Review } from "../../types/graphql.ts";
import { Text } from "./catalyst-ui/Text.tsx";

interface ReviewCardProps {
  review: Review;
}

const ReviewCard = ({ review }: ReviewCardProps) => {
  return (
    <div className="border border-zinc-200 rounded-md p-4" key={review.id}>
      <div className="flex flex-row justify-between">
        <Subheading level={4}>Rating: {review.rating}/5</Subheading>
      </div>
      <Text>{review.text}</Text>
    </div>
  );
};

export default ReviewCard;
