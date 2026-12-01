import { Pagination } from "react-bootstrap";

type ShopPaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const getPageNumbers = (current: number, total: number) => {
  const pages = [...new Set([1, total, current - 1, current, current + 1])]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);

  const result: (number | "…")[] = [];
  pages.forEach((page, index) => {
    if (index > 0 && page - pages[index - 1] > 1) result.push("…");
    result.push(page);
  });
  return result;
};

const ShopPagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: ShopPaginationProps) => {
  if (totalPages <= 1) return null;

  const goTo = (page: number) => {
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Pagination className="justify-content-center">
      <Pagination.Prev
        disabled={currentPage === 1}
        onClick={() => goTo(currentPage - 1)}
      />

      {getPageNumbers(currentPage, totalPages).map((item, index) =>
        item === "…" ? (
          <Pagination.Ellipsis key={`ellipsis-${index}`} disabled />
        ) : (
          <Pagination.Item
            key={item}
            active={item === currentPage}
            onClick={() => goTo(item)}
          >
            {item}
          </Pagination.Item>
        ),
      )}

      <Pagination.Next
        disabled={currentPage === totalPages}
        onClick={() => goTo(currentPage + 1)}
      />
    </Pagination>
  );
};

export default ShopPagination;