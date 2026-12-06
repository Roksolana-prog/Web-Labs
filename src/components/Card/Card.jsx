import React from "react";
import { useNavigate } from "react-router-dom";
import PrimaryButton from "../UI/PrimaryButton";
import "./Card.css";

const Card = ({ id, title, description, image, price }) => {
  const navigate = useNavigate();

  return (
    <div className="card-item">
      <div className="card-item__img-box">
        <img src={image} alt={title} className="card-item__img" />
      </div>
      <h3 className="card-item__title">{title}</h3>
      <p className="card-item__desc">{description}</p>
      {price && <p className="card-item__price">${price}</p>}
      <div className="card-item__btn-box">
        <PrimaryButton onClick={() => navigate(`/item/${id}`)}>
          View more
        </PrimaryButton>
      </div>
    </div>
  );
};

export default Card;
