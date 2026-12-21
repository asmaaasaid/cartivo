import ContentLoader from "react-content-loader";

const ProductDetailsSkeleton = () => (
  <ContentLoader
    speed={2}
    viewBox="0 0 800 460"
    backgroundColor="#f0f0f0"
    foregroundColor="#ffffff"
  >
    {/* gallery */}
    <rect x="0" y="0" rx="8" ry="8" width="380" height="380" />
    <rect x="0" y="396" rx="6" ry="6" width="70" height="56" />
    <rect x="82" y="396" rx="6" ry="6" width="70" height="56" />
    <rect x="164" y="396" rx="6" ry="6" width="70" height="56" />

    {/* title, brand, stars, price */}
    <rect x="420" y="0" rx="4" ry="4" width="340" height="24" />
    <rect x="420" y="38" rx="3" ry="3" width="120" height="12" />
    <rect x="420" y="66" rx="3" ry="3" width="150" height="14" />
    <rect x="420" y="96" rx="4" ry="4" width="110" height="28" />

    {/* description */}
    <rect x="420" y="148" rx="3" ry="3" width="360" height="10" />
    <rect x="420" y="168" rx="3" ry="3" width="340" height="10" />
    <rect x="420" y="188" rx="3" ry="3" width="260" height="10" />

    {/* quantity + add to cart */}
    <rect x="420" y="240" rx="6" ry="6" width="110" height="40" />
    <rect x="544" y="240" rx="6" ry="6" width="200" height="40" />

    {/* policies */}
    <rect x="420" y="312" rx="6" ry="6" width="360" height="100" />
  </ContentLoader>
);

export default ProductDetailsSkeleton;