import { createSelector } from "@reduxjs/toolkit";
import { selectFilters } from "../filters/filtersSlice";
import { selectArticles } from "./articlesSlice";

export const selectVisibleArticles = createSelector(
  [selectArticles, selectFilters],
  (articles, filters) => {
    const searchQuery = filters.query.trim().toLowerCase();

    const filteredArticles = articles.filter((article) => {
      //
      const matchesSearch =
        searchQuery === "" ||
        article.title.toLowerCase().includes(searchQuery) ||
        article.description.toLowerCase().includes(searchQuery) ||
        article.sourceName.toLowerCase().includes(searchQuery);

      const matchesCategory =
        filters.category === "all" ||
        article.categories.includes(filters.category);

      const matchesCountry =
        filters.country === "all" || article.country === filters.country;

      return matchesSearch && matchesCategory && matchesCountry;
    });

    // sort by date
    return [...filteredArticles].sort(
      (first, second) =>
        new Date(first.articleDate) - new Date(second.articleDate),
    );
  },
);

// Select the four newest stories for the slider.
export const selectLatestArticles = createSelector(
  [selectArticles],
  (articles) =>
    [...articles]
      .sort(
        (first, second) =>
          new Date(second.articleDate) - new Date(first.articleDate),
      )
      .slice(0, 4),
);

// Select trending stories from the currently visible feed.
export const selectTrendingArticles = createSelector(
  [selectVisibleArticles],
  (articles) => articles.filter((article) => article.trending),
);

// Count the articles that match the active filters.
export const selectVisibleArticleCount = createSelector(
  [selectVisibleArticles],
  (articles) => articles.length,
);
