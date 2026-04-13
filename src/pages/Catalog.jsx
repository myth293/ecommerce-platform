import { useState, useMemo, useEffect, memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Row,
  Col,
  Card,
  Select,
  Slider,
  Checkbox,
  Input,
  Button,
  Segmented,
  Spin,
  Empty,
} from "antd";
import { FilterOutlined, ClearOutlined } from "@ant-design/icons";
import { fetchProducts } from "../redux/slices/productSlice";
import ProductCard from "../components/ProductCard";
import "./Catalog.css";

// Filter Panel as separate component to prevent focus loss
const FilterPanel = memo(
  ({
    categories,
    subcategories,
    searchText,
    setSearchText,
    selectedCategories,
    setSelectedCategories,
    selectedSubcategories,
    setSelectedSubcategories,
    priceRange,
    setPriceRange,
    selectedRatings,
    setSelectedRatings,
    stockFilter,
    setStockFilter,
    handleResetFilters,
  }) => (
    <Card className="filter-card">
      <div className="filter-header">
        <h3>
          <FilterOutlined /> Filters
        </h3>
        <Button
          type="text"
          size="small"
          onClick={handleResetFilters}
          icon={<ClearOutlined />}
        >
          Reset
        </Button>
      </div>

      {/* Search */}
      <div className="filter-section">
        <h4>Search</h4>
        <Input.Search
          placeholder="Search products..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          allowClear
        />
      </div>

      {/* Category */}
      <div className="filter-section">
        <h4>Category</h4>
        <Checkbox.Group
          options={categories.map((cat) => ({ label: cat, value: cat }))}
          value={selectedCategories}
          onChange={setSelectedCategories}
        />
      </div>

      {/* Subcategory */}
      <div className="filter-section">
        <h4>Subcategory</h4>
        <Checkbox.Group
          options={subcategories.map((subcat) => ({
            label: subcat,
            value: subcat,
          }))}
          value={selectedSubcategories}
          onChange={setSelectedSubcategories}
        />
      </div>

      {/* Price Range */}
      <div className="filter-section">
        <h4>
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </h4>
        <Slider
          range
          min={0}
          max={200}
          value={priceRange}
          onChange={setPriceRange}
        />
      </div>

      {/* Rating */}
      <div className="filter-section">
        <h4>Rating</h4>
        <Checkbox.Group
          options={[
            { label: "4+", value: 4 },
            { label: "3+", value: 3 },
            { label: "2+", value: 2 },
            { label: "1+", value: 1 },
          ]}
          value={selectedRatings}
          onChange={setSelectedRatings}
        />
      </div>

      {/* Stock */}
      <div className="filter-section">
        <h4>Stock Status</h4>
        <Select
          value={stockFilter}
          onChange={setStockFilter}
          style={{ width: "100%" }}
          options={[
            { label: "All", value: "all" },
            { label: "In Stock", value: "in-stock" },
            { label: "Out of Stock", value: "out-of-stock" },
          ]}
        />
      </div>
    </Card>
  ),
);

const Catalog = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const loading = useSelector((state) => state.products.loading);

  // Local state for filters
  const [viewMode, setViewMode] = useState("grid");
  const [searchText, setSearchText] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSubcategories, setSelectedSubcategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [stockFilter, setStockFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Fetch products on mount
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Get unique categories and subcategories
  const categories = useMemo(() => {
    return [...new Set(products.map((p) => p.category))];
  }, [products]);

  const subcategories = useMemo(() => {
    if (selectedCategories.length === 0) {
      return [...new Set(products.map((p) => p.subcategory))];
    }
    return [
      ...new Set(
        products
          .filter((p) => selectedCategories.includes(p.category))
          .map((p) => p.subcategory),
      ),
    ];
  }, [products, selectedCategories]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchText.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchText.toLowerCase());
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);
      const matchesSubcategory =
        selectedSubcategories.length === 0 ||
        selectedSubcategories.includes(product.subcategory);
      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesRating =
        selectedRatings.length === 0 ||
        selectedRatings.some((r) => product.rating >= r);
      const matchesStock =
        stockFilter === "all" ||
        (stockFilter === "in-stock" && product.stock > 0) ||
        (stockFilter === "out-of-stock" && product.stock === 0);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesSubcategory &&
        matchesPrice &&
        matchesRating &&
        matchesStock
      );
    });

    // Sort
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
      default:
        result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [
    products,
    searchText,
    selectedCategories,
    selectedSubcategories,
    priceRange,
    selectedRatings,
    stockFilter,
    sortBy,
  ]);

  const handleResetFilters = () => {
    setSelectedCategories([]);
    setSelectedSubcategories([]);
    setPriceRange([0, 200]);
    setSelectedRatings([]);
    setStockFilter("all");
    setSortBy("newest");
    setSearchText("");
  };

  return (
    <div className="catalog-container">
      <div className="catalog-header">
        <h1>Product Catalog</h1>
        <div className="catalog-controls">
          <Select
            value={sortBy}
            onChange={setSortBy}
            style={{ width: 150 }}
            options={[
              { label: "Newest", value: "newest" },
              { label: "Price: Low to High", value: "price-low" },
              { label: "Price: High to Low", value: "price-high" },
              { label: "Rating", value: "rating" },
            ]}
          />
          <Segmented
            value={viewMode}
            onChange={setViewMode}
            options={[
              { label: "Grid", value: "grid" },
              { label: "List", value: "list" },
            ]}
          />
        </div>
      </div>

      <div className="catalog-content">
        <div className="filters-sidebar">
          <FilterPanel
            categories={categories}
            subcategories={subcategories}
            searchText={searchText}
            setSearchText={setSearchText}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
            selectedSubcategories={selectedSubcategories}
            setSelectedSubcategories={setSelectedSubcategories}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            selectedRatings={selectedRatings}
            setSelectedRatings={setSelectedRatings}
            stockFilter={stockFilter}
            setStockFilter={setStockFilter}
            handleResetFilters={handleResetFilters}
          />
        </div>

        <div className="products-section">
          <div className="products-info">
            <span>{filteredProducts.length} products found</span>
          </div>

          <Spin spinning={loading}>
            {filteredProducts.length === 0 ? (
              <Empty
                description="No products found"
                style={{ marginTop: 50 }}
              />
            ) : viewMode === "grid" ? (
              <Row gutter={[16, 16]}>
                {filteredProducts.map((product) => (
                  <Col key={product.id} xs={24} sm={12} lg={8} xl={6}>
                    <ProductCard product={product} />
                  </Col>
                ))}
              </Row>
            ) : (
              <div className="list-view">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="list-item">
                    <img src={product.image} alt={product.name} />
                    <div className="list-info">
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>
                      <div className="list-meta">
                        <span className="category">{product.category}</span>
                        <span className="rating">★ {product.rating}</span>
                        <span className="price">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Spin>
        </div>
      </div>
    </div>
  );
};

export default Catalog;
