import { type TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { useMutation } from "urql";
import { type RootState } from "./root-reducer.ts";
import { setFavorite } from "./favorites-slice.ts";
import { mutations } from "../client/mutations.ts";
import { type AppDispatch } from "./store.ts";

export const useAppDispatch = () => {
  return useDispatch<AppDispatch>();
};

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export type Favorite = ReturnType<typeof useFavorite>;

export function useFavorite(songId: null | string) {
  const dispatch = useAppDispatch();

  const songIds = useAppSelector((selector) => {
    return selector.favorite.songIds;
  });

  const isFavorite = songId ? songIds.includes(songId) : false;

  const [result, executeMutation] = useMutation(mutations.setSongFavorite);

  const toggle = async () => {
    if (!songId) {
      return;
    }

    const next = !isFavorite;

    // optimistic update
    dispatch(setFavorite({ id: songId, value: next }));

    const { error } = await executeMutation({ input: { favorite: next, songId } });

    if (error) {
      // rollback on failure
      dispatch(setFavorite({ id: songId, value: !next }));
    }
  };

  return {
    isFavorite,
    loading: result.fetching,
    songIds,
    toggle,
  };
}
