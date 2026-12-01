import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import {
  actGetAllProducts,
  setSearch,
  setSort,
  setPage,
  toggleBrand,
  toggleCategory,
  resetFilters,
} from "@store/shop/shopSlice";
import {
  selectSearch,
  selectBrands,
  selectCategories,
  selectSort,
  selectPage,
  selectPaginatedProducts,
  selectTotalResults,
  selectTotalPages,
  selectCategoryOptions,
  selectBrandOptions,
} from "@store/shop/selectors";
import type { TSortOption } from "@store/shop/shopConstants";

const useShop = () => {
  const dispatch = useAppDispatch();

  // الحالة
  const status = useAppSelector((state) => state.shop.loading);
  const error = useAppSelector((state) => state.shop.error);

  // الفلاتر
  const search = useAppSelector(selectSearch);
  const selectedBrands = useAppSelector(selectBrands);
  const selectedCategories = useAppSelector(selectCategories);
  const sort = useAppSelector(selectSort);
  const page = useAppSelector(selectPage);

  // النتايج المحسوبة
  const products = useAppSelector(selectPaginatedProducts);
  const totalResults = useAppSelector(selectTotalResults);
  const totalPages = useAppSelector(selectTotalPages);
  const categoryOptions = useAppSelector(selectCategoryOptions);
  const brandOptions = useAppSelector(selectBrandOptions);

  // للمنتجات (نفس اللي كان موجود)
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

  // "idle" لحظة أول رسم قبل الـ useEffect، نعتبرها تحميل عشان مايظهرش "no products"
  const loading = status === "idle" ? "pending" : status;

  const hasActiveFilters =
    search.trim() !== "" ||
    selectedBrands.length > 0 ||
    selectedCategories.length > 0 ||
    sort !== "default";

  const changeSearch = (value: string) => dispatch(setSearch(value));
  const changeSort = (value: TSortOption) => dispatch(setSort(value));
  const changePage = (value: number) => dispatch(setPage(value));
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
    search,
    sort,
    selectedBrands,
    selectedCategories,
    hasActiveFilters,
    changeSearch,
    changeSort,
    changePage,
    toggleBrandHandler,
    toggleCategoryHandler,
    clearFilters,
  };
};

export default useShop;