import { combineReducers, configureStore } from "@reduxjs/toolkit";

import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";

//
import storage from "redux-persist/es/storage/index.js";

import savedReducer from "../features/savedArticles/savedSlice";
import articlesReducer from "../features/articles/articlesSlice";
import filtersReducer from "../features/filters/filtersSlice";

const rootReducer = combineReducers({
  saved: savedReducer,
  articles: articlesReducer,
  filters: filtersReducer,
});

// persist for history when closing the app
const persistConfig = {
  key: "pressa",
  version: 1,
  storage,
  whitelist: ["saved"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,

  // Ignore Redux Persist's internal non-serializable actions.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
