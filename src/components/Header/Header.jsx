import React from "react";
import { NavLink, Link } from "react-router-dom";
import Logo from "../Logo";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo-link">
          <div className="header__logo-box">
            <Logo />
          </div>
        </Link>
        <nav className="header__nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/catalog"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Catalog
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Cart
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
