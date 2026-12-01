import React from "react";
import "./Admin.css";
import "./Mobile.css";
import { assets } from "../assets/assets";
import { NavLink } from "react-router-dom";

const Slide = () => {
  return (
    <div className="side">
      <div className="side-options">
        <NavLink to="/add" className="side-option">
          <img src={assets.add_icon} alt="" />
          <p>Add Items</p>
        </NavLink>
        <NavLink to="/list" className="side-option">
          <img src={assets.order_icon} alt="" />
          <p>List Items</p>
        </NavLink>
        <NavLink to="/orders" className="side-option">
          <img src={assets.order_icon} alt="" />
          <p>Orders</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Slide;
