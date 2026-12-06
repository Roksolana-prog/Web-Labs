import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/actions";
import PrimaryButton from "../UI/PrimaryButton";
import "./Card.css";

const Card = ({
  id,
  title,
  brand,
  description,
  image,
  price,
  size,
  sizes = [40, 41, 42, 43, 44],
  color,
  colors = [],
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const availableSizes = sizes?.length
    ? sizes
    : size
      ? [size]
      : [40, 41, 42, 43, 44];
  const availableColors = colors?.length
    ? colors
    : color
      ? [color]
      : ["Black/White"];

  const [selectedSize, setSelectedSize] = useState(availableSizes[0]);
  const [selectedColor, setSelectedColor] = useState(availableColors[0]);
  const [justAdded, setJustAdded] = useState(false);

  const handleViewMore = () => {
    navigate(`/item/${id}`, {
      state: { selectedSize, selectedColor },
    });
  };

  const handleQuickAdd = () => {
    const productData = { id, title, brand, description, image, price, color };
    dispatch(addToCart(productData, selectedSize, selectedColor));
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <div className="card-item">
      <div className="card-item__img-box">
        <img src={image} alt={title} className="card-item__img" />
      </div>

      <h3 className="card-item__title">{title}</h3>
      <p className="card-item__desc">{description}</p>
      {price && <p className="card-item__price">${price}</p>}

      <div className="card-item__variations">
        <label>
          <span>Розмір:</span>
          <select
            value={selectedSize}
            onChange={(e) => setSelectedSize(Number(e.target.value))}
          >
            {availableSizes.map((sz) => (
              <option key={sz} value={sz}>
                EU {sz}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Колір:</span>
          <select
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
          >
            {availableColors.map((clr) => (
              <option key={clr} value={clr}>
                {clr}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="card-item__btn-box">
        <PrimaryButton onClick={handleViewMore}>View more</PrimaryButton>
        <PrimaryButton onClick={handleQuickAdd}>
          {justAdded ? "Added ✓" : "To cart"}
        </PrimaryButton>
      </div>
    </div>
  );
};

export default Card;
