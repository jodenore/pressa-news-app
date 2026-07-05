import { useSelector } from "react-redux";
import { categoryOptions, countryOptions } from "../../data/filterOptions";
import CategoryFilterList from "../../components/CategoryFilterList";
import CountryFilters from "../../components/CountryFilters";
import { selectVisibleArticleCount } from "../articles/articleSelectors";
import "./ArticleFilters.css";
import TrendingTopics from "./TrendingTopics";

const ActiveFilters = () => {
  const articleCount = useSelector(selectVisibleArticleCount);
  return (
    <section className="article-filters" aria-label="Article filters">
      <TrendingTopics />
      <CategoryFilterList categories={categoryOptions} />
      <CountryFilters countries={countryOptions} />
      <p className="feed-result-count">
        {articleCount} {articleCount === 1 ? "story" : "stories"}
      </p>
    </section>
  );
};
export default ActiveFilters;
