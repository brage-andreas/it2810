/* eslint-disable perfectionist/sort-objects */
export const PopularityColors = {
  None: {
    label: "",
    bg: "bg-zinc-600/35",
    text: "dark:text-zinc-400",
    dimmed: "dark:text-zinc-400",
    border: "border-zinc-600/10",
  },
  Mythical: {
    label: "Mythical find",
    bg: "bg-gradient-to-br from-red-900 via-red-700 to-red-500/40",
    text: "dark:text-pink-300",
    dimmed: "dark:text-red-400/75",
    border: "border-red-600/30",
  },
  DeepUnderground: {
    label: "Deep underground",
    bg: "bg-red-500/25",
    text: "dark:text-red-400",
    dimmed: "dark:text-red-300/75",
    border: "border-red-500/20",
  },
  Underground: {
    label: "Underground",
    bg: "bg-fuchsia-500/20",
    text: "dark:text-fuchsia-400",
    dimmed: "dark:text-fuchsia-300/75",
    border: "border-fuchsia-500/20",
  },
  Popular: {
    label: "Popular",
    bg: "bg-violet-500/20",
    text: "dark:text-violet-400",
    dimmed: "dark:text-violet-300/75",
    border: "border-violet-500/20",
  },
  Mainstream: {
    label: "Mainstream",
    bg: "bg-blue-500/20",
    text: "dark:text-blue-400",
    dimmed: "dark:text-blue-300/75",
    border: "border-blue-500/20",
  },
  WorldKnown: {
    label: "World known",
    bg: "bg-sky-500/20",
    text: "dark:text-sky-400",
    dimmed: "dark:text-sky-300/75",
    border: "border-sky-500/20",
  },
  PopStar: {
    label: "Pop star",
    bg: "bg-yellow-500/25",
    text: "dark:text-yellow-300",
    dimmed: "dark:text-yellow-200/75",
    border: "border-yellow-400/25",
  },
} as const;
/* eslint-enable perfectionist/sort-objects */

export const getPopularityColorScheme = (popularity: null | number) => {
  if (popularity == null) {
    return PopularityColors.None;
  }

  if (popularity >= 90) {
    return PopularityColors.PopStar;
  }

  if (popularity >= 75) {
    return PopularityColors.WorldKnown;
  }

  if (popularity >= 55) {
    return PopularityColors.Mainstream;
  }

  if (popularity >= 35) {
    return PopularityColors.Popular;
  }

  if (popularity >= 20) {
    return PopularityColors.Underground;
  }

  if (popularity >= 5) {
    return PopularityColors.DeepUnderground;
  }

  return PopularityColors.Mythical;
};
