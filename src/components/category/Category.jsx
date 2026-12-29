import React from "react";
import "./Category.scss";
import necklaceImage from "../../assets/hero/img2.webp";
import braceletImage from "../../assets/hero/img3.webp";
import ringImage from "../../assets/hero/img1.jpg";
import Indicator from "../indicator/Indicator";

const categories = [
  { name: "Necklace Sets", image: necklaceImage, position: "24% center" },
  { name: "Earrings", image: necklaceImage, position: "18% center" },
  { name: "Bangles", image: braceletImage, position: "center" },
  { name: "Bracelets", image: braceletImage, position: "center" },
  { name: "Rings", image: ringImage, position: "70% center" },
  { name: "Pendant Sets", image: necklaceImage, position: "24% center" },
];

const Category = ({ onSelectCategory }) => {
  return (
    <section className="parent category_parent" aria-label="Shop by category">
      <Indicator title="Shop By Category" />
      <div className="cont category_cont">
        {categories.map((category) => (
          <button
            className="category_item"
            key={category.name}
            type="button"
            onClick={() => onSelectCategory(category.name)}
          >
            <div className="category_image_wrap">
              <img
                src={category.image}
                alt=""
                style={{ objectPosition: category.position }}
              />
            </div>
            <span className="category_name">{category.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default Category;
