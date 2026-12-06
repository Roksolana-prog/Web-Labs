import React from "react";
import "./Loader.css";

const Loader = () => {
  return (
    <div className="loader-wrapper">
      <div className="spinner"></div>
      <p>Завантаження товарів...</p>
    </div>
  );
};

export default Loader;
