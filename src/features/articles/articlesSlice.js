import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { createArticleObject } from "../../util/createArticleObject";
import { createNewsParameters } from "./createNewsParameters";

const initialState = {
  items: [],
  status: "idle",
  error: null,
};

export const fetchArticles = createAsyncThunk(
  "articles/fetchArticles",
  async (_, { getState, rejectWithValue, signal }) => {
    const filters = getState().filters;
    const parameters = createNewsParameters(filters);

    parameters.set("apikey", import.meta.env.VITE_API_KEY);

    const response = await fetch(
      `https://newsdata.io/api/1/latest?${parameters}`,
      { signal },
    );

    if (!response.ok) {
      return rejectWithValue("Unable to load the latest stories.");
    }

    const data = await response.json();

    return data.results
      .filter((article) => !article.duplicate)
      .map(createArticleObject);
  }, // Allow refetching, but prevent simultaneous requests.
  {
    condition: (_, { getState }) => {
      return getState().articles.status !== "loading";
    },
  },
);

const articlesSlice = createSlice({
  name: "articles",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchArticles.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchArticles.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchArticles.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const selectArticles = (state) => state.articles.items;
export const selectArticlesStatus = (state) => state.articles.status;
export const selectArticlesError = (state) => state.articles.error;

export default articlesSlice.reducer;
