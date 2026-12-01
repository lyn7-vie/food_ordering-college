import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const storeContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItems, setcartItems] = useState({});

  const url = "http://localhost:4000";

  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const [food_list, setfood_list] = useState([]);

  const addCart = async (itemID) => {
    setcartItems((prev) => {
      const currentCart = prev || {};

      return {
        ...currentCart,
        [itemID]: (currentCart[itemID] || 0) + 1,
      };
    });

    if (token) {
      try {
        await axios.post(
          url + "/api/cart/add",
          { itemID },
          { headers: { token } },
        );
      } catch (error) {
        console.error("Add to cart API error:", error);
      }
    }
  };

  const removeCart = async (itemID) => {
    setcartItems((prev) => ({
      ...prev,
      [itemID]: prev[itemID] - 1,
    }));
    if (token) {
      await axios.post(
        url + "/api/cart/remove",
        { itemID },
        { headers: { token } },
      );
    }
  };

  const getCartTotal = () => {
    let Amount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const Info = food_list.find((product) => product._id === item);
        if (Info) {
          Amount += Info.price * cartItems[item];
        }
        Amount += Info.price * cartItems[item];
      }
    }
    return Amount;
  };

  const fetchfood_list = async () => {
    const response = await axios.get(url + "/api/food/list");
    setfood_list(response.data.data);
  };

  const loadCart = async (token) => {
    const response = await axios.post(
      url + "/api/cart/get",
      {},
      { headers: { token } },
    );
    setcartItems(response.data.cartData || {});
  };

  useEffect(() => {
    async function data_load() {
      await fetchfood_list();
      if (localStorage.getItem("token")) {
        setToken(localStorage.getItem("token"));
        await loadCart(localStorage.getItem("token"));
      }
    }
    data_load();
  }, []);

  const contextValue = {
    food_list,
    cartItems,
    setcartItems,
    addCart,
    removeCart,
    getCartTotal,
    url,
    token,
    setToken,
  };

  console.log("Store token:", token);
  console.log("Context value:", contextValue);
  return (
    <storeContext.Provider value={contextValue}>
      {props.children}
    </storeContext.Provider>
  );
};

export default StoreContextProvider;
