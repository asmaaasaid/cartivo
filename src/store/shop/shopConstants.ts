export const PAGE_SIZE = 12;
export const UNBRANDED = "Unbranded";

export const SORT_OPTIONS = [
  { value: "default", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating-desc", label: "Top rated" },
] as const;

export type TSortOption = (typeof SORT_OPTIONS)[number]["value"];