import React from "react";
import "./Function.css";
import "./Mobile.css";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { assets } from "../assets/assets";

const ORDER = ({ url }) => {
  const [orders, setOrders] = useState([]);

  const fetch_allOrders = async () => {
    const response = await axios.get(url + "/api/order/list");
    if (response.data.succes) {
      setOrders(response.data.data);
      console.log(response.data.data);
    } else {
      toast.error("Error Found.");
    }
  };

  const statusHandler = async (event, orderId) => {
    const response = await axios.post(url + "/ap/order/status", {
      orderId,
      status: event.target.value,
    });
    if (response.data.success) {
      await fetch_allOrders();
    }
  };

  return (
    <div className="add-order">
      <h3>Order Page</h3>
      <div className="list-order">
        {orders.map((order, index) => (
          <div key={index} className="item-order">
            <img src={assets.parcel_icon} alt="" />
            <div>
              <p className="food-item">
                {order.item.map((item, index) => {
                  if (index === order.items.length - 1) {
                    return item.name + " x " + item.quantity;
                  } else {
                    return item.name + " x " + item.quantity + " , ";
                  }
                })}
              </p>
              <p className="item-name">
                {order.address.first_name + " " + order.address.last_name}
              </p>
              <div className="item-address">
                <p>{order.address.street + " , "}</p>
                <p>{order.address.city + " , "}</p>
              </div>
              <p className="order-phone">{order.address.phone}</p>
            </div>
            <p>Items : {order.items.length}</p>
            <p>${order.amount}</p>
            <select
              onChange={(event) => statusHandler(event, order._id)}
              value={order.status}
            >
              <option value="Food Processing">Food Processing</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ORDER;
