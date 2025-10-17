import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type SongId } from "../../api/modules/song/song-types";

export interface FavoriteSlice {
  ids: Array<SongId>;
}

const initialState: FavoriteSlice = { ids: [] };

const favoriteSlice = createSlice({
  initialState,
  name: "favorite",
  reducers: {
    toggleFavorite(state, action: PayloadAction<SongId>) {
      if (state.ids.includes(action.payload)) {
        state.ids = state.ids.filter((id) => {
          return id !== action.payload;
        });
      } else {
        state.ids.push(action.payload);
      }
    },
  },
});

export const { toggleFavorite } = favoriteSlice.actions;
export default favoriteSlice.reducer;
