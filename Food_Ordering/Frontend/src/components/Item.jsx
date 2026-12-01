import React, { useContext } from "react";
import "./component.css";
import "./responsive.css";
import { assets } from "../assets/assets";
import { storeContext } from "../context/Store";

const Item = ({ id, name, price, description, image }) => {
  const {
    cartItems = {},
    addCart,
    removeCart,
    url,
  } = useContext(storeContext) || {};
  return (
    <div className="food-item" id={id}>
      <div className="item-container">
        <img className="item-image" src={`${url}/images/${image}`} alt={name} />
        {!cartItems[id] ? (
          <img
            className="add"
            onClick={() => addCart(id)}
            src={assets.add_icon_white}
            alt="Add"
          />
        ) : (
          <div className="item-counter">
            <img
              onClick={() => removeCart(id)}
              src={assets.remove_icon_red}
              alt=""
            />
            <p>{cartItems[id]}</p>
            <img
              onClick={() => addCart(id)}
              src={assets.add_icon_green}
              alt=""
            />
          </div>
        )}
      </div>
      <div className="item-info">
        <div className="item-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="Rating" />
        </div>
        <p className="item-desc">{description}</p>
        <p className="price">${price}</p>
      </div>
    </div>
  );
};

export default Item;
