import { Link } from "react-router-dom";
import styles from './styles.module.css'
type productInfoProps = {
    title: string;
    img: string;
    price: number;
    quantity?: number,
    direction?: 'row' | 'column';
    style?: React.CSSProperties;
    children?: React.ReactNode;
    to?: string; 
}

const ProductInfo = ({
  title,
  img,
  price,
  direction = "row",
  quantity,
  style,
  children,
  to,  
}: productInfoProps) => {
    const image = (
    <img
      className={`${styles[`productImg-${direction}`]}`}
      src={img}
      alt={title}
    />
  );

  return (
    <div className={`${styles[`product-${direction}`]}`} style={style}>
      <div>
        {to ? (
          <Link to={to} className="d-block">
            {image}
          </Link>
        ) : (
          image
        )}
      </div>
      <div className={`${styles[`productInfo-${direction}`]}`}>
        <h2 title={title}>
          {to ? (
            <Link to={to} className="text-reset text-decoration-none">
              {title}
            </Link>
          ) : (
            title
          )}
        </h2>
        <h3>${price.toFixed(2)} </h3>
        {quantity && (<h3>total quantity {quantity}</h3>)}
        {quantity && (<h3>total price {(quantity*price).toFixed(2)}</h3>)}
        {children}
      </div>
    </div>
  );
  // return (
  //   <div className={`${styles[`product-${direction}`]}`} style={style}>
  //     <div>
  //       <img
  //         className={`${styles[`productImg-${direction}`]}`}
  //         src={img}
  //         alt={title}
  //       />
  //     </div>
  //     <div className={`${styles[`productInfo-${direction}`]}`}>
  //       <h2 title={title}>{title}</h2>
  //       <h3>${price.toFixed(2)} </h3>
  //       {quantity && (<h3>total quantity {quantity}</h3>)}
  //       {quantity && (<h3>total price {(quantity*price).toFixed(2)}</h3>)}
  //       {children}
  //     </div>
  //   </div>
  // );
};

export default ProductInfo
