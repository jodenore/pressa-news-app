const COUNTRY_CODE_BY_NAME = {
  "united kingdom": "gb",
  "united states of america": "us",
  "united arab emirates": "ae",
  "south korea": "kr",
  "south africa": "za",
  "new zealand": "nz",
  "united states": "us",
};

export function createArticleObject(article) {
  // Extract the article categories used by Pressa filters.
  const categories = article.category ?? [];

  const primaryCategory =
    categories.find((category) => category !== "top") ??
    categories[0] ??
    "general";

  const articleCountryName = article.country?.[0]?.toLowerCase() ?? "unknown";

  const country =
    COUNTRY_CODE_BY_NAME[articleCountryName] ?? articleCountryName;

  // Convert the API date into an ISO-compatible timestamp.
  const articleDate = article.pubDate
    ? `${article.pubDate.replace(" ", "T")}Z`
    : null;

  return {
    id: article.article_id,
    title: article.title,
    url: article.link,
    description: article.description ?? "No summary is currently available.",
    imageUrl: article.image_url ?? null,

    author: article.creator?.[0] ?? article.source_name,
    sourceName: article.source_name,
    sourceIcon: article.source_icon,

    country,
    category: primaryCategory,
    categories,

    articleDate,
    trending: categories.includes("top"),
  };
}
