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
              description={item.description}
              image={item.image}
              price={item.price}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardList;
