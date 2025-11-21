import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import { useQuery } from "urql";
import { z } from "zod";
import { Dialog, DialogBody, DialogCloseButton, DialogTitle } from "../../components/catalyst-ui/Dialog.tsx";
import { Description, ErrorMessage, Field, Label } from "../../components/catalyst-ui/Fieldset.tsx";
import { type UseCreateSongMutation } from "../../client/mutations.ts";
import { Button } from "../../components/catalyst-ui/Button.tsx";
import { Input } from "../../components/catalyst-ui/Input.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { queries } from "../../client/queries.ts";

const FormSchema = z.object({
  spotifyUrl: z.url("Must be a valid URL"),
});

type FormResult = z.infer<typeof FormSchema>;

interface Props {
  createSong: UseCreateSongMutation;
  isOpen?: boolean;
  onClose: () => void;
  onSuccess?: (songId: string) => void;
}

export const CreateSongModal = ({ createSong, isOpen, onClose, onSuccess }: Props) => {
  const form = useForm<FormResult>({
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

  const onSubmit = async () => {
    // This should never happen
    if (!spotifyTrack) {
      form.setError("spotifyUrl", { message: "Invalid Spotify URL" });

      return;
    }

    const artists = spotifyTrack.artists.map((artist) => {
      return {
        genres: artist.genres,
        id: artist.id,
        imageUrl: artist.imageUrl,
        name: artist.name,
        popularity: artist.popularity,
      };
    });

    await createSong({
      input: {
        artists,
        data: {
          imageUrl: spotifyTrack.imageUrl,
          popularity: spotifyTrack.popularity,
          previewUrl: spotifyTrack.previewUrl,
          releasedAt: spotifyTrack.releasedAt,
          title: spotifyTrack.title,
        },
        id: spotifyTrack.id,
      },
    });

    onSuccess?.(spotifyTrack.id);

    close();
  };

  const close = () => {
    form.reset();
    setSpotifyTrack(null);
    onClose();
  };

  const embedUrl = spotifyTrack ? `https://open.spotify.com/embed/track/${spotifyTrack.id}` : null;

  return (
    <Dialog onClose={close} open={isOpen} size="4xl">
      <header className="flex flex-row justify-between">
        <DialogTitle>Add a song</DialogTitle>
        <DialogCloseButton onClick={close} />
      </header>

      <DialogBody className="grid gap-6 md:grid-cols-2">
        {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4">
            <Field>
              <Label>Spotify link</Label>
              <Description>Link to the Spotify song you want to add.</Description>
              <Input
                data-testid="spotify-url-input"
                placeholder="https://open.spotify.com/track/abc12..."
                {...form.register("spotifyUrl")}
              />
              <ErrorMessage role="alert">{form.formState.errors.spotifyUrl?.message}</ErrorMessage>
            </Field>
          </div>

          <Button color="blue" type="submit">
            Add song
          </Button>
        </form>

        <div className="flex flex-col">
          {spotifyTrack && embedUrl ? (
            <iframe
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              className="h-[152px] w-full min-w-[280px] rounded-lg"
              data-testid="spotify-track-embed"
              loading="lazy"
              src={embedUrl}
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
