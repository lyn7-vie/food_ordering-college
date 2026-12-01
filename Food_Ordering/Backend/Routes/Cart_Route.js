import express, { Router } from "express";
import {
  add_Cart,
  remove_Cart,
  get_Cart,
} from "../Controllers/Cart_Control.js";
import Auth_Middleware from "../Middleware/Auth.js";

const RouterCart = express.Router();
RouterCart.post("/add", Auth_Middleware, add_Cart);
RouterCart.post("/remove", Auth_Middleware, remove_Cart);
RouterCart.post("/get", Auth_Middleware, get_Cart);

export default RouterCart;
