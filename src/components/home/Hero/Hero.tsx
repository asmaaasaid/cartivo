import { Link } from "react-router-dom";
import styles from "./styles.module.css";

const { hero, title, subtitle, actions, cta } = styles;

const Hero = () => (
  <section className={hero}>
    <h1 className={title}>Everything you need, in one place</h1>
    <p className={subtitle}>
      Discover products across beauty, home, fashion and more.
    </p>
    <div className={actions}>
      <Link to="/shop" className={cta}>
        Shop now
      </Link>
      <Link to="/categories" className="btn btn-outline-secondary">
        Browse categories
      </Link>
    </div>
  </section>
);

export default Hero;