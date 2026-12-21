import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { actGetAllProducts } from "@store/shop/shopSlice";
import { selectProductById } from "@store/shop/selectors";

const useProductDetails = () => {
  const dispatch = useAppDispatch();
  const { id } = useParams();

  const productId = Number(id);
  const isValidId = Number.isInteger(productId) && productId > 0;

  const product = useAppSelector((state) => selectProductById(state, productId));
  const status = useAppSelector((state) => state.shop.loading);
  const error = useAppSelector((state) => state.shop.error);

  useEffect(() => {
    dispatch(actGetAllProducts());
  }, [dispatch]);

  const loading = status === "idle" ? "pending" : status;

  const notFound = !isValidId || (status === "succeeded" && !product);

  return { product, loading, error, notFound };
};

export default useProductDetails;