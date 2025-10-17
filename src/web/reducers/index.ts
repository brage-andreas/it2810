import { combineReducers } from "@reduxjs/toolkit";
import favoriteSlice from "./favorites-slice";

const rootReducer = combineReducers({
  favorites: favoriteSlice,
});

export default rootReducer;
