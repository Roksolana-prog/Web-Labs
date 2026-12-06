import React from "react";
import Card from "../Card/Card";
import "./CardList.css";

const CardList = ({ sneakers }) => {
  return (
    <section className="catalog-preview">
      <div className="catalog-preview__container">
        <div className="cards-grid">
          {sneakers.map((item) => (
            <Card
              key={item.id}
              id={item.id}
              title={item.title}
              brand={item.brand}
              description={item.description}
              image={item.image}
              price={item.price}
              size={item.size}
              sizes={item.sizes}
              color={item.color}
              colors={item.colors}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardList;
