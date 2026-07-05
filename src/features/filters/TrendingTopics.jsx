import { Flame } from "lucide-react";
import TrendingTopicsList from "./TrendingTopicsList";
import { trendingTopics } from "../../data/filterOptions";

const TrendingTopics = () => {
  return (
    <div className="trending-topics">
      <p className="trending-topics-label">
        <Flame size={16} aria-hidden="true" />
        Trending now
      </p>
      <TrendingTopicsList topics={trendingTopics} />
    </div>
  );
};
export default TrendingTopics;
