// Return a URL-friendly "slug": lowercase with hyphens instead of spaces.
// Return null if the title contains banned characters: "!", "#", "?"
const createSlug = (title) => {
  const lowercase = title.toLowerCase();
  const slug = lowercase.replaceAll(' ', '-');
  const banned = ['!', '#', '?'];

  for (let i = 0; i < banned.length; i++) {
    if (slug.includes(banned[i])) {
      return null;
    }
  }

  return slug;
};

module.exports = {
  createSlug,
};
