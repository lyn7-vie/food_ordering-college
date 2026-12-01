import React from "react";
import "./component.css";
import "./responsive.css";
import { menu_list } from "../assets/assets";

const Menu = ({ category, setCategory }) => {
  return (
    <div className="explore-menu" id="menu">
      <h1>Explore Menu Now</h1>
      <p className="explore-text">
        Discover our curated selection of luxury Western cuisine, crafted with
        fine ingredients to bring an extraordinary dining experience right to
        your table.
      </p>
      <div className="explore-menu-list">
        {menu_list.map((item, index) => {
          return (
            <div
              onClick={() =>
                setCategory((prev) =>
                  prev === item.menu_name ? "All" : item.menu_name,
                )
              }
              key={index}
              className="explore-menu-item"
            >
              <img
                className={category === item.menu_name ? "active" : ""}
                src={item.menu_image}
                alt=""
              />
              <p>{item.menu_name}</p>
            </div>
          );
        })}
      </div>
      <hr />
    </div>
  );
};

export default Menu;
