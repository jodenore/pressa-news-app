import Button from "react-bootstrap/Button";
import { Heart } from "lucide-react";
import { useDispatch } from "react-redux";
import { toggleSavedArticle } from "./savedSlice";

const ArticleSaveButton = ({ article, isSaved }) => {
  const dispatch = useDispatch();
  return (
    <Button
      type="button"
      variant="outline-secondary"
      className="article-save-btn"
      aria-label={
        isSaved
          ? `Remove ${article.title} from saved stories`
          : `Save ${article.title}`
      }
      aria-pressed={isSaved}
      onClick={() => dispatch(toggleSavedArticle(article))}
    >
      <Heart
        size={17}
        fill={isSaved ? "currentColor" : "none"}
        aria-hidden="true"
      />
    </Button>
  );
};
export default ArticleSaveButton;
