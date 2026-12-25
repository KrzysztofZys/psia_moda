import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from "react-responsive-carousel";

export default () => (
  <Carousel autoPlay infiniteLoop showStatus={false} showThumbs={false}>
    <div>
      <img
        src={new URL("../../photos/Xcarousel2.jpg", import.meta.url).href}
        alt="Dog1"
      />
    </div>
    <div>
      <img
        src={new URL("../../photos/Xcarousel1.jpg", import.meta.url).href}
        alt="Dog2"
      />
    </div>
    <div>
      <img
        src={new URL("../../photos/Xcarousel3.jpg", import.meta.url).href}
        alt="Dog3"
      />
    </div>
  </Carousel>
);
