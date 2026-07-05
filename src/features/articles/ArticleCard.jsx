import { useSelector } from "react-redux";
import {
  selectIsArticleSaved,
  toggleSavedArticle,
} from "../savedArticles/savedSlice";
import ArticleSaveButton from "../savedArticles/ArticleSaveButton";
import getRandomFallbackImg from "../../util/getRandomFallbackImg";
import { useMemo } from "react";
import { Clock } from "lucide-react";
import "./ArticleCard.css";
const ArticleCard = ({ article }) => {
  const isSaved = useSelector((state) =>
    selectIsArticleSaved(state, article.id),
  );

  // choose random if there's an error

  const fallbackImage = useMemo(() => getRandomFallbackImg(), []);

  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallbackImage;
  };

  const formattedDate = article.articleDate
    ? new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
      }).format(new Date(article.articleDate))
    : "Date unavailable";

  return (
    <article className="article-card">
      <a
        href={article.url}
        target="_blank"
        rel="noreferrer"
        className="article-card-media"
      >
        <img
          src={article.imageUrl || fallbackImage}
          alt=""
          className="article-card-image"
          loading="lazy"
          decoding="async"
          onError={handleImageError}
        />

        <span
          className={`article-category article-category--${article.category}`}
        >
          {article.category}
        </span>
        {article.trending && <span className="article-trending">Trending</span>}
      </a>
      <div className="article-card-body">
        <h2 className="article-card-title">
          <a href={article.url} target="_blank" rel="noreferrer">
            {article.title}
          </a>
        </h2>

        <p className="article-card-description">{article.description}</p>

        <footer className="article-card-footer">
          <div className="article-card-source">
            <p>{article.sourceName}</p>
            <span>
              <Clock size={14} aria-hidden="true" />
              {formattedDate}
            </span>
          </div>
          <ArticleSaveButton article={article} isSaved={isSaved} />
        </footer>
      </div>
    </article>
  );
};
export default ArticleCard;
