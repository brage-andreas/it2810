import { IconHeart, IconHeartFilled } from "@tabler/icons-react";
import { Button } from "@headlessui/react";
import { cn } from "../utils/cn";

interface Props {
  className?: string;
  isFavorite: boolean;
  toggle: () => void;
}

export const FavoriteButton = ({ className, isFavorite, toggle }: Props) => {
  return (
    <Button
      className={cn("px-2 py-1 rounded bg-zinc-50", className)}
      onClick={(e) => {
        e.preventDefault();

        toggle();
      }}
      title={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      {isFavorite ? <IconHeartFilled className="text-red-500/90" /> : <IconHeart className="text-black" />}
    </Button>
  );
};
