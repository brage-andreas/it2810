import { combineReducers } from "@reduxjs/toolkit";
import favoriteSlice from "./favorites-slice";

const rootReducer = combineReducers({
  favorite: favoriteSlice,
});

export default rootReducer;
