export const LOW_STOCK_THRESHOLD = 5;

type TStockStatus = {
  label: string;
  variant: "success" | "warning" | "danger";
};

const getStockStatus = (stock: number): TStockStatus => {
  if (stock <= 0) {
    return { label: "Out of stock", variant: "danger" };
  }
  if (stock <= LOW_STOCK_THRESHOLD) {
    return { label: `Low stock - only ${stock} left`, variant: "warning" };
  }
  return { label: "In stock", variant: "success" };
};

export default getStockStatus;