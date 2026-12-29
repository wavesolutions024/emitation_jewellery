import React from "react";
import { IoBagHandleOutline } from "react-icons/io5";
import "./NewArrival.scss";
import ringImage from "../../assets/hero/img1.jpg";
import necklaceImage from "../../assets/hero/img2.webp";
import braceletImage from "../../assets/hero/img3.webp";
import parniLogo from "../../assets/brand logo/parni.webp";
import takshLogo from "../../assets/brand logo/taksh.png";
import Indicator from "../indicator/Indicator";

export const products = [
  {
    id: "celestial-crystal-bracelet",
    name: "Celestial Crystal Bracelet",
    price: 1199,
    image: braceletImage,
    brand: "Parni",
    brandLogo: parniLogo,
    category: "Bracelets",
    inStock: true,
    rating: 4.5,
    reviews: 12,
  },
  {
    id: "royal-kundan-necklace",
    name: "Royal Kundan Necklace Set",
    price: 2499,
    image: necklaceImage,
    brand: "Taksh",
    brandLogo: takshLogo,
    category: "Necklace Sets",
    inStock: true,
    rating: 4.7,
    reviews: 8,
  },
  {
    id: "diamond-accent-ring",
    name: "Diamond Accent Ring",
    price: 1899,
    image: ringImage,
    brand: "Parni",
    brandLogo: parniLogo,
    category: "Rings",
    inStock: true,
    rating: 4.6,
    reviews: 16,
  },
  {
    id: "statement-gold-bangle",
    name: "Statement Gold Bangle",
    price: 1499,
    image: braceletImage,
    brand: "Taksh",
    brandLogo: takshLogo,
    category: "Bangles",
    inStock: true,
    rating: 4.4,
    reviews: 9,
  },
  {
    id: "pearl-drop-earrings",
    name: "Pearl Drop Designer Earrings",
    price: 1350,
    originalPrice: 1550,
    image: ringImage,
    brand: "Parni",
    brandLogo: parniLogo,
    category: "Earrings",
    inStock: true,
    rating: 4.5,
    reviews: 12,
  },
  {
    id: "bracelet-bangle-set",
    name: "Gold-Plated Bracelet + Bangles Set",
    price: 2199,
    image: braceletImage,
    brand: "Taksh",
    brandLogo: takshLogo,
    category: "Bracelet + Bangles",
    inStock: true,
    rating: 4.6,
    reviews: 7,
  },
  {
    id: "kundan-pendant-set",
    name: "Floral Kundan Pendant Set",
    price: 3650,
    originalPrice: 4200,
    image: necklaceImage,
    brand: "Taksh",
    brandLogo: takshLogo,
    category: "Pendant Sets",
    inStock: true,
    rating: 4.7,
    reviews: 13,
  },
  {
    id: "american-diamond-earrings",
    name: "American Diamond Stud Earrings",
    price: 1150,
    image: ringImage,
    brand: "Parni",
    brandLogo: parniLogo,
    category: "American Diamond",
    inStock: false,
    rating: 4.5,
    reviews: 13,
  },
  {
    id: "heritage-kundan-necklace",
    name: "Heritage Kundan Necklace Set",
    price: 5100,
    image: necklaceImage,
    brand: "Taksh",
    brandLogo: takshLogo,
    category: "Heritage",
    inStock: true,
    rating: 4.6,
    reviews: 16,
  },
  {
    id: "silver-replica-pendant",
    name: "Silver Replica Pendant Set",
    price: 3350,
    image: braceletImage,
    brand: "Parni",
    brandLogo: parniLogo,
    category: "Silver Replica",
    inStock: true,
    rating: 4.5,
    reviews: 13,
  },
  {
    id: "kundan-earring-set",
    name: "Kundan Statement Earrings",
    price: 1850,
    image: ringImage,
    brand: "Taksh",
    brandLogo: takshLogo,
    category: "Kundan",
    inStock: true,
    rating: 4.4,
    reviews: 10,
  },
];

const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;
const newArrivalProducts = products.slice(0, 4);

const NewArrival = ({ onAddToCart, onNavigateToCollection, onOpenProduct }) => {
  return (
    <section className="parent new_arrival_parent" aria-label="New arrivals">
          <Indicator title="New Arrivals" />
      <div className="cont new_arrival_cont">
        {newArrivalProducts.map((product) => (
          <article className="new_arrival_card" key={product.id}>
            <div className="new_arrival_image_wrap">
              <button
                className="new_arrival_image_link"
                type="button"
                aria-label={`View details for ${product.name}`}
                onClick={() => onOpenProduct(product)}
              >
                <img src={product.image} alt="" />
              </button>
              <span className="new_arrival_badge">
                <img src={product.brandLogo} alt={`${product.brand} logo`} />
              </span>
            </div>

            <div className="new_arrival_details">
              <h3 className="new_arrival_name">
                <button
                  type="button"
                  onClick={() => onOpenProduct(product)}
                >
                  {product.name}
                </button>
              </h3>
              <div className="new_arrival_price_row">
                <p className="new_arrival_price">{formatPrice(product.price)}</p>
                <span className="new_arrival_cart_wrap">
                  <button
                    className="new_arrival_cart"
                    type="button"
                    aria-label={`Add ${product.name} to cart`}
                    aria-describedby={`${product.id}-cart-tooltip`}
                    onClick={() => onAddToCart(product)}
                  >
                    <IoBagHandleOutline aria-hidden="true" />
                  </button>
                  <span
                    className="new_arrival_tooltip"
                    id={`${product.id}-cart-tooltip`}
                    role="tooltip"
                  >
                    Add to cart
                  </span>
                </span>
              </div>
            </div>
          
          </article>
        ))}
          <button
            className="btn"
            type="button"
            onClick={() => onNavigateToCollection("All Jewellery")}
          >
            View All
          </button>
      </div>
    </section>
  );
};

export default NewArrival;  