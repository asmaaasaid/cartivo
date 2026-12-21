import type { TReview } from "@customTypes/product";

export type TRatingSummary = {
  total: number;
  average: number;
  distribution: { stars: number; count: number; percent: number }[];
};

const getRatingSummary = (reviews: TReview[]): TRatingSummary => {
  const total = reviews.length;
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);

  const distribution = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter(
      (review) => Math.round(review.rating) === stars
    ).length;

    return {
      stars,
      count,
      percent: total > 0 ? (count / total) * 100 : 0,
    };
  });

  return {
    total,
    average: total > 0 ? sum / total : 0,
    distribution,
  };
};

export default getRatingSummary;