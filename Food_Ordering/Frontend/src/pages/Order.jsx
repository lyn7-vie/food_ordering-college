import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Main.css";
import "./RESPONSIVE.css";
import { storeContext } from "../context/Store";
import axios from "axios";

const Order = () => {
  const { getCartTotal, token, food_list, cartItems, url } =
    useContext(storeContext);

  const [data, setData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    street: "",
    city: "",
    phone: "",
  });

  const onchangehandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const Order_Place = async (event) => {
    event.preventDefault();
    let orderItems = [];
    food_list.map((item) => {
      if (cartItems[item._id] > 0) {
        let info_item = item;
        info_item["quantity"] = cartItems[item._id];
        orderItems.push(info_item);
      }
    });
    let orderData = {
      address: data,
      items: orderItems,
      amount: getCartTotal() + 2,
    };
    let response = await axios.post(url + "/api/order/place", orderData, {
      headers: { token },
    });

    console.log("Order response:", response.data);

    if (response.data.success) {
      const { session_url } = response.data;
      window.location.replace(session_url);
    } else {
      alert("Error Found.");
    }
  };

  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate("/cart");
    } else if (getCartTotal() === 0) {
      navigate("/cart");
    }
  }, [token]);

  return (
    <div>
      <form onSubmit={Order_Place} className="order">
        <div className="order-left">
          <p className="title">Delivery Information</p>
          <div className="fields">
            <input
              required
              name="first_name"
              onChange={onchangehandler}
              value={data.first_name}
              type="text"
              placeholder="First Name"
            />

            <input
              required
              name="last_name"
              onChange={onchangehandler}
              value={data.last_name}
              type="text"
              placeholder="Last Name"
            />
          </div>

          <input
            required
            name="email"
            onChange={onchangehandler}
            value={data.email}
            type="email"
            placeholder="Email"
          />

          <input
            required
            name="street"
            onChange={onchangehandler}
            value={data.street}
            type="text"
            placeholder="Street"
          />

          <div className="fields">
            <input
              required
              name="city"
              onChange={onchangehandler}
              value={data.city}
              type="text"
              placeholder="City"
            />
          </div>

          <input
            required
            name="phone"
            onChange={onchangehandler}
            value={data.phone}
            type="text"
            placeholder="Phone"
          />
        </div>

        <div className="order-right">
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

            <button type="submit">Proceed To Payment</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Order;
