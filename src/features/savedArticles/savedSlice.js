import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  articles: [],
};

const savedSlice = createSlice({
  name: "saved",
  initialState,
  reducers: {
    toggleSavedArticle(state, action) {
      const selectedArticle = action.payload;
      const savedIndex = state.articles.findIndex(
        (article) => article.id === selectedArticle.id,
      );

      if (savedIndex >= 0) {
        state.articles.splice(savedIndex, 1);
        return;
      }

      state.articles.push(selectedArticle);
    },

    // clear all
    clearSavedArticles(state) {
      state.articles = [];
    },
  },
});

export const { toggleSavedArticle, clearSavedArticles } = savedSlice.actions;

export const selectedSavedArticles = (state) => state.saved.articles;
export const selectIsArticleSaved = (state, articleId) =>
  state.saved.articles.some((article) => article.id === articleId);
export default savedSlice.reducer;
