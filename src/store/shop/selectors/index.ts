import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@store/index";
import type { TProduct } from "@customTypes/product";
import { PAGE_SIZE, UNBRANDED } from "@store/shop/shopConstants";

// ---------- input selectors  ----------
const selectRecords = (state: RootState) => state.shop.records;
const selectSearch = (state: RootState) => state.shop.filters.search;
const selectBrands = (state: RootState) => state.shop.filters.brands;
const selectCategories = (state: RootState) => state.shop.filters.categories;
const selectMinPrice = (state: RootState) => state.shop.filters.minPrice;
const selectMaxPrice = (state: RootState) => state.shop.filters.maxPrice;
const selectMinRating = (state: RootState) => state.shop.filters.minRating;
const selectInStockOnly = (state: RootState) => state.shop.filters.inStockOnly;
const selectSort = (state: RootState) => state.shop.filters.sort;
const selectPage = (state: RootState) => state.shop.filters.page;

// ---------- ----------
const getBrand = (product: TProduct) => product.brand || UNBRANDED;

const matchesSearch = (product: TProduct, search: string) => {
  const words = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;

  const haystack = [
    product.title,
    product.brand ?? "",
    product.category.replace(/-/g, " "),
    ...product.tags,
  ]
    .join(" ")
    .toLowerCase();

  return words.every((word) => haystack.includes(word));
};

const matchesPrice = (
  product: TProduct,
  minPrice: number | null,
  maxPrice: number | null,
) =>
  (minPrice === null || product.price >= minPrice) &&
  (maxPrice === null || product.price <= maxPrice);

const matchesRating = (product: TProduct, minRating: number) =>
  product.rating >= minRating;

const matchesStock = (product: TProduct, inStockOnly: boolean) =>
  !inStockOnly || product.max > 0;

const matchesBrands = (product: TProduct, brands: string[]) =>
  brands.length === 0 || brands.includes(getBrand(product));

const matchesCategories = (product: TProduct, categories: string[]) =>
  categories.length === 0 || categories.includes(product.category);


const selectBaseProducts = createSelector(
  [
    selectRecords,
    selectSearch,
    selectMinPrice,
    selectMaxPrice,
    selectMinRating,
    selectInStockOnly,
  ],
  (records, search, minPrice, maxPrice, minRating, inStockOnly) =>
    records.filter(
      (p) =>
        matchesSearch(p, search) &&
        matchesPrice(p, minPrice, maxPrice) &&
        matchesRating(p, minRating) &&
        matchesStock(p, inStockOnly),
    ),
);


const selectFilteredProducts = createSelector(
  [selectBaseProducts, selectBrands, selectCategories],
  (base, brands, categories) =>
    base.filter(
      (p) => matchesBrands(p, brands) && matchesCategories(p, categories),
    ),
);

export type TFacetOption = { value: string; count: number };

const buildOptions = (
  products: TProduct[],
  getValue: (product: TProduct) => string,
  selected: string[],
): TFacetOption[] => {
  const counts = new Map<string, number>();

  for (const product of products) {
    const value = getValue(product);
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  for (const value of selected) {
    if (!counts.has(value)) counts.set(value, 0);
  }

  return [...counts]
    .map(([value, count]) => ({ value, count }))
    .sort(
      (a, b) =>
        Number(a.value === UNBRANDED) - Number(b.value === UNBRANDED) ||
        b.count - a.count ||
        a.value.localeCompare(b.value),
    );
};

const selectCategoryOptions = createSelector(
  [selectBaseProducts, selectBrands, selectCategories],
  (base, brands, selectedCategories) =>
    buildOptions(
      base.filter((p) => matchesBrands(p, brands)), 
      (p) => p.category,
      selectedCategories,
    ),
);

const selectBrandOptions = createSelector(
  [selectBaseProducts, selectCategories, selectBrands],
  (base, categories, selectedBrands) =>
    buildOptions(
      base.filter((p) => matchesCategories(p, categories)), 
      getBrand,
      selectedBrands,
    ),
);

const selectSortedProducts = createSelector(
  [selectFilteredProducts, selectSort],
  (products, sort) => {
    const copy = [...products];
    switch (sort) {
      case "price-asc":
        return copy.sort((a, b) => a.price - b.price);
      case "price-desc":
        return copy.sort((a, b) => b.price - a.price);
      case "rating-desc":
        return copy.sort((a, b) => b.rating - a.rating);
      default:
        return copy;
    }
  },
);

const selectPaginatedProducts = createSelector(
  [selectSortedProducts, selectPage],
  (products, page) => {
    const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * PAGE_SIZE;
    return products.slice(start, start + PAGE_SIZE);
  },
);

const selectTotalResults = (state: RootState) =>
  selectFilteredProducts(state).length;

const selectTotalPages = (state: RootState) =>
  Math.max(1, Math.ceil(selectTotalResults(state) / PAGE_SIZE));

const selectPriceBounds = createSelector([selectRecords], (records) => {
  if (records.length === 0) return { min: 0, max: 0 };
  const prices = records.map((p) => p.price);
  return {
    min: Math.floor(Math.min(...prices)),
    max: Math.ceil(Math.max(...prices)),
  };
});

const TOP_RATED_COUNT = 8;

const selectTopRatedProducts = createSelector([selectRecords], (records) =>
  [...records]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, TOP_RATED_COUNT),
);

const selectProductById = (state: RootState, id: number) =>
  state.shop.records.find((product) => product.id === id);

export {
  selectSearch,
  selectBrands,
  selectCategories,
  selectMinPrice,
  selectMaxPrice,
  selectMinRating,
  selectInStockOnly,
  selectSort,
  selectPage,
  selectCategoryOptions,
  selectBrandOptions,
  selectPaginatedProducts,
  selectTotalResults,
  selectTotalPages,
  selectPriceBounds,
  selectProductById,
  selectTopRatedProducts,
};