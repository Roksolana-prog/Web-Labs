import React, { useState, useEffect } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import { fetchSneakers } from "../api/sneakersApi";
import CardList from "../components/CardList/CardList";
import PrimaryButton from "../components/UI/PrimaryButton";
import Loader from "../components/UI/Loader";

const Home = () => {
  const [sneakers, setSneakers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showMoreInfo, setShowMoreInfo] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        setIsLoading(true);
        const data = await fetchSneakers();
        setSneakers(data.slice(0, 3)); // Показуємо топ-3 на головній
      } catch (error) {
        console.error("Помилка завантаження товарів:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadFeatured();
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Знайди свою ідеальну пару в KickZone</h1>
        <p>Оригінальні кросівки світових брендів з доставкою по всій Україні</p>
        <div className="hero-actions">
          <PrimaryButton onClick={() => navigate("/catalog")}>
            Перейти до каталогу
          </PrimaryButton>
          <PrimaryButton onClick={() => setShowMoreInfo(!showMoreInfo)}>
            {showMoreInfo ? "Сховати деталі" : "View more info"}
          </PrimaryButton>
        </div>

        {showMoreInfo && (
          <div className="home-extra-content">
            <h3>Чому обирають KickZone?</h3>
            <p>
              Ми гарантуємо 100% автентичність кожної пари кросівок, швидку
              відправку в день замовлення та безкоштовний обмін розміру.
            </p>
          </div>
        )}
      </section>

      <section className="featured-section">
        <h2>Популярні моделі</h2>
        {isLoading ? <Loader /> : <CardList sneakers={sneakers} />}
      </section>
    </div>
  );
};

export default Home;
