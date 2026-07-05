import Container from "react-bootstrap/Container";
import { useSelector } from "react-redux";
import { selectedSavedArticles } from "../features/savedArticles/savedSlice";
import ArticleList from "../features/articles/ArticleList";

const SavedPage = () => {
  const savedArticles = useSelector(selectedSavedArticles);
  return (
    <section className="page-section">
      <Container>
        <h1 className="page-title">Saved Stories</h1>
        <ArticleList articles={savedArticles} />
      </Container>
    </section>
  );
};
export default SavedPage;
