import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchSneakerById } from "../api/sneakersApi";
import { addToCart } from "../redux/actions";
import Loader from "../components/UI/Loader";
import "./ItemPage.css";

const ItemPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [sneaker, setSneaker] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVariation, setSelectedVariation] = useState(42);
  const [selectedColor, setSelectedColor] = useState("White/Black");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const loadItem = async () => {
      try {
        setIsLoading(true);
        const data = await fetchSneakerById(id);
        setSneaker(data);

        if (data?.sizes?.length) {
          setSelectedVariation(data.sizes[0]);
        } else if (data?.size) {
          setSelectedVariation(data.size);
        }

        if (data?.colors?.length) {
          setSelectedColor(data.colors[0]);
        } else if (data?.color) {
          setSelectedColor(data.color);
        }
      } catch (err) {
        console.error("Помилка завантаження товару:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadItem();
  }, [id]);

  const handleAdd = () => {
    if (!sneaker) return;
    dispatch(addToCart(sneaker, selectedVariation, selectedColor));
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  if (isLoading) return <Loader />;
  if (!sneaker)
    return (
      <div className="item-page">
        <h2>Товар не знайдено</h2>
      </div>
    );

  const sizesList = sneaker.sizes || [40, 41, 42, 43, 44];
  const colorsList =
    sneaker.colors || (sneaker.color ? [sneaker.color] : ["Black", "White"]);

  return (
    <div className="item-page">
      <div className="item-container">
        <div className="item-image-box">
          <img src={sneaker.image} alt={sneaker.title} />
        </div>

        <div className="item-details">
          <span className="item-brand">{sneaker.brand}</span>
          <h1>{sneaker.title}</h1>
          <p className="item-description">{sneaker.description}</p>

          <div className="item-variations">
            <label htmlFor="variation-select">
              <strong>Розмір (варіація):</strong>
            </label>
            <select
              id="variation-select"
              value={selectedVariation}
              onChange={(e) => setSelectedVariation(Number(e.target.value))}
            >
              {sizesList.map((sz) => (
                <option key={sz} value={sz}>
                  EU {sz}
                </option>
              ))}
            </select>
          </div>

          <div className="item-variations">
            <label htmlFor="color-select">
              <strong>Колір (варіація):</strong>
            </label>
            <select
              id="color-select"
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
            >
              {colorsList.map((clr) => (
                <option key={clr} value={clr}>
                  {clr}
                </option>
              ))}
            </select>
          </div>

          <div className="item-price">${sneaker.price}</div>

          <div className="item-actions">
            <button type="button" onClick={() => navigate(-1)}>
              Go back
            </button>
            <button type="button" onClick={handleAdd}>
              {added ? "Added ✓" : "Add to cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemPage;
