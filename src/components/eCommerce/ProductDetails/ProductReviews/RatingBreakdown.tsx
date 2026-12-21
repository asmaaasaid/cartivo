import { ProgressBar } from "react-bootstrap";
import RatingStars from "@components/common/RatingStars/RatingStars";
import type { TRatingSummary } from "@util/getRatingSummary";

type RatingBreakdownProps = {
  summary: TRatingSummary;
};

const RatingBreakdown = ({ summary }: RatingBreakdownProps) => {
  const { average, total, distribution } = summary;

  return (
    <div>
      <div className="d-flex align-items-center gap-3 mb-3">
        <span className="display-5 fw-semibold">{average.toFixed(1)}</span>
        <div>
          <RatingStars rating={average} />
          <div className="text-muted small">
            Based on {total} {total === 1 ? "review" : "reviews"}
          </div>
        </div>
      </div>

      {distribution.map(({ stars, count, percent }) => (
        <div key={stars} className="d-flex align-items-center gap-2 mb-1">
          <span className="small text-nowrap" style={{ width: 32 }}>
            {stars} ★
          </span>
          <ProgressBar
            now={percent}
            variant="warning"
            style={{ height: 8, flexGrow: 1 }}
            aria-label={`${stars} star reviews`}
          />
          <span
            className="small text-muted text-end"
            style={{ width: 24 }}
          >
            {count}
          </span>
        </div>
      ))}
    </div>
  );
};

export default RatingBreakdown;