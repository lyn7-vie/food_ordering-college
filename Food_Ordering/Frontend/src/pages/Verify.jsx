import React from "react";
import "./Main.css";
import "./RESPONSIVE.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useContext } from "react";
import { storeContext } from "../context/Store";

const Verify = () => {
  const [Search, setSearch] = useSearchParams();

  const success = Search.get("success");

  const orderId = Search.get("orderId");

  const { url } = useContext(storeContext);

  const navigate = useNavigate();

  const payment_verify = async () => {
    const response = await axios.post(url + "/api/order/verify", {
      success,
      orderId,
    });
    if (response.data.success) {
      navigate("/myorders");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="verify">
      <div className="spin"></div>
    </div>
  );
};

export default Verify;
