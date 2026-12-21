import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import Benefits from "@components/home/Benefits/Benefits";
import useDocumentTitle from "@hooks/useDocumentTitle";

const FEATURES = [
  {
    title: "Browse your way",
    text: "Search, filter by brand and category, and sort by price or rating to find what you need faster.",
  },
  {
    title: "Know before you buy",
    text: "Read ratings and reviews on every product page, and see stock and shipping details up front.",
  },
  {
    title: "Save for later",
    text: "Keep the products you love in your wishlist and come back to them whenever you're ready.",
  },
  {
    title: "Keep track",
    text: "Your cart is saved for you, and your order history is always one click away in your account.",
  },
];

const AboutUs = () => {
  useDocumentTitle("About us | Cartivo");

  return (
    <Container>
      <div className="mb-5">
        <h1 className="fw-bold mb-2">About Cartivo</h1>
        <p className="text-secondary" style={{ maxWidth: 560 }}>
          An online store built around one simple idea: shopping should be easy,
          clear and enjoyable.
        </p>
      </div>

      <section className="mb-5" style={{ maxWidth: 720 }}>
        <h2 className="fs-3 mb-3">Our story</h2>
        <p>
          Cartivo brings everything you need into one place, from beauty and
          fragrances to furniture, groceries and electronics, so you don't have
          to jump between ten different sites to find it.
        </p>
        <p className="mb-0">
          We keep things straightforward: clear prices, real ratings, and a
          smooth path from your first search to your final order.
        </p>
      </section>

      <section className="mb-5">
        <h2 className="fs-3 text-center mb-4">What you can do here</h2>
        <Row className="g-4">
          {FEATURES.map(({ title, text }) => (
            <Col key={title} md={6}>
              <h3 className="fs-5">{title}</h3>
              <p className="text-secondary mb-0">{text}</p>
            </Col>
          ))}
        </Row>
      </section>

      <div className="mb-5">
        <Benefits />
      </div>

      <div className="text-center mb-5">
        <Link to="/shop" className="btn btn-info text-white px-4">
          Start shopping
        </Link>
      </div>
    </Container>
  );
};

export default AboutUs;