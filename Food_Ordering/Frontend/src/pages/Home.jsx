import React, { useState } from "react";
import Header from "../components/Header";
import "./Main.css";
import Menu from "../components/Menu";
import Display from "../components/Display";
import Download from "../components/Download";
import axios from "axios";

const Home = () => {
  const [category, setCategory] = useState("All");

  useEffect(() => {
    axios
      .get("${process.env.REACT_APP_API_URL}/api/category")
      .then((response) => {
        setCategory(response.data);
      })
      .catch((error) => {
        // Handle the error
      });
  }, []);

  return (
    <div>
      <Header />
      <Menu category={category} setCategory={setCategory} />
      <Display category={category} />
      <Download />
    </div>
  );
};

export default Home;
