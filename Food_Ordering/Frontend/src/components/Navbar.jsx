import React, { useContext, useState } from "react";
import "./component.css";
import "./responsive.css";
import { assets } from "../assets/assets.js";
import { Link, useNavigate } from "react-router-dom";
import { storeContext } from "../context/Store.jsx";

const Navbar = ({ setshowLogin }) => {
  const [menu, setMenu] = useState("Home");

  const { getCartTotal, token, setToken } = useContext(storeContext);

  const Navigate = useNavigate();

  const Logout = () => {
    localStorage.removeItem("token");
    setToken("");
    Navigate("/");
  };

  return (
    <div className="navbar">
      <Link to="/">
        <h1>Aurelia</h1>
      </Link>

      <ul className="navbar-menu">
        <Link
          to="/"
          onClick={() => setMenu("Home")}
          className={menu === "Home" ? "active" : ""}
        >
          Home
        </Link>
        <a
          href="#menu"
          onClick={() => setMenu("Menu")}
          className={menu === "Menu" ? "active" : ""}
        >
          Menu
        </a>
        <a
          href="#download"
          onClick={() => setMenu("App")}
          className={menu === "App" ? "active" : ""}
        >
          App
        </a>
        <a
          href="#footer"
          onClick={() => setMenu("Contact")}
          className={menu === "Contact" ? "active" : ""}
        >
          Contact{" "}
        </a>
      </ul>

      <div className="nav-right">
        <div className="nav-search-icon">
          <Link to="/cart">
            <img src={assets.basket_icon} alt="" />
          </Link>
          <div className={getCartTotal() === 0 ? "" : "dot"}></div>
        </div>

        {!token ? (
          <button onClick={() => setshowLogin(true)}>Sign In</button>
        ) : (
          <div className="nav-pf">
            <img src={assets.profile_icon} alt="" />
            <ul className="nav-pf-drop">
              <li onClick={() => Navigate("/userorders")}>
                <img src={assets.bag_icon} alt="" />
                <p>Orders</p>
              </li>
              <hr />
              <li onClick={Logout}>
                <img src={assets.logout_icon} alt="" />
                <p>Log Out</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
