import { useState } from "react";
import styles from "./styles.module.css";

type ProductGalleryProps = {
  images: string[];
  title: string;
};

const ProductGallery = ({ images, title }: ProductGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const mainImage = images[selectedIndex] ?? images[0];
  if (!mainImage) return null;

  return (
    <div>
      <div className={styles.main}>
        <img src={mainImage} alt={title} />
      </div>

      {images.length > 1 && (
        <div className={styles.thumbs}>
          {images.map((src, index) => (
            <button
              key={index}
              type="button"
              className={`${styles.thumb} ${
                index === selectedIndex ? styles.active : ""
              }`}
              onClick={() => setSelectedIndex(index)}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={index === selectedIndex}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;