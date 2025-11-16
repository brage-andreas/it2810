import { combineReducers } from "@reduxjs/toolkit";
import favoriteSlice from "./favorites-slice.ts";

export const rootReducer = combineReducers({
  favorite: favoriteSlice,
});

export type RootState = ReturnType<typeof rootReducer>;
