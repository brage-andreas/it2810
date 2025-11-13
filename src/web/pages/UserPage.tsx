import { useParams } from "react-router-dom";
import { useQuery } from "urql";
import { Heading } from "../components/catalyst-ui/Heading.tsx";
import { Text } from "../components/catalyst-ui/Text.tsx";
import ReviewCard from "../components/ReviewCard.tsx";
import { queries } from "../client/queries";

function UserPage() {
  const { username } = useParams<{ username: string }>();

  const [{ data, error, fetching }] = useQuery(queries.user(username ?? ""));

  if (fetching) {
    return <Text>Loading user...</Text>;
  }

  if (error) {
    return <Text>Error loading artist: {error.message}</Text>;
  }

  const user = data?.user;

  if (user != null) {
    return (
      <section className="flex flex-col gap-8">
        <div className="flex flex-row gap-4 items-center">
          <img
            alt={`User avatar for ${user.username}`}
            className="size-16 rounded-full bg-zinc-500"
            src={user.avatarUri}
          />
          <Heading className="text-4xl">{user.displayName}</Heading>
        </div>

        <Heading className=" dark:text-zinc-400">Reviews</Heading>
        <div className="flex flex-col gap-10">
          {user.reviews.map((review) => {
            return <ReviewCard displaySong={true} key={review.id} review={review} />;
          })}
        </div>
      </section>
    );
  }
}

export default UserPage;
