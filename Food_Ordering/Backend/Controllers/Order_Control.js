import Order_Model from "../Models/Order_Model.js";
import Customer_Model from "../Models/Customer_Model.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.Stripe_Secret_Key);

// Placing User Order
const OrderPlace = async (req, res) => {
  const Front_url = "http://localhost:5174";

  try {
    const newOrder = new Order_Model({
      userId: req.body.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
    });
    await newOrder.save();
    await Customer_Model.findByIdAndUpdate(req.body.userId, { cartData: {} });

    const Items_line = req.body.items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));
    Items_line.push({
      price_data: {
        currency: "usd",
        product_data: {
          name: "Delivery Charges",
        },
        unit_amount: 200,
      },
      quantity: 1,
    });

    const Session = await stripe.checkout.sessions.create({
      line_items: Items_line,
      mode: "payment",
      success_url: `${Front_url}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${Front_url}/verify?success=false&orderId=${newOrder._id}`,
    });

    res.json({ success: true, session_url: Session.url });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Payment failed",
    });
  }
};

const OrderVerify = async (req, res) => {
  const { orderId, success } = req.body;
  try {
    if (success == "true") {
      await Order_Model.findByIdAndUpdate(orderId, { payment: true });
      res.json({ success: true, message: "Paid" });
    } else {
      await Order_Model.findByIdAndDelete(orderId);
      res.json({ success: false, message: "Try Again" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Found" });
  }
};

// Orders from Frontend
const Orders_User = async (req, res) => {
  try {
    const orders = await Order_Model.find({ userId: req.body.userId });
    res.json({ success: true, data: orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Found Error." });
  }
};

// Listing Orders (Admin)
const orderList = async (req, res) => {
  try {
    const orders = await Order_Model.find({});
    res.json({ success: true, data: orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "List Error." });
  }
};

// Update Order Status API

const status_update = async (req, res) => {
  try {
    await Order_Model.findByIdAndUpdate(req.body.orderId, {
      status: req.body.status,
    });
    res.json({ success: true, message: "Updated Status" });
  } catch {
    console.log(error);
    res.json({ success: false, message: "Cannot Update." });
  }
};

export { OrderPlace, OrderVerify, Orders_User, orderList, status_update };
