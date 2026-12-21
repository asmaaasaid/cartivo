import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { actGetAllProducts } from "@store/shop/shopSlice";
import { selectTopRatedProducts } from "@store/shop/selectors";

const useTopRated = () => {
  const dispatch = useAppDispatch();

  const status = useAppSelector((state) => state.shop.loading);
  const error = useAppSelector((state) => state.shop.error);
  const products = useAppSelector(selectTopRatedProducts);

  useEffect(() => {
    dispatch(actGetAllProducts());
  }, [dispatch]);

  const loading = status === "idle" ? "pending" : status;

  return { loading, error, products };
};

export default useTopRated;