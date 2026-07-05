import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  query: "",
  category: "all",
  country: "all",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.query = action.payload;
    },

    setCategoryFilter(state, action) {
      state.category = action.payload;
    },
    setCountryFilter(state, action) {
      state.country = action.payload;
    },

    resetFilter() {
      return initialState;
    },
  },
});

export const {
  setSearchQuery,
  setCategoryFilter,
  setCountryFilter,
  resetFilter,
} = filtersSlice.actions;

// selectors

export const selectFilters = (state) => state.filters;
export const selectSearchQuery = (state) => state.filters.query;
export const selectCategoryFilter = (state) => state.filters.category;
export const selectCountryFilter = (state) => state.filters.country;

export default filtersSlice.reducer;
