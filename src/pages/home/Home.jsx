import React from "react";
import "./Home.scss";
import HeroSection from "../../components/hero/HeroSection";
import NewArrival from "../../components/new-arrival/NewArrival";
import Category from "../../components/category/Category";
import Reel from "../../components/reel/Reel";
import Culture from "../../components/culture/Culture";
import BeforeFooter from "../../components/before-footer/BeforeFooter";
import Banner from "../../components/banner/Banner";
const Home = ({ onAddToCart, onNavigateToCollection, onOpenProduct }) => {
  return (
    <div>
      <div className="parent parent_strip">
        <div className="cont cont_strip">
          <p>
            Discover A beautifully detailed braceletspremium imitation jewellery, elegant traditional designs,
            trendy accessories, and timeless styles at affordable prices.
            
          </p>
        </div>
      </div>
      <HeroSection />

      <NewArrival
        onAddToCart={onAddToCart}
        onNavigateToCollection={onNavigateToCollection}
        onOpenProduct={onOpenProduct}
      />

      <Culture />

      <Category onSelectCategory={onNavigateToCollection} />

      <Reel />

      <Banner />
      <BeforeFooter />
    </div>
  );
};

export default Home;
