import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@store/index";
import type { TProduct } from "@customTypes/product";
import { PAGE_SIZE, UNBRANDED } from "@store/shop/shopConstants";

const selectRecords = (state: RootState) => state.shop.records;
const selectSearch = (state: RootState) => state.shop.filters.search;
const selectBrands = (state: RootState) => state.shop.filters.brands;
const selectCategories = (state: RootState) => state.shop.filters.categories;
const selectSort = (state: RootState) => state.shop.filters.sort;
const selectPage = (state: RootState) => state.shop.filters.page;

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

const matchesBrands = (product: TProduct, brands: string[]) =>
  brands.length === 0 || brands.includes(getBrand(product));

const matchesCategories = (product: TProduct, categories: string[]) =>
  categories.length === 0 || categories.includes(product.category);

const selectSearched = createSelector(
  [selectRecords, selectSearch],
  (records, search) => records.filter((p) => matchesSearch(p, search)),
);

const selectFilteredProducts = createSelector(
  [selectSearched, selectBrands, selectCategories],
  (searched, brands, categories) =>
    searched.filter(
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
  [selectSearched, selectBrands, selectCategories],
  (searched, brands, selectedCategories) =>
    buildOptions(
      searched.filter((p) => matchesBrands(p, brands)),   
      (p) => p.category,
      selectedCategories,
    ),
);

const selectBrandOptions = createSelector(
  [selectSearched, selectCategories, selectBrands],
  (searched, categories, selectedBrands) =>
    buildOptions(
      searched.filter((p) => matchesCategories(p, categories)),   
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

export {
  selectSearch,
  selectBrands,
  selectCategories,
  selectSort,
  selectPage,
  selectCategoryOptions,
  selectBrandOptions,
  selectPaginatedProducts,
  selectTotalResults,
  selectTotalPages,
};