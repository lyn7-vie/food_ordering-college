import React, { useState } from "react";
import "./Function.css";
import "./Mobile.css";
import { assets } from "../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

const Add = ({ url }) => {
  const [image, setImage] = useState(false);

  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Seafood",
  });

  const onChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", Number(data.price));
    formData.append("category", data.category);
    formData.append("image", image);

    const Response = await axios.post(`${url}/api/food/add`, formData);

    if (Response.data.success) {
      setData({
        name: "",
        description: "",
        price: "",
        category: "",
      });

      setImage(false);
      toast.success(Response.data.message);
    } else {
      toast.error(Response.data.message);
    }
  };

  return (
    <div className="add">
      <form action="" className="column" onSubmit={onSubmit}>
        <div className="img-upload column">
          <p>Upload Image</p>
          <label htmlFor="image">
            <img
              src={
                image ? window.URL.createObjectURL(image) : assets.upload_area
              }
              alt=""
            />
          </label>
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="image"
            hidden
            required
          />
        </div>
        <div className="product-add column">
          <p>Product Name</p>
          <input
            onChange={onChange}
            value={data.name}
            type="text"
            name="name"
            placeholder="Type Here"
          />
        </div>
        <div className="desc-add column">
          <p>Product Description</p>
          <textarea
            onChange={onChange}
            value={data.description}
            name="description"
            rows="6"
            placeholder="Write Desctiption Here"
            required
          ></textarea>
        </div>
        <div className="category-price">
          <div className="category-add column">
            <p>Product Category</p>
            <select
              name="category"
              value={data.category}
              onChange={onChange}
              required
            >
              <option value="">Select Category</option>
              <option value="Starters">Starters</option>
              <option value="Soups & Salads">Soups & Salads</option>
              <option value="Steaks & Grills">Steaks & Grills</option>
              <option value="Pasta & Risotto">Pasta & Risotto</option>
              <option value="Seafood">Seafood</option>
              <option value="Desserts">Desserts</option>
              <option value="Beverages">Beverages</option>
            </select>
          </div>
          <div className="price-add column">
            <p>Product Price</p>
            <input
              onChange={onChange}
              value={data.price}
              type="Number"
              name="price"
              placeholder="$20"
            />
          </div>
        </div>
        <button type="submit" className="btn-add">
          Add Now
        </button>
      </form>
    </div>
  );
};

export default Add;
