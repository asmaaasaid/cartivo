import { Form, Row, Col } from "react-bootstrap";

type PriceRangeFilterProps = {
  min: number | null;
  max: number | null;
  bounds: { min: number; max: number };
  onMinChange: (value: number | null) => void;
  onMaxChange: (value: number | null) => void;
};

const parsePrice = (value: string): number | null => {
  if (value.trim() === "") return null;
  const number = Number(value);
  return Number.isNaN(number) || number < 0 ? null : number;
};

const PriceRangeFilter = ({
  min,
  max,
  bounds,
  onMinChange,
  onMaxChange,
}: PriceRangeFilterProps) => {
  const isInvalidRange = min !== null && max !== null && min > max;

  return (
    <div className="mb-4">
      <h6 className="fw-bold text-uppercase">Price</h6>

      <Row className="g-2">
        <Col>
          <Form.Control
            size="sm"
            type="number"
            min={0}
            placeholder={`Min (${bounds.min})`}
            aria-label="Minimum price"
            value={min ?? ""}
            onChange={(e) => onMinChange(parsePrice(e.target.value))}
          />
        </Col>
        <Col>
          <Form.Control
            size="sm"
            type="number"
            min={0}
            placeholder={`Max (${bounds.max})`}
            aria-label="Maximum price"
            value={max ?? ""}
            onChange={(e) => onMaxChange(parsePrice(e.target.value))}
          />
        </Col>
      </Row>

      {isInvalidRange && (
        <small className="text-danger">
          Min price is higher than max price
        </small>
      )}
    </div>
  );
};

export default PriceRangeFilter;