import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { actGetAllProducts } from "@store/shop/shopSlice";
import { selectProductById } from "@store/shop/selectors";
import { addRecentlyViewed } from "@services/recentlyViewedStorage";

const useProductDetails = () => {
  const dispatch = useAppDispatch();
  const { id } = useParams();

  const productId = Number(id);
  const isValidId = Number.isInteger(productId) && productId > 0;

  const product = useAppSelector((state) => selectProductById(state, productId));
  const status = useAppSelector((state) => state.shop.loading);
  const error = useAppSelector((state) => state.shop.error);
  const viewedId = product?.id;

  useEffect(() => {
    dispatch(actGetAllProducts());
  }, [dispatch]);

  useEffect(() => {
    if (viewedId !== undefined) addRecentlyViewed(viewedId);
  }, [viewedId]);
  
  const loading = status === "idle" ? "pending" : status;

  const notFound = !isValidId || (status === "succeeded" && !product);

  return { product, loading, error, notFound };
};

export default useProductDetails;