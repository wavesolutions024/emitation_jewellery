import React, { useEffect, useState } from "react";
import { IoClose, IoPlay, IoVideocamOutline } from "react-icons/io5";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "./Reel.scss";
import "swiper/css";
import "swiper/css/navigation";
import necklaceImage from "../../assets/hero/img2.webp";
import braceletImage from "../../assets/hero/img3.webp";
import ringImage from "../../assets/hero/img1.jpg";
import Indicator from "../indicator/Indicator";

const reels = [
  {
    id: "necklace-style",
    image: necklaceImage,
    alt: "Model wearing traditional jewellery",
    position: "23% center",
  },
  {
    id: "bracelet-detail",
    image: braceletImage,
    alt: "Gold bracelet on ivory fabric",
    position: "center",
  },
  {
    id: "ring-detail",
    image: ringImage,
    alt: "Close-up of gold jewellery",
    position: "70% center",
  },
  {
    id: "jewellery-look",
    image: necklaceImage,
    alt: "Traditional jewellery styling",
    position: "18% center",
  },
  {
    id: "bracelet-look",
    image: braceletImage,
    alt: "Jewellery on soft fabric",
    position: "center",
  },
];

const Reel = () => {
  const [activeReel, setActiveReel] = useState(null);

  useEffect(() => {
    if (!activeReel) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveReel(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeReel]);

  const openReel = (reel) => {
    setActiveReel({
      ...reel,
      video:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    });
  };

  return (
    <>
      <section className="parent reel_parent" aria-label="Jewellery reels">
        <Indicator title="Reel Sections" />

        <div className="cont reel_cont">
          <Swiper
            className="reel_swiper"
            modules={[Navigation]}
            navigation
            grabCursor
            spaceBetween={16}
            slidesPerView={1.2}
            breakpoints={{
              520: { slidesPerView: 2 },
              760: { slidesPerView: 3 },
              1000: { slidesPerView: 4 },
              1300: { slidesPerView: 5 },
            }}
          >
            {reels.map((reel) => (
              <SwiperSlide key={reel.id}>
                <button
                  className="reel_card"
                  type="button"
                  aria-label={`Play reel: ${reel.alt}`}
                  onClick={() => openReel(reel)}
                >
                  <img
                    className="reel_image"
                    src={reel.image}
                    alt=""
                    style={{ objectPosition: reel.position }}
                  />
                  <span className="reel_icon" aria-hidden="true">
                    <IoVideocamOutline />
                  </span>
                  <span className="reel_play_icon" aria-hidden="true">
                    <IoPlay />
                  </span>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
      {activeReel && (
        <div className="reel_lightbox">
          <button
            className="reel_lightbox_backdrop"
            type="button"
            aria-label="Close reel"
            onClick={() => setActiveReel(null)}
          />
          <div
            className="reel_lightbox_content"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeReel.alt} reel`}
          >
            <button
              className="reel_lightbox_close"
              type="button"
              aria-label="Close reel"
              onClick={() => setActiveReel(null)}
            >
              <IoClose aria-hidden="true" />
            </button>
            <video
              key={activeReel.id}
              className="reel_lightbox_video"
              controls
              autoPlay
              playsInline
              poster={activeReel.image}
            >
              <source src={activeReel.video} type="video/mp4" />
              Your browser does not support embedded videos.
            </video>
          </div>
        </div>
      )}
    </>
  );
};

export default Reel;
