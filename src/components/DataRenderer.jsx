const DataRenderer = ({ children, error, status, articleLength }) => {
  if (status === "loading") {
    return <p>Loading stories...</p>;
  }

  if (status === "failed") {
    return <p role="alert">Unable to load stories: {error}</p>;
  }

  if (status === "succeeded") {
    return children;
  }
  return null;
};
export default DataRenderer;
