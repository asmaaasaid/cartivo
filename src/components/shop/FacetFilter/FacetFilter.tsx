import { useState } from "react";
import { Form, Button } from "react-bootstrap";
import type { TFacetOption } from "@store/shop/selectors";

type FacetFilterProps = {
  title: string;
  options: TFacetOption[];
  selected: string[];
  onToggle: (value: string) => void;
  formatLabel?: (value: string) => string;
  searchable?: boolean;
  visibleCount?: number;
};

const FacetFilter = ({
  title,
  options,
  selected,
  onToggle,
  formatLabel = (value) => value,
  searchable = false,
  visibleCount = 6,
}: FacetFilterProps) => {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();

  const matching = normalizedQuery
    ? options.filter((o) =>
        formatLabel(o.value).toLowerCase().includes(normalizedQuery),
      )
    : options;


  const visible =
    showAll || normalizedQuery
      ? matching
      : matching.filter(
          (o, index) => index < visibleCount || selected.includes(o.value),
        );

  const hiddenCount = matching.length - visible.length;

  return (
    <div className="mb-4">
      <h6 className="fw-bold text-uppercase">{title}</h6>

      {searchable && (
        <Form.Control
          size="sm"
          className="mb-2"
          placeholder={`Search ${title.toLowerCase()}...`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      )}

      {visible.map((option) => (
        <Form.Check
          key={option.value}
          id={`${title}-${option.value}`.replace(/\s+/g, "-")}
          type="checkbox"
          label={`${formatLabel(option.value)} (${option.count})`}
          checked={selected.includes(option.value)}
          onChange={() => onToggle(option.value)}
        />
      ))}

      {visible.length === 0 && (
        <small className="text-muted">No options</small>
      )}

      {!normalizedQuery && (showAll || hiddenCount > 0) && (
        <Button
          variant="link"
          size="sm"
          className="p-0 mt-1"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show less" : `Show more (${hiddenCount})`}
        </Button>
      )}
    </div>
  );
};

export default FacetFilter;