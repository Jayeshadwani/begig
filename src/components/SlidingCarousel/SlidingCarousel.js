import React, { useState, useEffect } from "react";
import styles from "./SlidingCarousel.module.css";
import c1 from "../../svg/c1.svg";
import r1 from "../../svg/r1.svg";
import r2 from "../../svg/r2.svg";
import l1 from "../../svg/l1.svg";
import l2 from "../../svg/l2.svg";

const carouselData = [
  { id: 1, imgAlt: "Confidence", img: l2 },
  { id: 2, imgAlt: "Community", img: l1 },
  { id: 3, imgAlt: "Clarity", img: c1 },
  { id: 4, imgAlt: "Community", img: r1 },
  { id: 5, imgAlt: "Confidence", img: r2 },
];

const Card = ({ data, index, activeIndex, img, imgAlt }) => {
  const offset = index - activeIndex;

  let transformStyle = "";
  let zIndex = 0;

  const centerCardClass = offset === 0 ? styles.centerCard : "";

  if (offset === 0) {
    // Center Card (C1)
    transformStyle = "translateY(50px) rotateY(0deg)";
    zIndex = 5;
  } else if (offset === -1) {
    // L1
    transformStyle =
      "translateX(-113%) scale(0.9) rotateY(25deg) translateY(0)";
    zIndex = 4;
  } else if (offset === 1) {
    // R1
    transformStyle =
      "translateX(113%) scale(0.9) rotateY(-25deg) translateY(0)";
    zIndex = 4;
  } else if (offset === -2) {
    // L2
    transformStyle =
      "translateX(-205%) scale(0.9) rotateY(45deg) translateY(0)";
    zIndex = 3;
  } else if (offset === 2) {
    // R2
    transformStyle =
      "translateX(205%) scale(0.9) rotateY(-45deg) translateY(0)";
    zIndex = 3;
  } else {
    // Cards out of view
    transformStyle = "translateX(0) scale(0) rotateY(0deg)";
    zIndex = 1;
  }

  return (
    <div
      className={`${styles.card} ${centerCardClass}`}
      style={{
        transform: transformStyle,
        zIndex: zIndex,
      }}
    >
      <div className={styles.contentWrapper}>
        <div className={styles.imagePlaceholder}>
          <img src={img.src} alt={imgAlt} />
        </div>
      </div>
    </div>
  );
};

const SlidingCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(2);

  const handleDotClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className={styles.carouselContainer}>
      <div className={styles.carouselTrack}>
        {carouselData.map((item, index) => (
          <Card
            key={item.id}
            data={item}
            index={index}
            activeIndex={activeIndex}
            img={item.img}
            imgAlt={item.imgAlt}
          />
        ))}
      </div>

      <div className={styles.dotsContainer}>
        {carouselData.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${
              index === activeIndex ? styles.activeDot : ""
            }`}
            onClick={() => handleDotClick(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default SlidingCarousel;
