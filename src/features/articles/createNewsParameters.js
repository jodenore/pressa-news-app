export function createNewsParameters(filters) {
  const parameters = new URLSearchParams({
    language: "en",
  });

  if (filters.query.trim()) {
    parameters.set("q", filters.query.trim());
  }

  if (filters.category !== "all") {
    parameters.set("category", filters.category);
  }

  if (filters.country !== "all") {
    parameters.set("country", filters.country);
  }

  return parameters;
}
