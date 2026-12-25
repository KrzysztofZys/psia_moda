import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="container">
      <div className="row justify-content-center text-center py-5 my-5">
        <div className="col-lg-8 py-5">
          <p className="tittle--upper mb-3">Błąd 404</p>
          <h1 className="tittle--lower mb-4">Nie znaleziono strony</h1>
          <p className="about__text mb-5">
            Strona, której szukasz, nie istnieje lub została przeniesiona.
            Wróć na stronę główną albo skontaktuj się z nami, aby umówić
            wizytę.
          </p>
          <Link
            to="/"
            className="button-def button-def--dark button-def--animated"
          >
            Wróć na stronę główną
          </Link>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
