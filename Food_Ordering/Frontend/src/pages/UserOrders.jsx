import React from "react";
import "./Main.css";
import "./RESPONSIVE.css";
import { useState } from "react";
import { useContext } from "react";
import { storeContext } from "../context/Store";
import { useEffect } from "react";
import { assets } from "../assets/assets";
import axios from "axios";

const UserOrders = () => {
  const { url, token } = useContext(storeContext);

  const [data, setData] = useState([]);

  const order_fetch = async () => {
    const response = await axios.post(url + "/api/order/userorders", [], {
      headers: { token },
    });
    setData(response.data.data);
  };

  useEffect(() => {
    if (token) {
      order_fetch();
    }
  });

  return (
    <div className="userorders">
      <h2>My Orders</h2>
      <div className="container">
        {data.map((order, index) => {
          return (
            <div key={index} className="orders-order">
              <img src={assets.parcel_icon} alt="" />
              <p>
                {order.items.map((item, index) => {
                  if (index === order.items.length - 1) {
                    return item.name + " x " + item.quantity;
                  } else {
                    return item.name + " x " + item.quantity + " , ";
                  }
                })}
              </p>
              <p>${order.amount}.00</p>
              <p>Items: {order.items.length}</p>
              <p>
                <span>&#x25cf;</span> <b> {order.status}</b>
              </p>
              <button onClick={{ order_fetch }}>Track your Orders</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UserOrders;
