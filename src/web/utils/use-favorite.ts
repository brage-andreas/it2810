import { useMutation } from "urql";
import { useAppDispatch, useAppSelector } from "../store.ts";
import { setFavorite } from "../reducers/favorites-slice.ts";
import { mutations } from "../client/mutations.ts";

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
