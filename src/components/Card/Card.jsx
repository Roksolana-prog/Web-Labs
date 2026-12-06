import React from "react";
import "./Card.css";

const Card = ({ title, description, image }) => {
  return (
    <div className="card-item">
      <div className="card-item__img-box">
        <img src={image} alt={title} className="card-item__img" />
      </div>
      <h3 className="card-item__title">{title}</h3>
      <p className="card-item__desc">{description}</p>
    </div>
  );
};

export default Card;
