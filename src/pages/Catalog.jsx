import React from "react";
import CardList from "../components/CardList/CardList";
import Select from "../components/UI/Select";
import PrimaryButton from "../components/UI/PrimaryButton";
import "./Catalog.css";

const Catalog = ({ sneakers }) => {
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
        />

        <Select
          defaultLabel="Всі бренди"
          options={[
            { value: "Nike", label: "Nike" },
            { value: "Adidas", label: "Adidas" },
            { value: "New Balance", label: "New Balance" },
          ]}
        />

        <Select
          defaultLabel="Сортування за замовчуванням"
          options={[
            { value: "price-asc", label: "Ціна: від дешевших" },
            { value: "price-desc", label: "Ціна: від дорожчих" },
          ]}
        />

        <PrimaryButton variant="secondary">Скинути</PrimaryButton>
      </div>

      <CardList sneakers={sneakers} />
    </div>
  );
};

export default Catalog;
