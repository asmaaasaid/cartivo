import { Button, InputGroup, Modal, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import Like from "@assets/svg/like.svg?react";
import LikeFill from "@assets/svg/like-fill.svg?react";
import useProductActions from "@hooks/useProductActions";

type ProductActionsProps = {
  id: number;
  stock: number;
};

const ProductActions = ({ id, stock }: ProductActionsProps) => {
  const {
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
  } = useProductActions(id, stock);

  const getAddButtonLabel = () => {
    if (stock <= 0) return "Out of stock";
    if (remaining === 0) return "Limit reached";
    if (added) return "Added ✓";
    return "Add to cart";
  };

  return (
    <div className="my-4">
      <div className="d-flex flex-wrap align-items-center gap-3">
        <InputGroup style={{ width: "140px" }}>
          <Button
            variant="outline-secondary"
            onClick={decrease}
            disabled={selectedQuantity <= 1}
            aria-label="Decrease quantity"
          >
            −
          </Button>
          <InputGroup.Text
            className="flex-grow-1 justify-content-center"
            aria-live="polite"
          >
            {selectedQuantity}
          </InputGroup.Text>
          <Button
            variant="outline-secondary"
            onClick={increase}
            disabled={selectedQuantity >= remaining}
            aria-label="Increase quantity"
          >
            +
          </Button>
        </InputGroup>

        <Button
          variant={added ? "success" : "primary"}
          onClick={addToCartHandler}
          disabled={remaining === 0}
        >
          {getAddButtonLabel()}
        </Button>

        <Button
          variant="outline-secondary"
          onClick={likeToggleHandler}
          disabled={isLikeLoading}
          aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
        >
          {isLikeLoading ? (
            <Spinner animation="border" size="sm" />
          ) : isLiked ? (
            <LikeFill width={24} height={24} />
          ) : (
            <Like width={24} height={24} />
          )}
        </Button>
      </div>

      <small className="text-muted d-block mt-2">
        {quantityInCart > 0 ? `${quantityInCart} in your cart · ` : ""}
        {remaining > 0
          ? `you can add ${remaining} more`
          : "no more units available"}
      </small>

      <Modal show={showLoginModal} onHide={closeLoginModal}>
        <Modal.Header closeButton>
          <Modal.Title>Login required</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          You must be logged in to save products to your wishlist.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeLoginModal}>
            Close
          </Button>
          <Link to="/login" className="btn btn-primary">
            Login
          </Link>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ProductActions;