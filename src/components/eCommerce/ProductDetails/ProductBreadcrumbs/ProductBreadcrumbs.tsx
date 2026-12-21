import { Breadcrumb } from "react-bootstrap";
import { Link } from "react-router-dom";
import formatSlug from "@util/formatSlug";

type ProductBreadcrumbsProps = {
  category: string;
  title: string;
};

const ProductBreadcrumbs = ({ category, title }: ProductBreadcrumbsProps) => (
  <Breadcrumb className="mt-3">
    <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>
      Home
    </Breadcrumb.Item>
    <Breadcrumb.Item
      linkAs={Link}
      linkProps={{ to: `/categories/products/${category}` }}
    >
      {formatSlug(category)}
    </Breadcrumb.Item>
    <Breadcrumb.Item active>{title}</Breadcrumb.Item>
  </Breadcrumb>
);

export default ProductBreadcrumbs;