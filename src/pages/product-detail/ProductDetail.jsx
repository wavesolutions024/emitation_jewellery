import { useState } from "react";
import {
  IoAdd,
  IoArrowBack,
  IoBagHandleOutline,
  IoRemove,
  IoStar,
} from "react-icons/io5";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { products } from "../../components/new-arrival/NewArrival";
import "swiper/css";
import "swiper/css/navigation";
import "./ProductDetail.scss";

const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

const ProductDetail = ({
  product,
  onBack,
  onAddToCart,
  onBuyNow,
  onOpenProduct,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product.image);
  const galleryImages = Array.from(
    new Set([product.image, ...products.map((item) => item.image)]),
  );
  const relatedProducts = products.filter(
    (item) => item.brand === product.brand && item.id !== product.id,
  );
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <main className="product_detail_page parent">
      <div className="product_detail_container cont">
        <button className="product_detail_back" type="button" onClick={onBack}>
          <IoArrowBack aria-hidden="true" />
          Back to shopping
        </button>

        <div className="product_detail_layout">
          <div className="product_detail_gallery">
            <div className="product_detail_image_wrap">
              <img src={activeImage} alt={product.name} />
              <span className="product_detail_brand">{product.brand}</span>
            </div>
            <Swiper
              className="product_detail_thumbnails"
              modules={[Navigation]}
              navigation
              slidesPerView={2.5}
              spaceBetween={12}
              breakpoints={{
                520: { slidesPerView: 3 },
                900: { slidesPerView: 4 },
              }}
            >
              {galleryImages.map((image, index) => (
                <SwiperSlide key={image}>
                  <button
                    className="product_detail_thumbnail"
                    type="button"
                    aria-label={`Show gallery image ${index + 1}`}
                    onMouseEnter={() => setActiveImage(image)}
                    onFocus={() => setActiveImage(image)}
                    onClick={() => setActiveImage(image)}
                  >
                    <img src={image} alt="" />
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <section className="product_detail_info" aria-labelledby="product_detail_title">
            <p className="product_detail_category">{product.category}</p>
            <h1 id="product_detail_title">{product.name}</h1>

            <div className="product_detail_rating">
              <span role="img" aria-label={`${product.rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, index) => (
                  <IoStar
                    key={index}
                    aria-hidden="true"
                    className={index < Math.round(product.rating) ? "is_filled" : ""}
                  />
                ))}
              </span>
              <strong>{product.rating.toFixed(1)}</strong>
              <span>({product.reviews} reviews)</span>
            </div>

            <p className="product_detail_description">
              A beautifully detailed {product.category.toLowerCase()} by {product.brand},
              made to bring an elegant finishing touch to your look.
            </p>

            <div className="product_detail_highlights">
              <div>
                <span>Collection</span>
                <strong>{product.category}</strong>
              </div>
              <div>
                <span>Brand</span>
                <strong>{product.brand}</strong>
              </div>
              <div>
                <span>Availability</span>
                <strong className={product.inStock ? "is_available" : "is_unavailable"}>
                  {product.inStock ? "In stock" : "Out of stock"}
                </strong>
              </div>
            </div>

            <div className="product_detail_price">
              <strong>{formatPrice(product.price)}</strong>
              {product.originalPrice && (
                <>
                  <del>{formatPrice(product.originalPrice)}</del>
                  <span>Save {discount}%</span>
                </>
              )}
            </div>

            <div className="product_detail_quantity">
              <span>Quantity</span>
              <div className="product_quantity_control">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                >
                  <IoRemove aria-hidden="true" />
                </button>
                <span aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((current) => current + 1)}
                >
                  <IoAdd aria-hidden="true" />
                </button>
              </div>
            </div>

            <button
              className="product_detail_add"
              type="button"
              disabled={!product.inStock}
              onClick={() => onAddToCart(product, quantity)}
            >
              {product.inStock ? "Add to cart" : "Currently unavailable"}
            </button>
            <button
              className="product_detail_buy_now"
              type="button"
              disabled={!product.inStock}
              onClick={() => onBuyNow(product, quantity)}
            >
              Buy now
            </button>
          </section>
        </div>

        {relatedProducts.length > 0 && (
          <section
            className="parent new_arrival_parent related_products"
            aria-labelledby="related_products_title"
          >
            <div className="related_products_heading">
              <p>More from {product.brand}</p>
              <h2 id="related_products_title">Related Products</h2>
            </div>
            <div className="related_products_grid">
              {relatedProducts.map((relatedProduct) => (
                <article
                  className="new_arrival_card related_product_card"
                  key={relatedProduct.id}
                >
                  <div className="new_arrival_image_wrap">
                    <button
                      className="new_arrival_image_link"
                      type="button"
                      aria-label={`View details for ${relatedProduct.name}`}
                      onClick={() => onOpenProduct(relatedProduct)}
                    >
                      <img src={relatedProduct.image} alt="" />
                    </button>
                    <span className="new_arrival_badge">
                      <img
                        src={relatedProduct.brandLogo}
                        alt={`${relatedProduct.brand} logo`}
                      />
                    </span>
                  </div>
                  <div className="new_arrival_details related_product_details">
                    <h3 className="new_arrival_name">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(relatedProduct)}
                      >
                        {relatedProduct.name}
                      </button>
                    </h3>
                    <div className="new_arrival_price_row">
                      <p className="new_arrival_price">
                        {formatPrice(relatedProduct.price)}
                      </p>
                      <span className="new_arrival_cart_wrap">
                        <button
                          className="new_arrival_cart"
                          type="button"
                          aria-label={`Add ${relatedProduct.name} to cart`}
                          aria-describedby={`${relatedProduct.id}-related-cart-tooltip`}
                          disabled={!relatedProduct.inStock}
                          onClick={() => onAddToCart(relatedProduct)}
                        >
                          <IoBagHandleOutline aria-hidden="true" />
                        </button>
                        <span
                          className="new_arrival_tooltip"
                          id={`${relatedProduct.id}-related-cart-tooltip`}
                          role="tooltip"
                        >
                          Add to cart
                        </span>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default ProductDetail;
