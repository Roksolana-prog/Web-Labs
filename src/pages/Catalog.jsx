import React, { useState } from "react";
import CardList from "../components/CardList/CardList";
import Select from "../components/UI/Select";
import PrimaryButton from "../components/UI/PrimaryButton";
import "./Catalog.css";

const Catalog = ({ sneakers }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  const filteredSneakers = sneakers
    .filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand =
        selectedBrand === "all" || item.brand === selectedBrand;
      return matchesSearch && matchesBrand;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return 0;
    });

  const handleReset = () => {
    setSearchTerm("");
    setSelectedBrand("all");
    setSortBy("default");
  };

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <h1 className="catalog-title">Sneakers Catalog</h1>
        <p className="catalog-subtitle">
          Знайдіть свою ідеальну пару серед колекцій провідних брендів
        </p>
      </div>

      <div className="filters-bar">
        <input
          type="text"
          className="search-input"
          placeholder="Пошук кросівок за назвою..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <Select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          defaultLabel="Всі бренди"
          options={[
            { value: "Nike", label: "Nike" },
            { value: "Adidas", label: "Adidas" },
            { value: "New Balance", label: "New Balance" },
          ]}
        />

        <Select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          defaultLabel="Сортування за замовчуванням"
          options={[
            { value: "price-asc", label: "Ціна: від дешевших" },
            { value: "price-desc", label: "Ціна: від дорожчих" },
          ]}
        />

        <PrimaryButton variant="secondary" onClick={handleReset}>
          Скинути
        </PrimaryButton>
      </div>

      {filteredSneakers.length > 0 ? (
        <CardList sneakers={filteredSneakers} />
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
