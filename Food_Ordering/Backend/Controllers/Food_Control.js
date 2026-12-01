import food_model from "../Models/Food.js";
import fs from "fs";
import path from "path";

const food_add = async (req, res) => {
  //add food item
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Food image is required",
      });
    }

    console.log("Body:", req.body);
    console.log("File:", req.file);

    const food = new food_model({
      name: req.body.name,
      description: req.body.description,
      price: Number(req.body.price),
      category: req.body.category,
      image: req.file.filename,
    });

    await food.save();

    res.json({ success: true, message: "Food Added" });
  } catch (error) {
    console.error("Food add error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// All Food List
const foodlist = async (req, res) => {
  try {
    const foods = await food_model.find({});
    res.json({ success: true, data: foods });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// Remove Food Item
const food_remove = async (req, res) => {
  try {
    const food = await food_model.findById(req.body.id);
    fs.unlink(`uploads/${food.image}`, () => {});
    await food_model.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Food Removed." });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Found." });
  }
};

export { food_add, foodlist, food_remove };
