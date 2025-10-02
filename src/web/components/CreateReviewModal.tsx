import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { CloseButton } from "@headlessui/react";
import { useDebounce } from "use-debounce";
import { z } from "zod";
import { Description, ErrorMessage, Field, Label } from "../components/catalyst-ui/Fieldset";
import { Dialog, DialogBody, DialogTitle } from "./catalyst-ui/Dialog";
import { Textarea } from "../components/catalyst-ui/Textarea";
import { Button } from "../components/catalyst-ui/Button";
import { Input } from "../components/catalyst-ui/Input";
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
  isOpen?: boolean;
  onClose: () => void;
}

export const CreateReviewModal = ({ isOpen, onClose }: Props) => {
  const form = useForm<FormResult>({
    defaultValues: {
      spotifyUrl: "",
    },
    resolver: zodResolver(FormSchema),
  });

  const spotifyUrl = useWatch({
    control: form.control,
    name: "spotifyUrl",
  });

  const [debouncedSpotifyUrl] = useDebounce(spotifyUrl, 300);
  const { spotifyTrack } = useGetSpotifyTrackQuery(debouncedSpotifyUrl);

  const onSubmit = (data: FormResult) => {
    // This should never happen
    if (!spotifyTrack) {
      form.setError("spotifyUrl", { message: "Invalid Spotify URL" });

      return;
    }

    const result = {
      rating: data.rating,
      review: data.review,
      spotifyTrack: {
        iframe_url: spotifyTrack.iframe_url,
        thumbnail_url: spotifyTrack.thumbnail_url,
        title: spotifyTrack.title,
      },
    };

    // Should be posted to the backend
    console.log({ result });
    form.reset();
    onClose();
  };

  return (
    <Dialog onClose={onClose} open={isOpen} size="4xl">
      <div className="flex flex-row !justify-between">
        <DialogTitle>Create a Review</DialogTitle>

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
        <form
          // eslint-disable-next-line @typescript-eslint/no-misused-promises
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <div className="flex flex-col gap-4">
            <Field>
              <Label>Spotify link</Label>
              <Description>Link to the Spotify track you want to review.</Description>
              <Input
                className="mt-3"
                placeholder="https://open.spotify.com/track/2GpBrAoCwt48fxjgjlzMd4"
                {...form.register("spotifyUrl")}
              />
              <ErrorMessage role="alert">{form.formState.errors.spotifyUrl?.message}</ErrorMessage>
            </Field>

            <Field>
              <Label>Review</Label>
              <Textarea placeholder="Write your review here..." {...form.register("review")} />
              <ErrorMessage role="alert">{form.formState.errors.review?.message}</ErrorMessage>
            </Field>

            <Field>
              <Label>Rating</Label>
              <Input
                placeholder="1-5"
                type="number"
                {...form.register("rating", { required: true, valueAsNumber: true })}
                max={5}
                min={1}
              />
              <ErrorMessage role="alert">{form.formState.errors.rating?.message}</ErrorMessage>
            </Field>
          </div>

          <Button className="mt-6" color="blue" type="submit">
            Submit Review
          </Button>
        </form>

        {spotifyTrack ? (
          <iframe
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="h-[152px] w-full min-w-[280px] rounded-lg"
            loading="lazy"
            src={spotifyTrack.iframe_url}
            title={`${spotifyTrack.title} preview`}
          />
        ) : (
          <Text>Input a Spotify link to preview the track.</Text>
        )}
      </DialogBody>
    </Dialog>
  );
};

const SpotifyOembedTrackSchema = z.object({
  iframe_url: z.url(),
  thumbnail_url: z.url(),
  title: z.string(),
});

const useGetSpotifyTrackQuery = (trackUrl?: string) => {
  // We can use the full trackUrl instead to allow reviewing albums too if we want that later
  const trackId = trackUrl?.split("/").pop();

  const { data: spotifyTrack, ...query } = useQuery({
    enabled: Boolean(trackId),
    queryFn: async () => {
      const res = await fetch(`https://open.spotify.com/oembed?url=https://open.spotify.com/track/${trackId}`);
      const json = await res.json();

      return SpotifyOembedTrackSchema.parse(json);
    },
    queryKey: ["spotifyTrack", trackId],
  });

  return { spotifyTrack, ...query };
};
