import React from "react";
import {
  FaApplePay,
  FaCcAmex,
  FaCcMastercard,
  FaCcVisa,
  FaPaypal,
} from "react-icons/fa";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaTiktok,
} from "react-icons/fa6";
import "./Footer.scss";
import logo from "../../assets/Logo.png";

const footerGroups = [
  {
    title: "Shop",
    links: [
      "All Jewellery",
      "Necklaces",
      "Earrings",
      "Rings",
      "Bracelets",
      "Anklets",
    ],
  },
  {
    title: "Customer Care",
    links: [
      "FAQs",
      "Shipping & Delivery",
      "Returns & Exchanges",
      "Size Guide",
      "Contact Us",
    ],
  },
  {
    title: "About",
    links: ["Our Story", "Sustainability", "Careers", "Blog"],
  },
  {
    title: "Help",
    links: [
      "Track Your Order",
      "Payment Methods",
      "Gift Cards",
      "Terms & Conditions",
      "Privacy Policy",
    ],
  },
];

const socialLinks = [
  { label: "Instagram", Icon: FaInstagram },
  { label: "Facebook", Icon: FaFacebookF },
  { label: "Pinterest", Icon: FaPinterestP },
  { label: "TikTok", Icon: FaTiktok },
];

const paymentMethods = [
  { label: "Visa", Icon: FaCcVisa, className: "footer_payment_visa" },
  {
    label: "Mastercard",
    Icon: FaCcMastercard,
    className: "footer_payment_mastercard",
  },
  { label: "American Express", Icon: FaCcAmex, className: "footer_payment_amex" },
  { label: "PayPal", Icon: FaPaypal, className: "footer_payment_paypal" },
  { label: "Apple Pay", Icon: FaApplePay, className: "footer_payment_apple" },
];

const Footer = () => {
  return (
    <footer className="parent footer_parent" id="footer">
      <div className="cont footer_cont">
        <div className="footer_main">
          <div className="footer_brand">
            <img
              className="footer_logo"
              src={logo}
              alt="Emitation Jewellery"
            />
            <p className="footer_tagline">
              Modern jewellery with timeless beauty. Made to shine.
            </p>
            <div className="footer_socials" aria-label="Social media">
              {socialLinks.map(({ label, Icon }) => (
                <a href="#footer" aria-label={label} key={label}>
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {footerGroups.map((group) => (
            <nav
              className="footer_group"
              aria-label={group.title}
              key={group.title}
            >
              <h3>{group.title}</h3>
              <ul>
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#footer">{link}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer_bottom">
          <p className="footer_copyright">
            © {new Date().getFullYear()} Emitaion Jewellery. All rights reserved.
          </p>
          <div className="footer_payments" aria-label="Accepted payment methods">
            {paymentMethods.map(({ label, Icon, className }) => (
              <span className={className} aria-label={label} key={label}>
                <Icon aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;