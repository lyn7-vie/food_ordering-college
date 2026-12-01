import Customer_Model from "../Models/Customer_Model.js";

// Add Items to Cart
const add_Cart = async (req, res) => {
  try {
    let dataUser = await Customer_Model.findById(req.body.userId);
    let dataCart = await dataUser.dataCart;
    if (!dataCart[req.body.itemId]) {
      dataCart[req.body.itemId] = 1;
    } else {
      dataCart[req.body.itemId] += 1;
    }
    await Customer_Model.findByIdAndUpdate(req.body.userId, { dataCart });
    res.json({ success: true, message: "Added to Cart." });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Try Again." });
  }
};

// Remove Items from Cart
const remove_Cart = async (req, res) => {
  try {
    let dataUser = await Customer_Model.findById(req.body.userId);
    let dataCart = await dataUser.dataCart;
    if (dataCart[req.body.itemId] > 0) {
      dataCart[req.body.itemId] -= 1;
    }
    await Customer_Model.findByIdAndUpdate(req.body.userId, { dataC });
    res.json({ success: true, message: "Removed from Cart." });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Try again." });
  }
};

// Fetch Cart Data
const get_Cart = async (req, res) => {
  try {
    let dataUser = await Customer_Model.findById(req.body.userId);
    let dataCart = await dataUser.dataCart;
    res.json({ success: true, dataCart });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Found." });
  }
};

export { add_Cart, remove_Cart, get_Cart };
