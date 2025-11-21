import { IconHeart, IconHeartFilled } from "@tabler/icons-react";
import { Button } from "@headlessui/react";
import { cn } from "../utils/cn.ts";

interface Props {
  className?: string;
  isFavorite: boolean;
  onClick?: () => void;
  size?: number | string;
  span?: boolean;
}

export const FavoriteButton = ({ className, isFavorite, onClick, size = "1.2em", span }: Props) => {
  const Element = span ? "span" : Button;

  return (
    <Element
      className={cn("p-1 text-amber-700 cursor-pointer", className)}
      data-testid="toggle-favorite-button"
      onClick={onClick}
      title={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      {isFavorite ? (
        <IconHeartFilled className="text-red-500" data-testid="icon-heart-filled" size={size} />
      ) : (
        <IconHeart className="text-zinc-500" data-testid="icon-heart" size={size} stroke={2.25} />
      )}
    </Element>
  );
};
