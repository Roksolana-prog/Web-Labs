import React, { useState, useEffect } from "react";
import { fetchSneakers } from "../api/sneakersApi";
import CardList from "../components/CardList/CardList";
import Select from "../components/UI/Select";
import Loader from "../components/UI/Loader";
import "./Catalog.css";

const Catalog = () => {
  const [sneakers, setSneakers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    const timer = setTimeout(() => {
      const loadSneakers = async () => {
        try {
          setIsLoading(true);
          const params = {};
          if (selectedBrand !== "all") params.brand = selectedBrand;
          if (sortBy !== "default") params.sort = sortBy;
          if (searchTerm.trim() !== "") params.search = searchTerm.trim();

          const data = await fetchSneakers(params);
          setSneakers(data);
        } catch (error) {
          console.error("Помилка при отриманні каталогу:", error);
        } finally {
          setIsLoading(false);
        }
      };

      loadSneakers();
    }, 250);

    return () => clearTimeout(timer);
  }, [selectedBrand, sortBy, searchTerm]);

  return (
    <div className="catalog-page">
      <h1>Каталог кросівок</h1>

      <div className="filters-bar">
        <input
          type="text"
          placeholder="Пошук за назвою..."
          value={searchTerm}
          onChange={(e) => {
            setIsLoading(true);
            setSearchTerm(e.target.value);
          }}
          className="search-input"
        />

        <Select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          options={[
            { value: "all", label: "Усі бренди" },
            { value: "Nike", label: "Nike" },
            { value: "Adidas", label: "Adidas" },
            { value: "New Balance", label: "New Balance" },
          ]}
        />

        <Select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          options={[
            { value: "default", label: "За замовчуванням" },
            { value: "price-asc", label: "Від дешевших до дорожчих" },
            { value: "price-desc", label: "Від дорожчих до дешевших" },
          ]}
        />
      </div>

      {isLoading ? (
        <Loader />
      ) : sneakers.length > 0 ? (
        <CardList sneakers={sneakers} />
      ) : (
        <div className="no-results">
          <h3>Нічого не знайдено</h3>
          <p>Спробуйте змінити пошуковий запит або скинути фільтри.</p>
        </div>
      )}
    </div>
  );
};

export default Catalog;
