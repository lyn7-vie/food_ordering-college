import React, { useState } from "react";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { Cart } from "./pages/Cart";
import Order from "./pages/Order";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Verify from "./pages/Verify";
import UserOrders from "./pages/UserOrders";

const App = () => {
  const [showLogin, setshowLogin] = useState(false);
  return (
    <>
      {showLogin ? <Login setshowLogin={setshowLogin} /> : <></>}
      <div className="app">
        <Navbar setshowLogin={setshowLogin} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/Order" element={<Order />} />
          <Route path="/Verify" element={<Verify />} />
          <Route path="/UserOrders" element={<UserOrders />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
};

export default App;
