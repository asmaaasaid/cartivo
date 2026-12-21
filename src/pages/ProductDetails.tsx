import { Container, Row, Col } from "react-bootstrap";
import Loading from "@components/feedback/Loading/Loading";
import ProductBreadcrumbs from "@components/eCommerce/ProductDetails/ProductBreadcrumbs/ProductBreadcrumbs";
import ProductGallery from "@components/eCommerce/ProductDetails/ProductGallery/ProductGallery";
import ProductSummary from "@components/eCommerce/ProductDetails/ProductSummary/ProductSummary";
import useProductDetails from "@hooks/useProductDetails";
import ProductActions from "@components/eCommerce/ProductDetails/ProductActions/ProductActions";
import ProductPolicies from "@components/eCommerce/ProductDetails/ProductPolicies/ProductPolicies";
import ProductReviews from "@components/eCommerce/ProductDetails/ProductReviews/ProductReviews";
import ProductNotFound from "@components/eCommerce/ProductDetails/ProductNotFound/ProductNotFound";
import useDocumentTitle from "@hooks/useDocumentTitle";

const ProductDetails = () => {
  const { product, loading, error, notFound } = useProductDetails();

  useDocumentTitle(
  notFound
    ? "Product not found | Cartivo"
    : product
      ? `${product.title} | Cartivo`
      : undefined
);

  if (notFound) {
    return <ProductNotFound />;
  }

  return (
    <Container>
      <Loading loading={loading} error={error} type="productDetails">
        {product && (
          <>
            <ProductBreadcrumbs
              category={product.category}
              title={product.title}
            />

            <Row className="g-4 mb-5">
              <Col md={6}>
                <ProductGallery
                  key={product.id}
                  images={
                    product.images.length > 0 ? product.images : [product.img]
                  }
                  title={product.title}
                />
              </Col>
              <Col md={6}>
                <ProductSummary product={product} />
                <ProductActions
                  key={product.id}
                  id={product.id}
                  stock={product.max}
                />
                <ProductPolicies
                  shipping={product.shippingInformation}
                  returns={product.returnPolicy}
                  warranty={product.warrantyInformation}
                />
              </Col>
            </Row>

            <ProductReviews reviews={product.reviews ?? []} />
          </>
        )}
      </Loading>
    </Container>
  );
};

export default ProductDetails;