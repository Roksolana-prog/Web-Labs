import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import { initialSneakers } from "./data/sneakersData";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home sneakers={initialSneakers} />} />

          <Route
            path="/catalog"
            element={<Catalog sneakers={initialSneakers} />}
          />

          <Route
            path="/cart"
            element={
              <div style={{ textAlign: "center", padding: "100px 20px" }}>
                <h2>Кошик порожній</h2>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
