import { Form } from "react-bootstrap";
import { RATING_OPTIONS } from "@store/shop/shopConstants";

type RatingFilterProps = {
  value: number;
  onChange: (value: number) => void;
};

const RatingFilter = ({ value, onChange }: RatingFilterProps) => (
  <div className="mb-4">
    <h6 className="fw-bold text-uppercase">Rating</h6>

    <Form.Check
      type="radio"
      id="rating-any"
      name="rating"
      label="Any rating"
      checked={value === 0}
      onChange={() => onChange(0)}
    />

    {RATING_OPTIONS.map((rating) => (
      <Form.Check
        key={rating}
        type="radio"
        id={`rating-${rating}`}
        name="rating"
        label={`${rating}★ & up`}
        checked={value === rating}
        onChange={() => onChange(rating)}
      />
    ))}
  </div>
);

export default RatingFilter;