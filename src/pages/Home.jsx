import React, { useState } from "react";
import Hero from "../components/Hero/Hero";
import CardList from "../components/CardList/CardList";
import PrimaryButton from "../components/UI/PrimaryButton";
import "./Home.css";

const Home = ({ sneakers }) => {
  const [showMoreInfo, setShowMoreInfo] = useState(false);

  return (
    <div className="home-page">
      <Hero />
      <CardList sneakers={sneakers.slice(0, 3)} />

      <div className="home-more-section">
        <PrimaryButton onClick={() => setShowMoreInfo(!showMoreInfo)}>
          {showMoreInfo ? "Show less" : "View more info"}
        </PrimaryButton>

        {showMoreInfo && (
          <div className="home-extra-content">
            <h3>Чому обирають KickZone?</h3>
            <p>
              Ми гарантуємо 100% автентичність кожної пари кросівок, швидку
              доставку по всій Україні та можливість примірки перед покупкою.
              Працюємо лише з офіційними постачальниками Nike, Adidas та New
              Balance.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
