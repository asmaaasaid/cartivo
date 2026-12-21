import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import ProductInfo from "@components/eCommerce/ProductInfo/ProductInfo";
import Loading from "@components/feedback/Loading/Loading";
import Heading from "@components/common/Heading/Heading";
import useTopRated from "@hooks/useTopRated";

const TopRated = () => {
  const { loading, error, products } = useTopRated();

  return (
    <section>
      <div className="d-flex justify-content-between align-items-baseline mb-3">
        <Heading title="Top rated" />
        <Link to="/shop">See all in shop</Link>
      </div>

      <Loading loading={loading} error={error} type="product">
        <Row className="justify-content-center">
          {products.map(({ id, title, img, price }) => (
            <Col
              key={id}
              xs={6}
              md={3}
              className="d-flex justify-content-center mb-4"
            >
              <ProductInfo
                title={title}
                img={img}
                price={price}
                to={`/product/${id}`}
              />
            </Col>
          ))}
        </Row>
      </Loading>
    </section>
  );
};

export default TopRated;