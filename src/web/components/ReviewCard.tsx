import { IconPencil, IconStar, IconStarFilled } from "@tabler/icons-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { format, isThisYear } from "date-fns";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { enGB } from "date-fns/locale";
import { useMutation } from "urql";
import { useState } from "react";
import z from "zod";
import { ErrorMessage, Field, FieldGroup, Fieldset, Label } from "./catalyst-ui/Fieldset.tsx";
import { type ReviewFragment, type SongFragment } from "../types/client-graphql-types.ts";
import { type SessionUser } from "../session/SessionContext.tsx";
import { getReviewColorScheme } from "../utils/review-colors.ts";
import { Textarea } from "./catalyst-ui/Textarea.tsx";
import { mutations } from "../client/mutations.ts";
import { Button } from "./catalyst-ui/Button.tsx";
import { listify } from "../utils/listify.ts";
import { Text } from "./catalyst-ui/Text.tsx";
import { cn } from "../utils/cn.ts";
import { Glow } from "./Glow.tsx";

interface ReviewCardBaseProps {
  displaySong?: boolean;
  displayUser?: boolean;
  editable?: boolean;
  highlight?: boolean;
}

interface ReviewCardCreateProps extends ReviewCardBaseProps {
  isCreate: true;
  onClose?: () => void;
  review?: undefined;
  song: SongFragment;
  user: SessionUser;
}

interface ReviewCardDisplayProps extends ReviewCardBaseProps {
  isCreate?: false;
  review: ReviewFragment;
}

type ReviewCardProps = ReviewCardCreateProps | ReviewCardDisplayProps;

const ReviewCard = (props: ReviewCardProps) => {
  const [isEditing, setIsEditing] = useState(false);

  const user = props.isCreate ? props.user : props.review.user;
  const song = props.isCreate ? props.song : props.review.song;

  const formatString = props.review && isThisYear(props.review.createdAt) ? "MMMM do, HH:mm" : "MMMM do yyyy";
  const reviewedAt = props.review && format(props.review.createdAt, formatString, { locale: enGB });

  const songColors = getReviewColorScheme(song.averageRating ?? null, song.reviewCount);

  const artistNames = song.artists.map((artist) => {
    return artist.name;
  });

  const [, updateReview] = useMutation(mutations.updateReview);
  const [, createReview] = useMutation(mutations.createReview);

  const handleSubmit = async (result: ReviewFormResult) => {
    if (props.isCreate) {
      await createReview({
        input: {
          data: {
            rating: result.rating,
            text: result.review ?? null,
          },
          songId: props.song.id,
        },
      });

      props.onClose?.();
    } else {
      await updateReview({
        input: {
          data: {
            rating: result.rating,
            text: result.review ?? null,
          },
          reviewId: props.review.id,
        },
      });

      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    if (props.isCreate) {
      props.onClose?.();
    } else {
      setIsEditing(false);
    }
  };

  return (
    <article
      aria-label="Review card"
      className={cn(
        "flex flex-col gap-3 bg-white/5 border border-white/10 rounded-lg p-4 backdrop-blur-md",
        props.highlight && "bg-zinc-400/20"
      )}
      key={props.review?.id}
    >
      <div className="flex flex-col-reverse sm:flex-row gap-3 justify-between">
        {props.displayUser && (
          <Link className="group flex flex-row gap-2 items-center mb-auto" to={`/user/${user.username}`}>
            <img className="h-6 w-6 rounded-full bg-white" src={user.avatarUri} />
            <Text
              className="group-hover:text-white text-base font-lacquer truncate"
              data-testid="review-user-display-name"
            >
              {user.displayName}
            </Text>
          </Link>
        )}

        {props.displaySong && (
          <Glow backgroundClassName={songColors.bg} className="min-w-30 sm:min-w-96" innerClassName="backdrop-blur-3xl">
            <Link
              className="group flex flex-row gap-4 items-center p-2 pr-4 rounded-lg border border-transparent hover:border-white/10 transition-colors"
              to={`/song/${song.id}`}
            >
              <img
                alt={`Album cover for ${song.title}`}
                className="size-16 object-cover rounded-md"
                src={song.imageUrl}
              />
              <div className="flex flex-col flex-1 min-w-0">
                <Text className="group-hover:dark:text-white truncate text-lg">{song.title}</Text>
                <Text className="group-hover:dark:text-white truncate text-sm">{listify(artistNames)}</Text>
              </div>
            </Link>
          </Glow>
        )}

        <Text className="text-sm shrink-0">{reviewedAt}</Text>
      </div>

      {isEditing || props.isCreate ? (
        <ReviewForm onCancel={handleCancel} onSubmit={handleSubmit} review={props.review} />
      ) : (
        <>
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row w-fit items-center gap-2 px-2 rounded-md bg-white/5">
              <IconStarFilled className="text-amber-400" size={16} />
              <Text>{props.review.rating} stars</Text>
            </div>
            {props.editable && <UpdateButton className="max-sm:hidden" setIsUpdate={setIsEditing} />}
          </div>

          <div className="flex flex-row items-center justify-between grow min-w-0">
            {props.review.text ? (
              <Text className="truncate" title={props.review.text}>
                {props.review.text}
              </Text>
            ) : (
              <Text className="italic">No review comment.</Text>
            )}
            {props.editable && <UpdateButton className="sm:hidden" setIsUpdate={setIsEditing} />}
          </div>
        </>
      )}
    </article>
  );
};

interface UpdateButtonProps {
  className?: string;
  setIsUpdate: (value: boolean) => void;
}

const UpdateButton = (props: UpdateButtonProps) => {
  return (
    <Button
      className={cn("flex flex-row items-center gap-2", props.className)}
      onClick={() => {
        return props.setIsUpdate(true);
      }}
      outline
    >
      <IconPencil size="1.33em" />
      Update
    </Button>
  );
};

const ReviewFormSchema = z.object({
  rating: z
    .number("Rating is required")
    .min(1, "Rating must be between 1 and 5")
    .max(5, "Rating must be between 1 and 5"),
  review: z.string().max(1000).optional(),
});

interface ReviewFormProps {
  onCancel?: () => void;
  onSubmit: (data: ReviewFormResult) => Promise<void>;
  review?: ReviewFragment;
}

type ReviewFormResult = z.infer<typeof ReviewFormSchema>;

const ReviewForm = (props: ReviewFormProps) => {
  const form = useForm<ReviewFormResult>({
    defaultValues: {
      rating: props.review?.rating ?? 1,
      review: props.review?.text ?? "",
    },
    resolver: zodResolver(ReviewFormSchema),
  });

  const rating = form.watch("rating");

  return (
    <>
      <Fieldset>
        <FieldGroup className="space-y-4">
          <Field className="flex flex-col gap-2">
            <Label>Rating</Label>

            <div className="flex flex-row items-center gap-2">
              {Array.from({ length: 5 }).map((_, index) => {
                const isFilled = index < rating;

                return (
                  <Button
                    className="p-1!"
                    data-testid="rating-start-input-button"
                    key={`star-button-${index}`}
                    onClick={() => {
                      return form.setValue("rating", index + 1);
                    }}
                    plain
                  >
                    {isFilled ? (
                      <IconStarFilled className="text-amber-400" key={index} size={16} />
                    ) : (
                      <IconStar className="text-amber-400/30" key={index} size={16} />
                    )}
                  </Button>
                );
              })}
              <Text>{rating} stars</Text>
            </div>
          </Field>

          <Field>
            <Label>Review</Label>
            <Textarea
              data-testid="review-textarea"
              placeholder="Write your review here..."
              {...form.register("review")}
            />
            <ErrorMessage role="alert">{form.formState.errors.review?.message}</ErrorMessage>
          </Field>
        </FieldGroup>
      </Fieldset>

      <div className="flex flex-row gap-4">
        <Button
          className="w-fit"
          color="blue"
          data-testid="submit-review-button"
          // eslint-disable-next-line @typescript-eslint/no-misused-promises
          onClick={form.handleSubmit(props.onSubmit)}
        >
          Save
        </Button>

        <Button className="w-fit" onClick={props.onCancel}>
          Cancel
        </Button>
      </div>
    </>
  );
};

interface ReviewCardSkeletonProps {
  displaySong?: boolean;
  displayUser?: boolean;
  isEditable?: boolean;
}

export const ReviewCardSkeleton = ({ displaySong, displayUser }: ReviewCardSkeletonProps) => {
  return (
    <div
      aria-label="Review card skeleton"
      className="flex flex-col gap-3 bg-white/5 border border-white/10 rounded-lg p-4 backdrop-blur-md"
    >
      <div className="flex flex-col-reverse sm:flex-row gap-3 justify-between">
        {displayUser && (
          <div className="flex flex-row gap-2 items-center mb-auto">
            <div className="h-6 w-6 rounded-full bg-gray-500 animate-pulse" />
            <div className="h-4 w-32 bg-gray-500 rounded animate-pulse" />
          </div>
        )}

        {displaySong && (
          <div className="min-w-30 sm:min-w-96 border border-white/10 rounded-lg bg-white/5">
            <div className="flex flex-row gap-4 items-center p-2 pr-4 rounded-lg">
              <div className="size-16 bg-gray-500 rounded-md animate-pulse" />
              <div className="flex flex-col gap-2 flex-1 min-w-0">
                <div className="h-5 w-40 bg-gray-500 rounded animate-pulse" />
                <div className="h-4 w-28 bg-gray-500 rounded animate-pulse" />
              </div>
            </div>
          </div>
        )}

        <div className="h-4 w-24 bg-gray-500 rounded animate-pulse shrink-0" />
      </div>

      <div className={cn("flex flex-row items-center justify-between", displayUser && "py-1.5")}>
        <div className="flex flex-row w-fit items-center gap-2 px-2 py-1 rounded-md bg-white/5">
          <div className="w-4 h-4 bg-gray-500 rounded animate-pulse" />
          <div className="h-4 w-16 bg-gray-500 rounded animate-pulse" />
        </div>
      </div>

      <div className="h-4 w-3/4 bg-gray-500 rounded animate-pulse" />
    </div>
  );
};

export const ReviewListSkeleton = ({ displaySong, displayUser }: ReviewCardSkeletonProps) => {
  return Array.from({ length: 10 }).map((_, index) => {
    return <ReviewCardSkeleton displaySong={displaySong} displayUser={displayUser} key={index} />;
  });
};

export default ReviewCard;
