import React from "react";
import "./_gallery.scss";
import Head from "../../Components/Head/Head";
import { Link } from "react-router-dom";
import headImage from "../../photos/Xheadgallery.webp";
import gallery1 from "../../photos/Galeria/webp/1.webp";
import gallery2 from "../../photos/Galeria/webp/2.webp";
import gallery3 from "../../photos/Galeria/webp/3.webp";
import gallery4 from "../../photos/Galeria/webp/4.webp";
import gallery5 from "../../photos/Galeria/webp/5.webp";
import gallery6 from "../../photos/Galeria/webp/6.webp";
import gallery7 from "../../photos/Galeria/webp/7.webp";
import gallery8 from "../../photos/Galeria/webp/8.webp";
import gallery9 from "../../photos/Galeria/webp/9.webp";

const galleryItems = [
  {
    src: gallery1,
    alt: "Pies z brodą po strzyżeniu groomerskim w Psiej Modzie",
  },
  {
    src: gallery2,
    alt: "Czarno-biały pies po pielęgnacji groomerskiej",
  },
  {
    src: gallery3,
    alt: "Mały pies w bordowym ubranku po strzyżeniu",
  },
  {
    src: gallery4,
    alt: "Yorkshire terrier w muszce po wizycie u groomera",
  },
  {
    src: gallery5,
    alt: "Brązowy pies po strzyżeniu groomerskim",
  },
  {
    src: gallery6,
    alt: "Mały pies z różową kokardą po pielęgnacji",
  },
  {
    src: gallery7,
    alt: "Biały pies po kąpieli i strzyżeniu",
  },
  {
    src: gallery8,
    alt: "Biały terier po pielęgnacji groomerskiej",
  },
  {
    src: gallery9,
    alt: "Mały pies po strzyżeniu w salonie Psia Moda",
  },
];

function Gallery() {
  return (
    <div className="App">
      <Head
        name="Galeria"
        src={headImage}
        alt="Pies po pielęgnacji w salonie groomerskim Psia Moda"
      ></Head>
      <div className="container">
        <div className="row justify-content-center p-5 mt-5">
          <div className="tittle p-5">
            <p className="tittle--upper mb-3">Zdjęcia</p>
            <h1 className="tittle--lower">
              Stylizacje piesków w psiej modzie
            </h1>
          </div>
        </div>

        {[0, 3, 6].map((startIndex) => (
          <div
            className="row justify-content-center py-3 px-1"
            key={startIndex}
          >
            {galleryItems
              .slice(startIndex, startIndex + 3)
              .map((item) => (
                <div className="gallery__box" key={item.src}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="gallery__element"
                    width="960"
                    height="960"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
          </div>
        ))}

        <div className="row justify-content-center my-5 py-5">
          <div className="col-12 text-center px-3">
            <Link
              to="/contact"
              className="button-def button-def--animated button-def--dark"
            >
              Umów się na wizytę
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Gallery;
