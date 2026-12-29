import React from "react";
import "./HeroSection.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import img1 from "../../assets/hero/img1.jpg";
import img2 from "../../assets/hero/img2.webp";
import img3 from "../../assets/hero/img3.webp";

const HeroSection = () => {
  return (
    <section className="parent hero_parent" aria-label="Featured jewellery">
      <Swiper
        className="hero_swiper"
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView={1}
        loop
        grabCursor
        speed={700}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation
        pagination={{ clickable: true }}
      >
        <SwiperSlide className="hero_slide">
          <img src={img1} alt="Featured jewellery collection" />
        </SwiperSlide>
        <SwiperSlide className="hero_slide">
          <img src={img2} alt="Featured jewellery collection" />
        </SwiperSlide>
        <SwiperSlide className="hero_slide">
          <img src={img3} alt="Featured jewellery collection" />
        </SwiperSlide>
      </Swiper>
    </section>
  );
};

export default HeroSection;
