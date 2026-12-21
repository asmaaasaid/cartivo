import ProductInfo from "@components/eCommerce/ProductInfo/ProductInfo";
import Loading from "@components/feedback/Loading/Loading";
import Heading from "@components/common/Heading/Heading";
import useRecentlyViewed from "@hooks/useRecentlyViewed";
import styles from "./styles.module.css";

const { scroller, item } = styles;

const RecentlyViewed = () => {
  const { loading, error, products, hasHistory } = useRecentlyViewed();

  if (!hasHistory || loading === "failed") return null;
  if (loading === "succeeded" && products.length === 0) return null;

  return (
    <section>
      <div className="mb-3">
        <Heading title="Recently viewed" />
      </div>

      <Loading loading={loading} error={error} type="product">
        <div className={scroller}>
          {products.map(({ id, title, img, price }) => (
            <div key={id} className={item}>
              <ProductInfo
                title={title}
                img={img}
                price={price}
                to={`/product/${id}`}
              />
            </div>
          ))}
        </div>
      </Loading>
    </section>
  );
};

export default RecentlyViewed;