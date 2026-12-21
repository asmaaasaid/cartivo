import RatingStars from "@components/common/RatingStars/RatingStars";
import type { TReview } from "@customTypes/product";

type ReviewItemProps = {
  review: TReview;
};

const formatDate = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
};

const ReviewItem = ({ review }: ReviewItemProps) => {
  const { reviewerName, rating, comment, date } = review;

  return (
    <div className="py-3 border-bottom">
      <div className="d-flex justify-content-between align-items-center mb-1">
        <strong>{reviewerName}</strong>
        <span className="text-muted small">{formatDate(date)}</span>
      </div>
      <RatingStars rating={rating} />
      <p className="mt-2 mb-0">{comment}</p>
    </div>
  );
};

export default ReviewItem;