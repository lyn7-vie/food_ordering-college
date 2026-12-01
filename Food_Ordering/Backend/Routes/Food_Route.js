import express from "express";
import {
  food_add,
  foodlist,
  food_remove,
} from "../Controllers/Food_Control.js";
import multer from "multer";

const foodRouter = express.Router();

const Storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    return cb(null, `${Date.now()}${file.originalname}`);
  },
});

const upload = multer({ storage: Storage });

foodRouter.post("/add", upload.single("image"), food_add);
foodRouter.get("/list", foodlist);
foodRouter.post("/remove", food_remove);

export default foodRouter;
