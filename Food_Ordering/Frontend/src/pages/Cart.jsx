import React, { useContext } from "react";
import "./Main.css";
import "./RESPONSIVE.css";
import { storeContext } from "../context/Store";
import Item from "../components/Item.jsx";
import { useNavigate } from "react-router-dom";

export const Cart = () => {
  const { cartItems, food_list, removeCart, getCartTotal, url } =
    useContext(storeContext);

  const navigate = useNavigate();

  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <div key={index}>
                <div className="cart-title cart-items-title">
                  <img src={url + "/images/" + item.image} alt="" />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>${item.price * cartItems[item._id]}</p>
                  <p onClick={() => removeCart(item._id)} className="cross">
                    x
                  </p>
                </div>
                <hr />
              </div>
            );
          }
          return null;
        })}
      </div>
      <div className="bottom">
        <div className="total">
          <h2>Cart Totals</h2>
          <div className="total-details">
            <p>Subtotal</p>
            <p>${getCartTotal()}</p>
          </div>
          <hr />
          <div className="total-details">
            <p>Delivery Fee</p>
            <p>${getCartTotal() === 0 ? 0 : 2}</p>
          </div>
          <hr />
          <div className="total-details">
            <b>Total</b>
            <b>${getCartTotal() === 0 ? 0 : getCartTotal() + 2}</b>
          </div>
          <button onClick={() => navigate("/Order")}>Proceed your Order</button>
        </div>
        <div className="promocode">
          <div>
            <p>Enter here your promocode</p>
            <div className="promocode-input">
              <input type="text" placeholder="promo code" />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
