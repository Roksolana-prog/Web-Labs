import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import PrimaryButton from "../components/UI/PrimaryButton";
import "./ItemPage.css";

const ItemPage = ({ sneakers }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = sneakers.find((s) => s.id === parseInt(id, 10));

  if (!item) {
    return (
      <div className="item-not-found">
        <h2>Товар не знайдено</h2>
        <PrimaryButton onClick={() => navigate("/catalog")}>
          Повернутися до каталогу
        </PrimaryButton>
      </div>
    );
  }

  return (
    <div className="item-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className="item-container">
        <div className="item-gallery">
          <img
            src={item.image}
            alt={item.title}
            className="item-gallery__img"
          />
        </div>

        <div className="item-details">
          <span className="item-brand">{item.brand}</span>
          <h1 className="item-title">{item.title}</h1>
          <p className="item-price">${item.price}</p>

          <div className="item-specs">
            <div className="spec-row">
              <span className="spec-label">Колір:</span>
              <span className="spec-value">{item.color}</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Розмір (EU):</span>
              <span className="spec-value">{item.size}</span>
            </div>
          </div>

          <div className="item-desc-block">
            <h3>Опис моделі:</h3>
            <p>{item.fullDescription}</p>
          </div>

          <div className="item-actions">
            <PrimaryButton
              onClick={() => alert(`Кросівки ${item.title} додано до кошика!`)}
            >
              Додати в кошик
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemPage;
