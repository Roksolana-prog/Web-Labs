import React, { useState, useEffect } from "react";
import "./Catalog.css";
import { useParams, useNavigate } from "react-router-dom";
import { fetchSneakerById } from "../api/sneakersApi";
import PrimaryButton from "../components/UI/PrimaryButton";
import Loader from "../components/UI/Loader";

const ItemPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadItem = async () => {
      try {
        setIsLoading(true);
        const data = await fetchSneakerById(id);
        setItem(data);
      } catch (error) {
        console.error("Товар не знайдено:", error);
        setItem(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadItem();
  }, [id]);

  if (isLoading) {
    return <Loader />;
  }

  if (!item) {
    return (
      <div
        className="item-not-found"
        style={{ textAlign: "center", padding: "50px" }}
      >
        <h2>Товар не знайдено</h2>
        <PrimaryButton onClick={() => navigate("/catalog")}>
          Повернутися до каталогу
        </PrimaryButton>
      </div>
    );
  }

  return (
    <div className="item-page">
      <div className="item-image-container">
        <img src={item.image} alt={item.title} className="item-detail-img" />
      </div>
      <div className="item-info">
        <h1>{item.title}</h1>
        <p className="item-price">{item.price} грн</p>
        <p className="item-description">{item.description}</p>
        <div className="item-specs">
          <p>
            <strong>Бренд:</strong> {item.brand}
          </p>
          <p>
            <strong>Розмір:</strong> {item.size}
          </p>
          <p>
            <strong>Колір:</strong> {item.color}
          </p>
        </div>
        <div className="item-actions">
          <PrimaryButton onClick={() => alert("Товар додано в кошик!")}>
            Додати в кошик
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate(-1)}>Назад</PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default ItemPage;
