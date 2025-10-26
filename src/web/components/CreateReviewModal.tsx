import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { CloseButton } from "@headlessui/react";
import { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import { useQuery } from "urql";
import { z } from "zod";
import { type UseCreateReviewMutation, type UseCreateSongMutation } from "../client/mutations.ts";
import { Description, ErrorMessage, Field, Label } from "../components/catalyst-ui/Fieldset";
import { Dialog, DialogBody, DialogTitle } from "./catalyst-ui/Dialog";
import { Textarea } from "../components/catalyst-ui/Textarea";
import { Button } from "../components/catalyst-ui/Button";
import { Input } from "../components/catalyst-ui/Input";
import { queries } from "../client/queries.ts";
import { Text } from "./catalyst-ui/Text";

const FormSchema = z.object({
  rating: z
    .number("Rating is required")
    .min(1, "Rating must be between 1 and 5")
    .max(5, "Rating must be between 1 and 5"),
  review: z.string().max(1000).optional(),
  spotifyUrl: z.url("Must be a valid URL"),
});

type FormResult = z.infer<typeof FormSchema>;

interface Props {
  createReview: UseCreateReviewMutation;
  createSong: UseCreateSongMutation;
  isOpen?: boolean;
  onClose: () => void;
  onSuccess?: (songId: string) => void;
  spotifyUrlProp?: string;
}

export const CreateReviewModal = ({
  createReview,
  createSong,
  isOpen,
  onClose,
  onSuccess,
  spotifyUrlProp = "",
}: Props) => {
  const form = useForm<FormResult>({
    defaultValues: {
      spotifyUrl: spotifyUrlProp,
    },
    resolver: zodResolver(FormSchema),
  });

  const spotifyUrl = useWatch({
    control: form.control,
    name: "spotifyUrl",
  });

  const [debouncedSpotifyUrl] = useDebounce(spotifyUrl, 300);
  const [{ data, error, fetching }] = useQuery({
    ...queries.spotifyTrack(debouncedSpotifyUrl),
    pause: !debouncedSpotifyUrl || form.formState.errors.spotifyUrl != null,
  });

  useEffect(() => {
    if (!debouncedSpotifyUrl) {
      form.clearErrors("spotifyUrl");

      return;
    }

    // Check if there are any VALIDATION errors from the Spotify query
    if (error && !fetching) {
      form.setError("spotifyUrl", { message: "Could not fetch track from Spotify. Please check the URL." });
    } else {
      form.clearErrors("spotifyUrl");
      void form.trigger("spotifyUrl");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSpotifyUrl, error, fetching]);

  const [spotifyTrack, setSpotifyTrack] = useState(data?.spotifyTrack);

  useEffect(() => {
    setSpotifyTrack(data?.spotifyTrack ?? null);
  }, [data]);

  const onSubmit = async (result: FormResult) => {
    // This should never happen
    if (!spotifyTrack) {
      form.setError("spotifyUrl", { message: "Invalid Spotify URL" });

      return;
    }

    const { artists, id: spotifyId, ...data } = spotifyTrack;

    await createSong({
      input: {
        artists,
        data,
        id: spotifyId,
      },
    });

    await createReview({
      input: {
        data: {
          rating: result.rating,
          text: result.review ?? null,
        },
        songId: spotifyId,
      },
    });

    form.reset();

    if (!spotifyUrlProp) {
      setSpotifyTrack(null);
    }

    onSuccess?.(spotifyId);
    onClose();
  };

  return (
    <Dialog onClose={onClose} open={isOpen} size="4xl">
      <div className="flex flex-row justify-between">
        <DialogTitle>Create a review</DialogTitle>

        <CloseButton aria-label="Close" className="dark:text-white cursor-pointer" onClick={onClose} type="button">
          <svg
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M6 18 18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </CloseButton>
      </div>

      <DialogBody className="grid gap-6 md:grid-cols-2">
        {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4">
            <Field>
              <Label>Spotify link</Label>
              <Description>Link to the Spotify track you want to review.</Description>
              <Input
                data-testid="spotify-url-input"
                placeholder="https://open.spotify.com/track/abc12..."
                {...form.register("spotifyUrl")}
              />
              <ErrorMessage role="alert">{form.formState.errors.spotifyUrl?.message}</ErrorMessage>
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

            <Field>
              <Label>Rating</Label>
              <Input
                data-testid="rating-input"
                placeholder="1-5"
                type="number"
                {...form.register("rating", { required: true, valueAsNumber: true })}
                max={5}
                min={1}
              />
              <ErrorMessage role="alert">{form.formState.errors.rating?.message}</ErrorMessage>
            </Field>
          </div>

          <Button color="blue" type="submit">
            Submit Review
          </Button>
        </form>

        <div className="flex flex-col">
          {spotifyTrack ? (
            <iframe
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              className="h-[152px] w-full min-w-[280px] rounded-lg"
              loading="lazy"
              src={spotifyTrack.embedUrl}
              title={`${spotifyTrack.title} preview`}
            />
          ) : (
            <Text>Input a Spotify link to preview the track.</Text>
          )}
        </div>
      </DialogBody>
    </Dialog>
  );
};
