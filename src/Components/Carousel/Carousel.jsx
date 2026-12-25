import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import carousel1 from "../../photos/Xcarousel1.webp";
import carousel2 from "../../photos/Xcarousel2.webp";
import carousel3 from "../../photos/Xcarousel3.webp";

const slides = [
  {
    src: carousel2,
    alt: "Pies odpoczywający po pielęgnacji w salonie Psia Moda",
    width: 1920,
    height: 800,
  },
  {
    src: carousel1,
    alt: "Pies po kąpieli i strzyżeniu w salonie groomerskim Psia Moda",
    width: 1920,
    height: 800,
  },
  {
    src: carousel3,
    alt: "Zadowolony pies po wizycie u groomera we Wrześni",
    width: 2400,
    height: 1000,
  },
];

export default function ImageCarousel() {
  return (
    <Carousel autoPlay infiniteLoop showStatus={false} showThumbs={false}>
      {slides.map((slide) => (
        <div key={slide.src}>
          <img
            src={slide.src}
            alt={slide.alt}
            width={slide.width}
            height={slide.height}
            decoding="async"
          />
        </div>
      ))}
    </Carousel>
  );
}
