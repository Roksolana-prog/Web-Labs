import React from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import CardList from "./components/CardList/CardList";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <CardList />
      </main>
      <Footer />
    </div>
  );
}

export default App;
