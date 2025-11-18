export const getSongPopularityLabel = (popularity: null | number) => {
  if (popularity == null) {
    return null;
  }

  if (popularity >= 90) {
    return "World known";
  }

  if (popularity >= 75) {
    return "Mainstream hit";
  }

  if (popularity >= 55) {
    return "Mainstream";
  }

  if (popularity >= 35) {
    return "Popular";
  }

  if (popularity >= 20) {
    return "Underground";
  }

  if (popularity >= 5) {
    return "Deep underground";
  }

  return "Mythical";
};
