import React from "react";
import { Link } from "react-router-dom";
import logo from "../../photos/Xlogo.png";
import "./Head.scss";

class Head extends React.Component {
  render() {
    return (
      <div className="container-fluid">
        <div className="row head__over">
          <img
            src={this.props.src}
            alt={this.props.alt || ""}
            className="head__photo"
          />
          <img
            src={logo}
            alt="Psia Moda – salon groomerski we Wrześni"
            className="head__logo"
            width="440"
            height="440"
          />
          <div className="head">
            <p className="head__tittle">{this.props.name}</p>
            <nav className="head__navigation" aria-label="Okruszki">
              <Link to="/" className="head__link">
                Strona główna
              </Link>{" "}
              <span aria-hidden="true">-</span>{" "}
              <span aria-current="page">{this.props.name}</span>
            </nav>
          </div>
        </div>
      </div>
    );
  }
}

export default Head;
