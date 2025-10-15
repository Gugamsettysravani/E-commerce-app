import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, clearItem } from "../utils/CartSlice";
import "../App.css";

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();

  const handleRemove = (index) => {
    // Remove the last item (as per your reducer logic)
    dispatch(removeItem());
  };

  const handleClear = () => {
    dispatch(clearItem());
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">My Cart ({cartItems.length})</h2>
      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <img
            src="https://img.freepik.com/free-vector/empty-cart-concept-illustration_114360-1188.jpg"
            alt="Empty Cart"
            className="cart-empty-img"
          />
          <p>Your cart is empty!</p>
        </div>
      ) : (
        <>
          <ul className="cart-list">
            {cartItems.map((item, idx) => (
              <li className="cart-item" key={idx}>
                <img
                  src={item.thumbnail || "https://via.placeholder.com/80"}
                  alt={item.title || "Product"}
                  className="cart-item-img"
                />
                <div className="cart-item-info">
                  <h3>{item.title || item}</h3>
                  <p>Brand: {item.brand || "-"}</p>
                  <p>Price: ₹{item.price || "-"}</p>
                  <button className="cart-remove-btn" onClick={() => handleRemove(idx)}>
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <button className="cart-clear-btn" onClick={handleClear}>
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;