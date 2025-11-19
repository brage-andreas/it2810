import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Dialog, DialogBody, DialogCloseButton, DialogTitle } from "../../components/catalyst-ui/Dialog.tsx";
import { ErrorMessage, Field, Label } from "../../components/catalyst-ui/Fieldset.tsx";
import { type UseCreateReviewMutation } from "../../client/mutations.ts";
import { Textarea } from "../../components/catalyst-ui/Textarea.tsx";
import { type SongQuery } from "../../types/client-graphql-types.ts";
import { Button } from "../../components/catalyst-ui/Button.tsx";
import { Input } from "../../components/catalyst-ui/Input.tsx";

const FormSchema = z.object({
  rating: z
    .number("Rating is required")
    .min(1, "Rating must be between 1 and 5")
    .max(5, "Rating must be between 1 and 5"),
  review: z.string().max(1000).optional(),
});

type FormResult = z.infer<typeof FormSchema>;

interface Props {
  createReview: UseCreateReviewMutation;
  isOpen?: boolean;
  onClose: () => void;
  song: NonNullable<SongQuery["song"]>;
}

export const CreateReviewModal = ({ createReview, isOpen, onClose, song }: Props) => {
  const form = useForm<FormResult>({
    resolver: zodResolver(FormSchema),
  });

  const onSubmit = async (result: FormResult) => {
    await createReview({
      input: {
        data: {
          rating: result.rating,
          text: result.review ?? null,
        },
        songId: song.id,
      },
    });

    close();
  };

  const close = () => {
    form.reset();
    onClose();
  };

  return (
    <Dialog onClose={close} open={isOpen} size="xl">
      <div className="flex flex-row justify-between">
        <DialogTitle>Review {song.title}</DialogTitle>
        <DialogCloseButton onClick={close} />
      </div>

      <DialogBody>
        {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4">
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
                max={5}
                min={1}
                placeholder="1-5"
                type="number"
                {...form.register("rating", { required: true, valueAsNumber: true })}
              />
              <ErrorMessage role="alert">{form.formState.errors.rating?.message}</ErrorMessage>
            </Field>
          </div>

          <Button color="blue" type="submit">
            Submit Review
          </Button>
        </form>
      </DialogBody>
    </Dialog>
  );
};
