import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import {
  actGetAllProducts,
  setSearch,
  setSort,
  setPage,
  setMinPrice,
  setMaxPrice,
  setMinRating,
  setInStockOnly,
  toggleBrand,
  toggleCategory,
  resetFilters,
} from "@store/shop/shopSlice";
import {
  selectSearch,
  selectBrands,
  selectCategories,
  selectMinPrice,
  selectMaxPrice,
  selectMinRating,
  selectInStockOnly,
  selectSort,
  selectPage,
  selectPaginatedProducts,
  selectTotalResults,
  selectTotalPages,
  selectCategoryOptions,
  selectBrandOptions,
  selectPriceBounds,
} from "@store/shop/selectors";
import type { TSortOption } from "@store/shop/shopConstants";

const useShop = () => {
  const dispatch = useAppDispatch();


  const status = useAppSelector((state) => state.shop.loading);
  const error = useAppSelector((state) => state.shop.error);

  const search = useAppSelector(selectSearch);
  const selectedBrands = useAppSelector(selectBrands);
  const selectedCategories = useAppSelector(selectCategories);
  const minPrice = useAppSelector(selectMinPrice);
  const maxPrice = useAppSelector(selectMaxPrice);
  const minRating = useAppSelector(selectMinRating);
  const inStockOnly = useAppSelector(selectInStockOnly);
  const sort = useAppSelector(selectSort);
  const page = useAppSelector(selectPage);

  const products = useAppSelector(selectPaginatedProducts);
  const totalResults = useAppSelector(selectTotalResults);
  const totalPages = useAppSelector(selectTotalPages);
  const categoryOptions = useAppSelector(selectCategoryOptions);
  const brandOptions = useAppSelector(selectBrandOptions);
  const priceBounds = useAppSelector(selectPriceBounds);

  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItemsId = useAppSelector((state) => state.wishlist.itemsId);
  const userAccessToken = useAppSelector((state) => state.auth.accessToken);

  useEffect(() => {
    dispatch(actGetAllProducts());
  }, [dispatch]);

  const productsFullInfo = products.map((el) => ({
    ...el,
    quantity: cartItems[el.id] || 0,
    isLiked: wishlistItemsId.includes(el.id),
    isAuthenticated: userAccessToken ? true : false,
  }));

  const loading = status === "idle" ? "pending" : status;

  const hasActiveFilters =
    search.trim() !== "" ||
    selectedBrands.length > 0 ||
    selectedCategories.length > 0 ||
    minPrice !== null ||
    maxPrice !== null ||
    minRating > 0 ||
    inStockOnly ||
    sort !== "default";

  const changeSearch = (value: string) => dispatch(setSearch(value));
  const changeSort = (value: TSortOption) => dispatch(setSort(value));
  const changePage = (value: number) => dispatch(setPage(value));
  const changeMinPrice = (value: number | null) => dispatch(setMinPrice(value));
  const changeMaxPrice = (value: number | null) => dispatch(setMaxPrice(value));
  const changeMinRating = (value: number) => dispatch(setMinRating(value));
  const changeInStockOnly = (value: boolean) => dispatch(setInStockOnly(value));
  const toggleBrandHandler = (value: string) => dispatch(toggleBrand(value));
  const toggleCategoryHandler = (value: string) =>
    dispatch(toggleCategory(value));
  const clearFilters = () => dispatch(resetFilters());

  return {
    loading,
    error,
    productsFullInfo,
    totalResults,
    totalPages,
    currentPage: Math.min(page, totalPages),
    categoryOptions,
    brandOptions,
    priceBounds,
    search,
    sort,
    selectedBrands,
    selectedCategories,
    minPrice,
    maxPrice,
    minRating,
    inStockOnly,
    hasActiveFilters,
    changeSearch,
    changeSort,
    changePage,
    changeMinPrice,
    changeMaxPrice,
    changeMinRating,
    changeInStockOnly,
    toggleBrandHandler,
    toggleCategoryHandler,
    clearFilters,
  };
};

export default useShop;