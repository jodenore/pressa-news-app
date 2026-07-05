import { useSelector } from "react-redux";
import {
  selectSearchQuery,
  setCategoryFilter,
  setCountryFilter,
  setSearchQuery,
} from "./filtersSlice";
import TrendingTopic from "./TrendingTopic";
import { useDispatch } from "react-redux";
import { fetchArticles, selectArticlesStatus } from "../articles/articlesSlice";

const TrendingTopicsList = ({ topics }) => {
  const dispatch = useDispatch();
  const selectedQuery = useSelector(selectSearchQuery);
  const status = useSelector(selectArticlesStatus);
  const isLoading = status === "loading";

  function handleTopicSearch(topicQuery) {
    const nextQuery = selectedQuery === topicQuery ? "" : topicQuery;
    // Topic searches apply across every category.
    dispatch(setCategoryFilter("all"));
    dispatch(setCountryFilter("all"));
    dispatch(setSearchQuery(nextQuery));
    dispatch(fetchArticles());
  }

  return (
    <div
      className="trending-topics-list"
      role="group"
      aria-label="Trending searches"
    >
      {topics.map((topic) => {
        const isSelected = selectedQuery === topic.query;
        return (
          <TrendingTopic
            topic={topic}
            isSelected={isSelected}
            isLoading={isLoading}
            handleTopicSearch={handleTopicSearch}
            key={topic.label}
          />
        );
      })}
    </div>
  );
};
export default TrendingTopicsList;
