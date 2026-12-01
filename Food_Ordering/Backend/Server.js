import express from "express";
import cors from "cors";
import { connectDB } from "./Config/DB.js";
import foodRouter from "./Routes/Food_Route.js";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dns from "node:dns";
import RouterUser from "./Routes/Customer_Route.js";
import "dotenv/config";
import RouterCart from "./Routes/Cart_Route.js";
import RouterOrder from "./Routes/Order_Route.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();
const port = process.env.PORT || 4000;

const allowedOrigins = [
  "https://foodfrontend.netlify.app",
  "https://adminfrontend.netlify.app",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(cors());

app.use("/images", express.static(path.join(__dirname, "uploads")));

app.use("/api/user", RouterUser);

app.use("/api/cart", RouterCart);

app.use("/api/order", RouterOrder);

connectDB();

app.use("/api/food", foodRouter);

app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
