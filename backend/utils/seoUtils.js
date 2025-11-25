// Calculate keyword density
exports.calculateKeywordDensity = (content, keywords) => {
  if (!keywords || keywords.length === 0) return 0;
  const words = content.split(/\s+/).length;
  let count = 0;
  keywords.forEach(keyword => {
    const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
    const matches = content.match(regex);
    if (matches) count += matches.length;
  });
  return ((count / words) * 100).toFixed(2);
};

// Flesch-Kincaid readability test
exports.calculateReadability = (content) => {
  const sentences = content.split(/[.!?]/).length;
  const words = content.split(/\s+/).length;
  const syllables = content.split(/[aeiouyAEIOUY]/).length; // rough estimate
  const score = 206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words);
  return parseFloat(score.toFixed(2));
};
