import React from "react";
import Logo from "../Logo";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo-box">
          <Logo />
        </div>
        <nav className="header__nav">
          <a href="#home" className="nav-link active">
            Home
          </a>
          <a href="#catalog" className="nav-link">
            Catalog
          </a>
          <a href="#cart" className="nav-link">
            Cart
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
