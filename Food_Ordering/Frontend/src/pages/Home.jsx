import React, { useState } from "react";
import Header from "../components/Header";
import "./Main.css";
import Menu from "../components/Menu";
import Display from "../components/Display";
import Download from "../components/Download";

const Home = () => {
  const [category, setCategory] = useState("All");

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
