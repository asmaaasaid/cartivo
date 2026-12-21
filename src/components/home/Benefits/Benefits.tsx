import { Col, Row } from "react-bootstrap";
import styles from "./styles.module.css";

const { benefit, benefitTitle, benefitText } = styles;

const BENEFITS = [
  { title: "Free shipping", text: "Delivered to your door." },
  { title: "Easy returns", text: "Changed your mind? Send it back." },
  { title: "Secure payment", text: "Your details stay protected." },
  { title: "Support", text: "We're here when you need us." },
];

const Benefits = () => (
  <Row className="g-3">
    {BENEFITS.map(({ title, text }) => (
      <Col key={title} xs={6} md={3}>
        <div className={benefit}>
          <h3 className={benefitTitle}>{title}</h3>
          <p className={benefitText}>{text}</p>
        </div>
      </Col>
    ))}
  </Row>
);

export default Benefits;