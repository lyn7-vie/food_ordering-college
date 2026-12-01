import express from "express";
import { LoginTo, RegisterTo } from "../Controllers/Customer_Control.js";

const RouterUser = express.Router();

RouterUser.post("/register", RegisterTo);
RouterUser.post("/login", LoginTo);

export default RouterUser;
