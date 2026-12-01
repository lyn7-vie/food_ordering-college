import express from "express";
import Auth_Middleware from "../Middleware/Auth.js";
import {
  OrderPlace,
  Orders_User,
  OrderVerify,
  orderList,
  status_update,
} from "../Controllers/Order_Control.js";

const RouterOrder = express.Router();

RouterOrder.post("/place", Auth_Middleware, OrderPlace);
RouterOrder.post("/verify", OrderVerify);
RouterOrder.post("/userorders", Auth_Middleware, Orders_User);
RouterOrder.get("/list", orderList);
RouterOrder.post("/status", status_update);

export default RouterOrder;
