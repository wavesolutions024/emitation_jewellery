import React from "react";
import "./Banner.scss";
import jewelleryImage from "../../assets/hero/img2.webp";

const Banner = () => {
  return (
    <section className="parent banner_parent" aria-label="Collections">
      <div className="cont banner_cont">
        <article className="banner_card">
          <img
            className="banner_image"
            src={jewelleryImage}
            alt="Modern jewellery collection"
          />
          <div className="banner_content">
            <p className="banner_eyebrow">NEW COLLECTION</p>
            <h3>
              Modern Glamour
              <span>Collection</span>
            </h3>
            <p className="banner_description">
              Timeless jewellery crafted to add elegance to every occasion.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Banner;