import { Link } from "react-router-dom";
import LottieHandler from "@components/feedback/LottieHandler/LottieHandler";

const ProductNotFound = () => (
  <div className="text-center py-5">
    <LottieHandler
      type="notFound"
      message="We couldn't find this product."
    />
    <Link to="/shop" className="btn btn-primary mt-3">
      Back to shop
    </Link>
  </div>
);

export default ProductNotFound;