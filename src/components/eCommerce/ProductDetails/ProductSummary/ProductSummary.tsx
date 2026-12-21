import { Badge } from "react-bootstrap";
import RatingStars from "@components/common/RatingStars/RatingStars";
import getStockStatus from "@util/getStockStatus";
import type { TProduct } from "@customTypes/product";

type ProductSummaryProps = {
  product: TProduct;
};

const ProductSummary = ({ product }: ProductSummaryProps) => {
  const {
    title,
    brand,
    rating,
    reviews,
    price,
    discountPercentage,
    max,
    description,
  } = product;

  const stockStatus = getStockStatus(max);
  const discount = Math.round(discountPercentage);
  const reviewsCount = reviews?.length ?? 0;

  return (
    <div>
      <h2>{title}</h2>

      {brand && <p className="text-muted mb-2">by {brand}</p>}

      <div className="d-flex align-items-center gap-2 mb-3">
        <RatingStars rating={rating} />
        <span className="fw-semibold">{rating.toFixed(1)}</span>
        <span className="text-muted">({reviewsCount} reviews)</span>
      </div>

      <div className="d-flex align-items-center gap-3 mb-2">
        <span className="fs-2 fw-bold">${price.toFixed(2)}</span>
        {discount >= 1 && <Badge bg="danger">-{discount}%</Badge>}
      </div>

      <p className={`fw-semibold text-${stockStatus.variant}`}>
        ● {stockStatus.label}
      </p>

      <p>{description}</p>
      {reviews && reviews.length > 0 ? (
        <a href="#reviews" className="text-muted small">
          ({reviews.length} {reviews.length === 1 ? "review" : "reviews"})
        </a>
      ) : (
        <span className="text-muted small">(No reviews)</span>
      )}
    </div>
  );
};

export default ProductSummary;