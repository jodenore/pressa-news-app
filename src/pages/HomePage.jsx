import Container from "react-bootstrap/Container";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import {
  fetchArticles,
  selectArticlesError,
  selectArticlesStatus,
} from "../features/articles/articlesSlice";
import DataRenderer from "../components/DataRenderer";
import { useEffect } from "react";
import ArticleFilters from "../features/filters/ArticleFilters";
import { selectVisibleArticles } from "../features/articles/articleSelectors";
import ArticleList from "../features/articles/ArticleList";
import { selectCategoryFilter } from "../features/filters/filtersSlice";

const HomePage = () => {
  // global state
  const dispatch = useDispatch();
  const status = useSelector(selectArticlesStatus);
  const error = useSelector(selectArticlesError);
  const visibleArticles = useSelector(selectVisibleArticles);
  const category = useSelector(selectCategoryFilter);
  useEffect(() => {
    dispatch(fetchArticles());
  }, [dispatch, category]);

  return (
    <section className="page-header">
      <Container>
        <h1 className="page-title">Latest Stories</h1>
        <ArticleFilters />

        <DataRenderer error={error} status={status}>
          <ArticleList articles={visibleArticles} />
        </DataRenderer>
      </Container>
    </section>
  );
};
export default HomePage;
