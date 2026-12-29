import React from "react";
import "./Culture.scss";
import necklaceImage from "../../assets/hero/img2.webp";
import braceletImage from "../../assets/hero/img3.webp";
import ringImage from "../../assets/hero/img1.jpg";
import Indicator from "../indicator/Indicator";

const collections = [
  {
    title: "HYDRABADI COLLECTION",

    image: necklaceImage,
    position: "24% center",
  },
  {
    title: "RAJWADI COLLECTION",
    image: ringImage,
    position: "65% center",
  },
  {
    title: "MAHARASHTRIAN COLLECTION",
    image: braceletImage,
    position: "center",
  },
  {
    title: "JOTHPURI COLLECTION",
    image: ringImage,
    position: "18% center",
  },
];

const Culture = () => {
  return (
    <>

      <section className="parent culture_parent" aria-label="Shop by culture">


      <Indicator title="Shop By Culture" />


        <div className="cont culture_cont">
          {collections.map((collection) => (
            <article className="culture_card" key={collection.title}>
              <img
                className="culture_image"
                src={collection.image}
                alt=""
                style={{ objectPosition: collection.position }}
              />
              <div className="culture_overlay" />
              <div className="culture_content">
                <h3>{collection.title}</h3>
                <a
                  href="#shop"
                  aria-label={`Shop ${collection.title.toLowerCase()}`}
                >
                  Explore <span aria-hidden="true">›</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export default Culture;
