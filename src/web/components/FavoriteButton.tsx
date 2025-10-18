import { IconHeart, IconHeartFilled } from "@tabler/icons-react";
import { Button } from "./catalyst-ui/Button";
import { cn } from "../utils/cn";

interface Props {
  className?: string;
  isFavorite: boolean;
  toggle: () => void;
}

export const FavoriteButton = ({ className, isFavorite, toggle }: Props) => {
  return (
    <Button
      className={cn("px-2 py-1 rounded bg-", className)}
      color="light"
      onClick={toggle}
      title={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      {isFavorite ? <IconHeartFilled className="text-red-500/90" /> : <IconHeart className="text-black" />}
    </Button>
  );
};
