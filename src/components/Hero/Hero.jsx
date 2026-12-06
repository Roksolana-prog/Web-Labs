import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__container">
        <div className="hero__image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=700&q=80"
            alt="Premium Sneakers"
            className="hero__img"
          />
        </div>
        <div className="hero__content">
          <h1 className="hero__heading">Nike Air Max Pulse</h1>
          <p className="hero__text">
            Поєднання культового урбаністичного стилю та неймовірного комфорту.
            Створені для щоденного руху з інноваційною амортизаційною підошвою
            та дихаючими матеріалами преміум-класу. Відчуйте легкість у кожному
            кроці.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
