import { Container, Row, Col, Form, Button } from "react-bootstrap";
import Product from "@components/eCommerce/Product/Product";
import Loading from "@components/feedback/Loading/Loading";
import GridList from "@components/common/GridList/GridList";
import Heading from "@components/common/Heading/Heading";
import FacetFilter from "@components/shop/FacetFilter/FacetFilter";
import PriceRangeFilter from "@components/shop/PriceRangeFilter/PriceRangeFilter";
import RatingFilter from "@components/shop/RatingFilter/RatingFilter";
import SortSelect from "@components/shop/SortSelect/SortSelect";
import ShopPagination from "@components/shop/ShopPagination/ShopPagination";
import type { TProduct } from "@customTypes/product";
import formatSlug from "@util/formatSlug";
import useShop from "@hooks/useShop";

const Shop = () => {
  const {
    loading,
    error,
    productsFullInfo,
    totalResults,
    totalPages,
    currentPage,
    categoryOptions,
    brandOptions,
    priceBounds,
    search,
    sort,
    selectedBrands,
    selectedCategories,
    minPrice,
    maxPrice,
    minRating,
    inStockOnly,
    hasActiveFilters,
    changeSearch,
    changeSort,
    changePage,
    changeMinPrice,
    changeMaxPrice,
    changeMinRating,
    changeInStockOnly,
    toggleBrandHandler,
    toggleCategoryHandler,
    clearFilters,
  } = useShop();

  return (
    <Container>
      <Heading title="shop" />

      <Row>
        {/* الفلاتر */}
        <Col lg={3} className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0">Filters</h5>
            {hasActiveFilters && (
              <Button
                variant="link"
                size="sm"
                className="p-0"
                onClick={clearFilters}
              >
                Clear all
              </Button>
            )}
          </div>

          <FacetFilter
            title="Category"
            options={categoryOptions}
            selected={selectedCategories}
            onToggle={toggleCategoryHandler}
            formatLabel={formatSlug}
          />
          <FacetFilter
            title="Brand"
            options={brandOptions}
            selected={selectedBrands}
            onToggle={toggleBrandHandler}
            searchable
          />

          <PriceRangeFilter
            min={minPrice}
            max={maxPrice}
            bounds={priceBounds}
            onMinChange={changeMinPrice}
            onMaxChange={changeMaxPrice}
          />

          <RatingFilter value={minRating} onChange={changeMinRating} />

          <div className="mb-4">
            <h6 className="fw-bold text-uppercase">Availability</h6>
            <Form.Check
              type="checkbox"
              id="in-stock-only"
              label="In stock only"
              checked={inStockOnly}
              onChange={(e) => changeInStockOnly(e.target.checked)}
            />
          </div>
        </Col>

        {/* النتايج */}
        <Col lg={9}>
          <Row className="g-2 mb-3 align-items-center">
            <Col md={7}>
              <Form.Control
                type="search"
                placeholder="Search products, brands, categories..."
                aria-label="Search products"
                value={search}
                onChange={(e) => changeSearch(e.target.value)}
              />
            </Col>
            <Col md={5}>
              <SortSelect value={sort} onChange={changeSort} />
            </Col>
          </Row>

          <p className="text-muted">{totalResults} results</p>

          <Loading loading={loading} error={error} type="product">
            <GridList<TProduct>
              typeMessage="no products match your filters"
              records={productsFullInfo}
              renderItem={(record) => <Product {...record} />}
            />
          </Loading>

          <ShopPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={changePage}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default Shop;