import Button from "react-bootstrap/Button";

const TrendingTopic = ({ topic, isSelected, isLoading, handleTopicSearch }) => {
  return (
    <Button
      type="button"
      variant="outline-secondary"
      className={`topic-search topic-search--${topic.tone}`}
      aria-pressed={isSelected}
      disabled={isLoading}
      key={topic.query}
      onClick={() => handleTopicSearch(topic.query)}
    >
      {topic.label}
    </Button>
  );
};
export default TrendingTopic;
