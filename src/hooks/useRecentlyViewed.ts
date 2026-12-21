import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { actGetAllProducts } from "@store/shop/shopSlice";
import { readRecentlyViewed } from "@services/recentlyViewedStorage";
import type { TProduct } from "@customTypes/product";

const useRecentlyViewed = () => {
  const dispatch = useAppDispatch();

  const [ids] = useState(readRecentlyViewed);

  const records = useAppSelector((state) => state.shop.records);
  const status = useAppSelector((state) => state.shop.loading);
  const error = useAppSelector((state) => state.shop.error);

  useEffect(() => {
    dispatch(actGetAllProducts());
  }, [dispatch]);

  const products = useMemo(
    () =>
      ids
        .map((id) => records.find((product) => product.id === id))
        .filter((product): product is TProduct => product !== undefined),
    [ids, records],
  );

  const loading = status === "idle" ? "pending" : status;

  return { loading, error, products, hasHistory: ids.length > 0 };
};

export default useRecentlyViewed;