import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type Song } from "../types/client-graphql-types.ts";

export interface FavoriteSlice {
  songIds: ReadonlyArray<Song["id"]>;
}

const initialState: FavoriteSlice = { songIds: [] };

const favoriteSlice = createSlice({
  initialState,
  name: "favorite",
  reducers: {
    setFavorite(state, action: PayloadAction<{ id: Song["id"]; value: boolean }>) {
      const { id, value } = action.payload;

      if (value) {
        state.songIds.push(id);
      } else {
        state.songIds = state.songIds.filter((songId) => {
          return songId !== id;
        });
      }
    },
    setFavorites(state, action: PayloadAction<Array<Song["id"]>>) {
      state.songIds = [...action.payload];
    },
  },
});

export const { setFavorite, setFavorites } = favoriteSlice.actions;
export default favoriteSlice.reducer;
