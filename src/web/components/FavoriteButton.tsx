import { IconHeart, IconHeartFilled } from "@tabler/icons-react";
import { Button } from "@headlessui/react";
import { cn } from "../utils/cn.ts";

interface Props {
  className?: string;
  isFavorite: boolean;
  toggle: () => void;
}

export const FavoriteButton = ({ className, isFavorite, toggle }: Props) => {
  return (
    <Button
      className={cn("p-1 text-amber-700 cursor-pointer", className)}
      onClick={toggle}
      title={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      {isFavorite ? (
        <IconHeartFilled className="text-red-500" size="1.2em" />
      ) : (
        <IconHeart className="text-gray-600/75" size="1.2em" stroke={2.25} />
      )}
    </Button>
  );
};
