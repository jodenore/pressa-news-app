import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import { Search, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import { fetchArticles, selectArticlesStatus } from "../articles/articlesSlice";
import {
  selectSearchQuery,
  setCategoryFilter,
  setSearchQuery,
} from "./filtersSlice";
import "./SearchForm.css";

const SearchForm = () => {
  const dispatch = useDispatch();
  const query = useSelector(selectSearchQuery);
  const status = useSelector(selectArticlesStatus);
  const isLoading = status === "loading";

  function handleSubmit(event) {
    event.preventDefault();

    dispatch(setCategoryFilter("all"));
    dispatch(fetchArticles());
  }

  function handleClear() {
    dispatch(setSearchQuery(""));
    dispatch(setCategoryFilter("all"));
    dispatch(fetchArticles());
  }

  return (
    <Form className="pressa-search" role="search" onSubmit={handleSubmit}>
      <InputGroup>
        <Form.Control
          type="search"
          value={query}
          placeholder="Search stories"
          aria-label="Search stories"
          onChange={(event) => dispatch(setSearchQuery(event.target.value))}
        />

        {query && (
          <Button
            type="button"
            variant="outline-secondary"
            className="search-clear-btn"
            aria-label="Clear search"
            disabled={isLoading}
            onClick={handleClear}
          >
            <X size={17} aria-hidden="true" />
          </Button>
        )}

        <Button
          type="submit"
          className="search-submit-btn"
          aria-label="Submit search"
          disabled={isLoading}
        >
          <Search size={17} aria-hidden="true" />
        </Button>
      </InputGroup>
    </Form>
  );
};

export default SearchForm;
