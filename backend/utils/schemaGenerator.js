exports.generateJSONLD = (article) => {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "author": "Healthy Gut AI",
    "datePublished": article.createdAt,
    "description": article.metaDescription,
    "mainEntityOfPage": article.slug
  };
};
