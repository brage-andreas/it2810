export const makeTestArtist = (overrides = {}) => {
  return {
    averageRating: 4.5,
    createdAt: new Date().toISOString(),
    genres: ["pop"],
    id: "1",
    imageUrl: "https://example.com/artist.jpg",
    name: "Test Artist",
    popularity: 75,
    songCount: 4,
    ...overrides,
  };
};
