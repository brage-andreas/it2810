/* eslint-disable perfectionist/sort-objects */
export const ReviewColors = {
  None: {
    bg: "bg-zinc-600/35",
    text: "dark:text-zinc-400",
    dimmed: "dark:text-zinc-400",
    border: "border-zinc-600/10",
  },
  VeryNegative: {
    bg: "bg-rose-400/20",
    text: "dark:text-rose-400",
    dimmed: "dark:text-rose-300/75",
    border: "border-rose-500/10",
  },
  Negative: {
    bg: "bg-rose-400/15",
    text: "dark:text-rose-300",
    dimmed: "dark:text-rose-300/75",
    border: "border-rose-500/10",
  },
  MostlyNegative: {
    bg: "bg-rose-400/10",
    text: "dark:text-rose-300/90",
    dimmed: "dark:text-rose-300/65",
    border: "border-rose-500/10",
  },
  Mixed: {
    bg: "bg-yellow-400/10",
    text: "dark:text-yellow-400",
    dimmed: "dark:text-yellow-300/75",
    border: "border-yellow-400/10",
  },
  MostlyPositive: {
    bg: "bg-green-400/10",
    text: "dark:text-green-300/90",
    dimmed: "dark:text-green-300/65",
    border: "border-green-500/10",
  },
  Positive: {
    bg: "bg-green-400/15",
    text: "dark:text-green-300",
    dimmed: "dark:text-green-300/75",
    border: "border-green-500/10",
  },
  VeryPositive: {
    bg: "bg-green-400/20",
    text: "dark:text-green-400",
    dimmed: "dark:text-green-300/75",
    border: "border-green-500/10",
  },
} as const;
/* eslint-enable perfectionist/sort-objects */

export const getReviewColorScheme = (averageRating: null | number, reviewCount: number) => {
  if (averageRating == null || reviewCount <= 1) {
    return ReviewColors.None;
  }

  // Rating is clamped to 1-5 inclusive, so this will yield 0-100%
  const percentage = ((averageRating - 1) / 4) * 100;

  // averageRating >= 4.6
  if (percentage >= 90) {
    return ReviewColors.VeryPositive;
  }

  // averageRating >= 4.2
  if (percentage >= 80) {
    return ReviewColors.Positive;
  }

  // averageRating >= 3.8
  if (percentage >= 70) {
    return ReviewColors.MostlyPositive;
  }

  // averageRating >= 2.6
  if (percentage >= 40) {
    return ReviewColors.Mixed;
  }

  // averageRating >= 2.2
  if (percentage >= 30) {
    return ReviewColors.MostlyNegative;
  }

  // averageRating >= 1.6
  if (percentage >= 15) {
    return ReviewColors.Negative;
  }

  // averageRating < 1.6
  return ReviewColors.VeryNegative;
};

export type ReviewColorScheme = ReturnType<typeof getReviewColorScheme>;
