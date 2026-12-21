import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { addToCartWithQuantity } from "@store/cart/cartSlice";
import { actLikeToggle } from "@store/wishlist/wishlistSlice";

const useProductActions = (id: number, stock: number) => {
  const dispatch = useAppDispatch();

  const quantityInCart = useAppSelector((state) => state.cart.items[id] ?? 0);
  const isLiked = useAppSelector((state) =>
    state.wishlist.itemsId.includes(id),
  );
  const isAuthenticated = useAppSelector((state) =>
    Boolean(state.auth.accessToken),
  );

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [isLikeLoading, setIsLikeLoading] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const remaining = Math.max(0, stock - quantityInCart);

  const selectedQuantity =
    remaining === 0 ? 0 : Math.min(Math.max(quantity, 1), remaining);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  const increase = () => setQuantity(selectedQuantity + 1);
  const decrease = () => setQuantity(selectedQuantity - 1);

  const addToCartHandler = () => {
    if (selectedQuantity === 0) return;
    dispatch(addToCartWithQuantity({ id, quantity: selectedQuantity }));
    setQuantity(1);
    setAdded(true);
  };

  const likeToggleHandler = async () => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    if (isLikeLoading) return;

    setIsLikeLoading(true);
    try {
      await dispatch(actLikeToggle(id)).unwrap();
    } catch {
      // الخطأ بيتخزن في state.wishlist.error
    } finally {
      setIsLikeLoading(false);
    }
  };

  const closeLoginModal = () => setShowLoginModal(false);

  return {
    quantityInCart,
    remaining,
    selectedQuantity,
    added,
    isLiked,
    isLikeLoading,
    showLoginModal,
    increase,
    decrease,
    addToCartHandler,
    likeToggleHandler,
    closeLoginModal,
  };
};

export default useProductActions;