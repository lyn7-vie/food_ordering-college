import React, { useEffect, useState } from "react";
import "./Function.css";
import "./Mobile.css";
import axios from "axios";
import { toast } from "react-toastify";
import { url } from "../assets/assets";

const List = ({ url }) => {
  const [list, setlist] = useState([]);

  const ListFetch = async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`);

      console.log("API Response:", response.data);

      if (response.data.success) {
        setlist(response.data.data);
      } else {
        toast.error(response.data.message || "Error Found");
      }
    } catch (error) {
      console.error("List Fetch Error:", error.response?.data || error.message);
      toast.error("Failed to load food list");
    }
  };

  const food_remove = async (foodid) => {
    const resp = await axios.post(`${url}/api/food/remove`, { id: foodid });
    await ListFetch();
    if (resp.data.success) {
      toast.success(resp.data.message);
    } else {
      toast.error("Error Found");
    }
  };

  useEffect(() => {
    ListFetch();
  }, []);

  return (
    <div className="add-list column">
      <p>All Food List</p>
      <div className="table">
        <div className="table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.map((item, index) => {
          return (
            <div key={index} className="table-format">
              <img src={`${url}/images/` + item.image} alt="" />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>${item.price}</p>
              <p onClick={() => food_remove(item._id)} className="cursor">
                X
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default List;
