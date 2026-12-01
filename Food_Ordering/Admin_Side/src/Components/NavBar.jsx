import React from "react";
import "./Admin.css";
import "./Mobile.css";
import { assets } from "../assets/assets.js";

const NavBar = () => {
  return (
    <div className="nav">
      <h1>Aurelia</h1>
      <img className="pf" src={assets.profile_image} alt="" />
    </div>
  );
};

export default NavBar;
