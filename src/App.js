import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import ItemPage from "./pages/ItemPage";
import { initialSneakers } from "./data/sneakersData";
import "./App.css";

function App() {
  const [sneakers] = useState(initialSneakers);

  return (
    <div className="app-container">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home sneakers={sneakers} />} />
          <Route path="/catalog" element={<Catalog sneakers={sneakers} />} />
          <Route path="/item/:id" element={<ItemPage sneakers={sneakers} />} />
          <Route
            path="/cart"
            element={
              <div style={{ textAlign: "center", padding: "100px 20px" }}>
                <h2>Кошик порожній</h2>
                <p style={{ color: "#6b7280", marginTop: "10px" }}>
                  Тут будуть відображатися товари, які ви додали до кошика
                </p>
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
