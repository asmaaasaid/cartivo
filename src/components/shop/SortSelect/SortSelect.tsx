import { Form } from "react-bootstrap";
import { SORT_OPTIONS, type TSortOption } from "@store/shop/shopConstants";

const isSortOption = (value: string): value is TSortOption =>
  SORT_OPTIONS.some((option) => option.value === value);

type SortSelectProps = {
  value: TSortOption;
  onChange: (value: TSortOption) => void;
};

const SortSelect = ({ value, onChange }: SortSelectProps) => (
  <Form.Select
    aria-label="Sort products"
    value={value}
    onChange={(e) => {
      if (isSortOption(e.target.value)) onChange(e.target.value);
    }}
  >
    {SORT_OPTIONS.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </Form.Select>
);

export default SortSelect;