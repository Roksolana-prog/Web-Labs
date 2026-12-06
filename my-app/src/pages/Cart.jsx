import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
} from "../redux/actions";
import "./Cart.css";

const Cart = () => {
  const items = useSelector((state) => state.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="cart-page">
      <h1>Кошик</h1>

      {items.length === 0 ? (
        <div className="cart-empty">
          <p>Кошик порожній.</p>
          <button type="button" onClick={() => navigate("/catalog")}>
            До каталогу
          </button>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {items.map((item) => (
              <div key={item.cartKey} className="cart-item">
                <img
                  src={item.image}
                  alt={item.title}
                  className="cart-item-img"
                />

                <div className="cart-item-info">
                  <h3>{item.title}</h3>
                  <p>
                    {item.brand} • Розмір: <strong>EU {item.variation}</strong>{" "}
                    • Колір: <strong>{item.selectedColor}</strong>
                  </p>
                  <p>${item.price}</p>
                </div>

                <div className="cart-item-controls">
                  <button
                    type="button"
                    onClick={() => dispatch(decrementQuantity(item.cartKey))}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => dispatch(incrementQuantity(item.cartKey))}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-subtotal">
                  ${item.price * item.quantity}
                </div>

                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => dispatch(removeFromCart(item.cartKey))}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Разом: ${totalPrice}</h2>
            <button type="button" onClick={() => navigate("/catalog")}>
              Продовжити покупки
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
