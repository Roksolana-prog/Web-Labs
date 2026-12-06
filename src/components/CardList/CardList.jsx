import React from "react";
import Card from "../Card/Card";
import "./CardList.css";

const sneakersList = [
  {
    id: 1,
    title: "Nike Air Force",
    description:
      "Легендарний ретро-силует з міцної шкіри з підтримкою щиколотки для класичного вуличного образу.",
    image:
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    title: "Adidas Ultraboost",
    description:
      "Неперевершена енергетична віддача та комфорт підошви Boost для бігу та прогулянок на довгі дистанції.",
    image:
      "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    title: "New Balance 550",
    description:
      "Баскетбольна вінтажна естетика 80-х у лаконічному дизайні зі зносостійкої шкіри.",
    image:
      "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=500&q=80",
  },
];

const CardList = () => {
  return (
    <section className="catalog-preview">
      <div className="catalog-preview__container">
        <div className="cards-grid">
          {sneakersList.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              description={item.description}
              image={item.image}
            />
          ))}
        </div>
        <div className="catalog-preview__action">
          <button className="view-more-btn">View more</button>
        </div>
      </div>
    </section>
  );
};

export default CardList;
