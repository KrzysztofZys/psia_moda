import React from "react";
import "./_prices.scss";
import Head from "../../Components/Head/Head";
import { Link } from "react-router-dom";
import { formatPrice, priceGroups } from "../../data/prices";
import headImage from "../../photos/Xheadprices.webp";
import pricesPhoto from "../../photos/Xprices.png";

function Prices() {
  return (
    <div className="App">
      <Head
        name="Cennik"
        src={headImage}
        alt="Pies podczas pielęgnacji w salonie Psia Moda"
      ></Head>
      <div className="container">
        <div className="row justify-content-center p-5 mt-5">
          <div className="tittle p-5">
            <p className="tittle--upper mb-3">Oferta</p>
            <h1 className="tittle--lower">Pakiety w psiej modzie</h1>
          </div>
        </div>
      </div>
      <div className="container prices-page">
        <div className="row justify-content-center">
          <div className="col-lg">
            <img
              src={pricesPhoto}
              alt="Biały pies po kąpieli i pielęgnacji groomerskiej"
              className="combo-box__photo"
              width="398"
              height="568"
              decoding="async"
            />
          </div>
          <div className="col-lg combo-box">
            <h2 className="combo-box__header">Pakiet &nbsp;Czyścioszka</h2>
            <ul className="combo-box__list">
              <li className="combo-box__element">Kąpanie</li>
              <li className="combo-box__element">Rozczesywanie</li>
              <li className="combo-box__element">Suszenie</li>
              <li className="combo-box__element">Wyciąganie kleszczy</li>
              <li className="combo-box__element">Obcinanie pazurków</li>
              <li className="combo-box__element">Kosmetyka uszu</li>
            </ul>
          </div>
          <div className="col-lg combo-box">
            <h2 className="combo-box__header">Pakiet Pupila</h2>
            <ul className="combo-box__list">
              <li className="combo-box__element">Kąpanie</li>
              <li className="combo-box__element">Rozczesywanie</li>
              <li className="combo-box__element">Suszenie</li>
              <li className="combo-box__element">Trymowanie</li>
              <li className="combo-box__element">Strzyżenie</li>
              <li className="combo-box__element">Stylizacja</li>
              <li className="combo-box__element">Wyciąganie kleszczy</li>
              <li className="combo-box__element">Obcinanie pazurków</li>
              <li className="combo-box__element">Kosmetyka uszu</li>
            </ul>
          </div>
        </div>
        <div className="row prices">
          {priceGroups.map((group) => (
            <div className="col-lg p-4" key={group.id}>
              <h2 className="prices__tittle prices__tittle--main">
                {group.title}
              </h2>
              <p className="prices__tittle prices__tittle--sub">
                {group.examples}
              </p>
              <table className="prices__table">
                <caption className="visually-hidden">
                  Cennik usług dla grupy: {group.title}
                </caption>
                <thead className="visually-hidden">
                  <tr>
                    <th scope="col">Usługa</th>
                    <th scope="col">Cena</th>
                  </tr>
                </thead>
                <tbody>
                  {group.items.map((item) => (
                    <tr key={item.name}>
                      <th scope="row" className="prices__text">
                        {item.name}
                      </th>
                      <td className="prices__text prices__price">
                        {formatPrice(item.price)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
        <p className="prices__text my-4">
          * Podane ceny są orientacyjne i różnią się w zależności od stanu
          sierści pupila
        </p>
        <div className="row justify-content-center py-5 mb-5">
          <div className="col-12 text-center px-3">
            <Link
              to="/contact"
              className="button-def button-def--animated button-def--dark"
            >
              Zadzwoń i umów się na wizytę
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Prices;
