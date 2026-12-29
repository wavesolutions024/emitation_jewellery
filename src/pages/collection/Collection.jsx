import { useState } from "react";
import { IoGridOutline, IoListOutline, IoBagHandleOutline } from "react-icons/io5";
import { products } from "../../components/new-arrival/NewArrival";
import "./Collection.scss";

const categories = [
  "All Jewellery",
  "Necklace Sets",
  "Bracelet + Bangles",
  "Earrings",
  "Bangles",
  "Rings",
  "Pendant Sets",
  "Bracelets",
  "Kundan",
  "American Diamond",
  "Heritage",
];

const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;
const highestPrice = Math.max(...products.map((product) => product.price));

const Collection = ({
  category,
  onCategoryChange,
  onBack,
  onAddToCart,
  onOpenProduct,
}) => {
  const [availability, setAvailability] = useState({
    inStock: false,
    outOfStock: false,
  });
  const [minimumPrice, setMinimumPrice] = useState("");
  const [maximumPrice, setMaximumPrice] = useState("");
  const [sortOrder, setSortOrder] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");

  const filteredProducts = products
    .filter((product) => {
      const matchesCategory =
        category === "All Jewellery" || product.category === category;
      const matchesAvailability =
        (!availability.inStock && !availability.outOfStock) ||
        (availability.inStock && product.inStock) ||
        (availability.outOfStock && !product.inStock);
      const matchesMinimum =
        minimumPrice === "" || product.price >= Number(minimumPrice);
      const matchesMaximum =
        maximumPrice === "" || product.price <= Number(maximumPrice);

      return (
        matchesCategory &&
        matchesAvailability &&
        matchesMinimum &&
        matchesMaximum
      );
    })
    .sort((first, second) => {
      if (sortOrder === "price-low") return first.price - second.price;
      if (sortOrder === "price-high") return second.price - first.price;
      if (sortOrder === "name") return first.name.localeCompare(second.name);
      return 0;
    });

  const toggleAvailability = (key) => {
    setAvailability((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
   <div className="parent">
    <div className="cont">
       <main className="collection_page">
      <div className="collection_container">
        <button className="collection_back" type="button" onClick={onBack}>
          ← Back to home
        </button>
        <h1 className="collection_title">{category}</h1>

        <nav className="collection_categories" aria-label="Jewellery categories">
          {categories.map((item) => (
            <button
              className={`collection_category${category === item ? " is_active" : ""}`}
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => onCategoryChange(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="collection_toolbar">
          <span className="collection_item_count">
            {filteredProducts.length} {filteredProducts.length === 1 ? "item" : "items"}
          </span>
          <label className="collection_sort">
            <span>Sort by</span>
            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="name">Name</option>
            </select>
          </label>
          <div className="collection_view_toggle" aria-label="Product layout">
            <button
              className={viewMode === "grid" ? "is_active" : ""}
              type="button"
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              onClick={() => setViewMode("grid")}
            >
              <IoGridOutline aria-hidden="true" />
            </button>
            <button
              className={viewMode === "list" ? "is_active" : ""}
              type="button"
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              onClick={() => setViewMode("list")}
            >
              <IoListOutline aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="collection_layout">
          <aside className="collection_filters" aria-label="Product filters">
            <h2>Filters</h2>
            <fieldset>
              <legend>Availability</legend>
              <label>
                <input
                  type="checkbox"
                  checked={availability.inStock}
                  onChange={() => toggleAvailability("inStock")}
                />
                In stock
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={availability.outOfStock}
                  onChange={() => toggleAvailability("outOfStock")}
                />
                Out of stock
              </label>
            </fieldset>
            <fieldset>
              <legend>Price</legend>
              <div className="collection_price_inputs">
                <label>
                  <span>Min</span>
                  <span className="collection_price_field">
                    <span>₹</span>
                    <input
                      type="number"
                      min="0"
                      max={highestPrice}
                      value={minimumPrice}
                      aria-label="Minimum price"
                      onChange={(event) => setMinimumPrice(event.target.value)}
                    />
                  </span>
                </label>
                <span className="collection_price_to">to</span>
                <label>
                  <span>Max</span>
                  <span className="collection_price_field">
                    <span>₹</span>
                    <input
                      type="number"
                      min="0"
                      max={highestPrice}
                      value={maximumPrice}
                      aria-label="Maximum price"
                      onChange={(event) => setMaximumPrice(event.target.value)}
                    />
                  </span>
                </label>
              </div>
              <p>Highest price: {formatPrice(highestPrice)}</p>
            </fieldset>
          </aside>

          <section
            className={`collection_products collection_products--${viewMode}`}
            aria-label={`${category} products`}
            aria-live="polite"
          >
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <article className="collection_product" key={product.id}>
                  <div className="collection_product_image">
                    <button
                      className="collection_product_link"
                      type="button"
                      aria-label={`View details for ${product.name}`}
                      onClick={() => onOpenProduct(product)}
                    >
                      <img src={product.image} alt="" />
                    </button>
                    {product.originalPrice && (
                      <span className="collection_sale_badge">Sale</span>
                    )}
                    <button
                      className="collection_add_button"
                      type="button"
                      aria-label={`Add ${product.name} to cart`}
                      onClick={() => onAddToCart(product)}
                    >
                      <IoBagHandleOutline aria-hidden="true" />
                    </button>
                  </div>
                  <div className="collection_product_info">
                    <p className="collection_product_category">{product.category}</p>
                    <h2>
                      <button
                        className="collection_product_name"
                        type="button"
                        onClick={() => onOpenProduct(product)}
                      >
                        {product.name}
                      </button>
                    </h2>
                    <div className="collection_product_price">
                      <strong>{formatPrice(product.price)}</strong>
                      {product.originalPrice && (
                        <del>{formatPrice(product.originalPrice)}</del>
                      )}
                    </div>
                    <p className="collection_rating">
                      <span aria-label={`${product.rating} out of 5 stars`}>★★★★★</span>
                      <strong>{product.rating}</strong> ({product.reviews})
                    </p>
                    {!product.inStock && (
                      <span className="collection_stock_status">Out of stock</span>
                    )}
                  </div>
                </article>
              ))
            ) : (
              <p className="collection_no_results">
                No products match these filters. Try changing your selection.
              </p>
            )}
          </section>
        </div>
      </div>
    </main>
    </div>
   </div>
  );
};

export default Collection;
