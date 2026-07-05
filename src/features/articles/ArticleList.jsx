import ArticleCard from "./ArticleCard";
import "./ArticleList.css";
const ArticleList = ({ articles }) => {
  if (articles.length === 0) {
    return (
      <p className="article-grid-empty">
        No stories match the current filters.
      </p>
    );
  }

  return (
    <ul className="article-list">
      {articles.map((article) => (
        <li className="article-list-item" key={article.id}>
          <ArticleCard article={article} />
        </li>
      ))}
    </ul>
  );
};
export default ArticleList;
