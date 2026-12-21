import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import Category from "@components/eCommerce/Category/Category";
import Loading from "@components/feedback/Loading/Loading";
import Heading from "@components/common/Heading/Heading";
import useCategories from "@hooks/useCategories";

const FEATURED_COUNT = 6;

const FeaturedCategories = () => {
  const { loading, error, records } = useCategories();
  const featured = records.slice(0, FEATURED_COUNT);

  return (
    <section>
      <div className="d-flex justify-content-between align-items-baseline mb-3">
        <Heading title="Shop by category" />
        <Link to="/categories">View all</Link>
      </div>

      <Loading loading={loading} error={error}>
        <Row className="justify-content-center">
          {featured.map((category) => (
            <Col
              key={category.prefix}
              sm={6}
              md={4}
              lg={2}
              className="d-flex justify-content-center mb-4"
            >
              <Category {...category} />
            </Col>
          ))}
        </Row>
      </Loading>
    </section>
  );
};

export default FeaturedCategories;