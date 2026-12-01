import React, { useContext } from "react";
import "./component.css";
import "./responsive.css";
import { storeContext } from "../context/Store";
import Item from "./Item";

export const Display = ({ category }) => {
  const { food_list } = useContext(storeContext);

  return (
    <div className="display" id="food-dis">
      <h2>Popular Dishes Near You</h2>
      <div className="food-list">
        {food_list.map((item, index) => {
          if (category === "All" || category === item.category) {
            return (
              <Item
                key={item._id}
                id={item._id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
              />
            );
          }
        })}
      </div>
    </div>
  );
};

export default Display;
