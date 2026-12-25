import React from "react";
import "./Nav.scss";
import logo from "../../photos/Xlogo.png";
import facebookIcon from "../../photos/Xfb.png";
import { Link } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Psia moda" },
  { to: "/about", label: "O mnie" },
  { to: "/gallery", label: "Galeria" },
  { to: "/prices", label: "Cennik" },
  { to: "/contact", label: "Kontakt" },
];

function Nav() {
  return (
    <nav
      className="nav navbar navbar-expand-lg px-5"
      aria-label="Nawigacja główna"
    >
      <div className="nav__logo">
        <Link to="/" aria-label="Psia Moda – strona główna">
          <img
            className="logo"
            src={logo}
            alt="Psia Moda – salon groomerski we Wrześni"
            width="440"
            height="440"
          />
        </Link>
      </div>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Otwórz lub zamknij menu"
      >
        <span className="nav__icon"></span>
        <span className="nav__icon"></span>
        <span className="nav__icon"></span>
      </button>
      <div
        className="justify-content-end collapse navbar-collapse"
        id="navbarSupportedContent"
      >
        <ul className="nav__list navbar-nav">
          {navLinks.map((link) => (
            <li className="nav-item" key={link.to}>
              <Link to={link.to} className="nav__links p-5">
                {link.label}
              </Link>
            </li>
          ))}
          <li className="nav-item">
            <a href="tel:+48509154144" className="nav__links p-5">
              +48 509 154 144
            </a>
          </li>
          <li className="nav-item p-3">
            <a
              className="fa"
              href="https://www.facebook.com/psi.fryzjer.salon"
              aria-label="Psia Moda na Facebooku"
            >
              <img className="fa" src={facebookIcon} alt="" width="512" height="512" />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Nav;
