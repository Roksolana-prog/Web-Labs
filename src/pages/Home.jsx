import React from "react";
import Hero from "../components/Hero/Hero";
import CardList from "../components/CardList/CardList";
import PrimaryButton from "../components/UI/PrimaryButton";
import "./Home.css";

const Home = ({ sneakers }) => {
  return (
    <div className="home-page">
      <Hero />

      <CardList sneakers={sneakers.slice(0, 3)} />

      <div className="home-more-section">
        <PrimaryButton>View more info</PrimaryButton>
      </div>
    </div>
  );
};

export default Home;
