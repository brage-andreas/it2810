import { Subheading } from "./catalyst-ui/Heading.tsx";
import { type Review } from "../../types/client.ts";
import { Text } from "./catalyst-ui/Text.tsx";

interface ReviewCardProps {
  review: Review;
}

const ReviewCard = ({ review }: ReviewCardProps) => {
  return (
    <div className="bg-white rounded-md p-6 shadow-sm" key={review.id}>
      <div className="flex flex-row justify-between">
        <Subheading level={4}>Rating: {review.rating}/5</Subheading>
      </div>
      <Text>{review.text}</Text>
    </div>
  );
};

export default ReviewCard;
