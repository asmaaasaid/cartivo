import styles from "./styles.module.css";

type RatingStarsProps = {
  rating: number;
};

const RatingStars = ({ rating }: RatingStarsProps) => {
  const safeRating = Math.min(5, Math.max(0, rating));
  const filledWidth = (safeRating / 5) * 100;

  return (
    <span
      className={styles.stars}
      role="img"
      aria-label={`${safeRating.toFixed(1)} out of 5 stars`}
    >
      <span className={styles.empty}>★★★★★</span>
      <span className={styles.filled} style={{ width: `${filledWidth}%` }}>
        ★★★★★
      </span>
    </span>
  );
};

export default RatingStars;