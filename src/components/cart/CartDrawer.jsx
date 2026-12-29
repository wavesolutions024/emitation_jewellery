import { useEffect, useRef, useState } from "react";
import {
  IoAdd,
  IoClose,
  IoLocationOutline,
  IoRemove,
  IoTrashOutline,
} from "react-icons/io5";
import { products } from "../new-arrival/NewArrival";
import "./CartDrawer.scss";

const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

const indianCities = [
  "Ahmedabad",
  "Amritsar",
  "Bengaluru",
  "Bhopal",
  "Bhubaneswar",
  "Chandigarh",
  "Chennai",
  "Coimbatore",
  "Dehradun",
  "Delhi",
  "Guwahati",
  "Hyderabad",
  "Indore",
  "Jaipur",
  "Kanpur",
  "Kochi",
  "Kolkata",
  "Lucknow",
  "Madurai",
  "Mangaluru",
  "Mumbai",
  "Mysuru",
  "Nagpur",
  "Nashik",
  "Patna",
  "Pune",
  "Ranchi",
  "Surat",
  "Thiruvananthapuram",
  "Visakhapatnam",
];

const CartDrawer = ({
  items,
  isOpen,
  openCheckoutOnOpen,
  onClose,
  onQuantityChange,
  onRemove,
  onAddItem,
  onOpenProduct,
}) => {
  const closeButtonRef = useRef(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [locationStatus, setLocationStatus] = useState("");
  const [checkoutDetails, setCheckoutDetails] = useState({
    fullName: "",
    phone: "",
    email: "",
    country: "India",
    state: "",
    city: "",
    address: "",
    pinCode: "",
  });
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const recommendations = products
    .filter((product) => !items.some((item) => item.id === product.id))
    .slice(0, 3);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!isCheckoutOpen && !openCheckoutOnOpen) closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (isCheckoutOpen) setIsCheckoutOpen(false);
        else onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isCheckoutOpen, onClose, openCheckoutOnOpen]);

  useEffect(() => {
    if (!isOpen) setIsCheckoutOpen(false);
    else if (openCheckoutOnOpen) setIsCheckoutOpen(true);
  }, [isOpen, openCheckoutOnOpen]);

  const handleCheckoutChange = (event) => {
    const { name, value } = event.target;
    setCheckoutDetails((current) => ({ ...current, [name]: value }));
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus("Location access is not supported by this browser.");
      return;
    }

    setLocationStatus("Getting your location...");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setCheckoutDetails((current) => ({
          ...current,
          address: `Latitude ${coords.latitude.toFixed(6)}, Longitude ${coords.longitude.toFixed(6)}`,
        }));
        setLocationStatus("Current location added.");
      },
      () => {
        setLocationStatus("Unable to access your location.");
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const handleCheckoutSubmit = (event) => {
    event.preventDefault();
  };

  if (!isOpen) return null;

  return (
    <div className="cart_drawer_layer">
      <button
        className="cart_drawer_backdrop"
        type="button"
        aria-label="Close cart"
        onClick={onClose}
      />
      <aside
        className="cart_drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart_drawer_title"
      >
        <header className="cart_drawer_header">
          <h2 id="cart_drawer_title">Your cart ({items.reduce((count, item) => count + item.quantity, 0)})</h2>
          <button
            ref={closeButtonRef}
            className="cart_drawer_close"
            type="button"
            aria-label="Close cart"
            onClick={onClose}
          >
            <IoClose aria-hidden="true" />
          </button>
        </header>

        <div className="cart_drawer_promo">Your jewellery edit is ready</div>

        <div className="cart_drawer_content">
          {items.length === 0 ? (
            <div className="cart_drawer_empty">
              <p>Your cart is waiting for a little sparkle.</p>
              <button type="button" onClick={onClose}>Continue shopping</button>
            </div>
          ) : (
            <ul className="cart_item_list">
              {items.map((item) => (
                <li className="cart_item" key={item.id}>
                  <button
                    className="cart_item_image_link"
                    type="button"
                    aria-label={`View details for ${item.name}`}
                    onClick={() => onOpenProduct(item)}
                  >
                    <img className="cart_item_image" src={item.image} alt="" />
                  </button>
                  <div className="cart_item_details">
                    <h3>
                      <button
                        className="cart_item_product_name"
                        type="button"
                        onClick={() => onOpenProduct(item)}
                      >
                        {item.name}
                      </button>
                    </h3>
                    <strong>{formatPrice(item.price)}</strong>
                    <div className="cart_item_controls">
                      <div className="cart_quantity" aria-label={`Quantity: ${item.quantity}`}>
                        <button
                          type="button"
                          aria-label={`Remove one ${item.name}`}
                          onClick={() => onQuantityChange(item.id, item.quantity - 1)}
                        >
                          <IoRemove aria-hidden="true" />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Add one ${item.name}`}
                          onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                        >
                          <IoAdd aria-hidden="true" />
                        </button>
                      </div>
                      <strong>{formatPrice(item.price * item.quantity)}</strong>
                    </div>
                  </div>
                  <button
                    className="cart_item_remove"
                    type="button"
                    aria-label={`Remove ${item.name} from cart`}
                    onClick={() => onRemove(item.id)}
                  >
                    <IoTrashOutline aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {recommendations.length > 0 && (
            <section className="cart_recommendations" aria-label="Recommended products">
              <h3>You may also like</h3>
              <div className="cart_recommendation_list">
                {recommendations.map((product) => (
                  <article className="cart_recommendation" key={product.id}>
                    <button
                      className="cart_recommendation_image_link"
                      type="button"
                      aria-label={`View details for ${product.name}`}
                      onClick={() => onOpenProduct(product)}
                    >
                      <img src={product.image} alt="" />
                    </button>
                    <h4>
                      <button
                        className="cart_recommendation_name"
                        type="button"
                        onClick={() => onOpenProduct(product)}
                      >
                        {product.name}
                      </button>
                    </h4>
                    <strong>{formatPrice(product.price)}</strong>
                    <button
                      className="cart_recommendation_add"
                      type="button"
                      onClick={() => onAddItem(product)}
                    >
                      Add
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>

        {items.length > 0 && (
          <footer className="cart_drawer_footer">
            <div className="cart_subtotal">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <p>Shipping and taxes calculated at checkout.</p>
            <button
              className="cart_checkout"
              type="button"
              onClick={() => setIsCheckoutOpen(true)}
            >
              Continue to checkout · {formatPrice(subtotal)}
            </button>
            <button className="cart_continue" type="button" onClick={onClose}>
              Continue shopping
            </button>
          </footer>
        )}
      </aside>

      {isCheckoutOpen && (
        <section
          className="checkout_sheet"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout_title"
        >
          <button
            className="checkout_close"
            type="button"
            aria-label="Close checkout form"
            onClick={() => setIsCheckoutOpen(false)}
          >
            <IoClose aria-hidden="true" />
          </button>

          <form className="checkout_form" onSubmit={handleCheckoutSubmit}>
            <div className="checkout_heading">
              <p>Delivery details</p>
              <h2 id="checkout_title">Where should we send your jewellery?</h2>
            </div>

            <div className="checkout_fields">
              <label className="checkout_field checkout_field_full">
                <span>Full name</span>
                <input
                  name="fullName"
                  value={checkoutDetails.fullName}
                  onChange={handleCheckoutChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </label>

              <label className="checkout_field">
                <span>Phone no.</span>
                <input
                  name="phone"
                  value={checkoutDetails.phone}
                  onChange={handleCheckoutChange}
                  placeholder="Enter phone number"
                  type="tel"
                  autoComplete="tel"
                  required
                />
              </label>

              <label className="checkout_field">
                <span>Email</span>
                <input
                  name="email"
                  value={checkoutDetails.email}
                  onChange={handleCheckoutChange}
                  placeholder="Enter email address"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="checkout_field">
                <span>Country</span>
                <input
                  name="country"
                  value={checkoutDetails.country}
                  autoComplete="country-name"
                  disabled
                />
              </label>

              <label className="checkout_field">
                <span>State</span>
                <select
                  name="state"
                  value={checkoutDetails.state}
                  onChange={handleCheckoutChange}
                  autoComplete="address-level1"
                  required
                >
                  <option value="" disabled>
                    Select state
                  </option>
                  {indianStates.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </label>

              <label className="checkout_field">
                <span>City</span>
                <select
                  name="city"
                  value={checkoutDetails.city}
                  onChange={handleCheckoutChange}
                  autoComplete="address-level2"
                  required
                >
                  <option value="" disabled>
                    Select city
                  </option>
                  {indianCities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </label>

              <label className="checkout_field">
                <span>Pin code</span>
                <input
                  name="pinCode"
                  value={checkoutDetails.pinCode}
                  onChange={handleCheckoutChange}
                  placeholder="Pin code"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  required
                />
              </label>

              <label className="checkout_field checkout_field_full">
                <span>Address</span>
                <textarea
                  name="address"
                  value={checkoutDetails.address}
                  onChange={handleCheckoutChange}
                  placeholder="House no., building, street, area"
                  autoComplete="street-address"
                  rows="3"
                  required
                />
              </label>
            </div>

            <button
              className="checkout_location"
              type="button"
              onClick={handleUseCurrentLocation}
            >
              <IoLocationOutline aria-hidden="true" />
              Use current location
            </button>
            {locationStatus && (
              <p className="checkout_location_status" role="status">
                {locationStatus}
              </p>
            )}

            <button className="checkout_submit" type="submit">
              Continue
            </button>
          </form>
        </section>
      )}
    </div>
  );
};

export default CartDrawer;
