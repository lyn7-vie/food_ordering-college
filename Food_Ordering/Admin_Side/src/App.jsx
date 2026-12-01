import React from "react";
import Slide from "./Components/Slide";
import NavBar from "./Components/NavBar";
import Add from "./Pages/Add";
import { Routes, Route } from "react-router-dom";
import ORDER from "./Pages/ORDER";
import List from "./Pages/List";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const url = "http://localhost:4000";

  return (
    <div>
      <ToastContainer />
      <NavBar />
      <hr />
      <div className="content_app">
        <Slide />
        <Routes>
          <Route path="/add" element={<Add url={url} />} />
          <Route path="/list" element={<List url={url} />} />
          <Route path="/orders" element={<ORDER url={url} />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
