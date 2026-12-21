import { ListGroup } from "react-bootstrap";

type ProductPoliciesProps = {
  shipping?: string;
  returns?: string;
  warranty?: string;
};

const ProductPolicies = ({
  shipping,
  returns,
  warranty,
}: ProductPoliciesProps) => {
  const items = [
    {  label: "Shipping", value: shipping },
    {  label: "Returns", value: returns },
    { label: "Warranty", value: warranty },
  ].filter((item) => item.value);

  if (items.length === 0) return null;

  return (
    <ListGroup variant="flush" className="border-top">
      {items.map((item) => (
        <ListGroup.Item key={item.label} className="px-0 d-flex gap-3">
         
          <span>
            <strong>{item.label}:</strong> {item.value}
          </span>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
};

export default ProductPolicies;