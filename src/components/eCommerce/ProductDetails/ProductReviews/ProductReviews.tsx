import { Col, Row } from "react-bootstrap";
import getRatingSummary from "@util/getRatingSummary";
import RatingBreakdown from "./RatingBreakdown";
import ReviewItem from "./ReviewItem";
import type { TReview } from "@customTypes/product";

type ProductReviewsProps = {
  reviews: TReview[];
};

const ProductReviews = ({ reviews }: ProductReviewsProps) => {
  const summary = getRatingSummary(reviews);

  const newestFirst = [...reviews].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <section id="reviews" className="mb-5" style={{ scrollMarginTop: 80 }}>
      <h2 className="h4 mb-4">Customer reviews</h2>

      {summary.total === 0 ? (
        <p className="text-muted">No reviews yet.</p>
      ) : (
        <Row className="g-4">
          <Col md={4}>
            <RatingBreakdown summary={summary} />
          </Col>
          <Col md={8}>
            {newestFirst.map((review, index) => (
              <ReviewItem
                key={`${review.reviewerName}-${review.date}-${index}`}
                review={review}
              />
            ))}
          </Col>
        </Row>
      )}
    </section>
  );
};

export default ProductReviews;