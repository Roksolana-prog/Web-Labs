import React from "react";
import Logo from "../Logo";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__branding">
            <h4>Branding stuff</h4>
            <p>
              Офіційний онлайн-магазин автентичного взуття від світових брендів
              з швидкою доставкою.
            </p>
          </div>
          <div className="footer__logo-center">
            <div className="footer__logo-box">
              <Logo />
            </div>
          </div>
          <div className="footer__socials">
            <span className="social-icon">fb</span>
            <span className="social-icon">tw</span>
            <span className="social-icon">in</span>
            <span className="social-icon">g+</span>
          </div>
        </div>
        <div className="footer__divider"></div>
        <div className="footer__bottom">
          <p>2026 Sneaker Store © Copyright all rights reserved, bla bla</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
