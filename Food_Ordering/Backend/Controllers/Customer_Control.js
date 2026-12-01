import Customer_Model from "../Models/Customer_Model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import { userInfo } from "node:os";

// Customer Login
const LoginTo = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await Customer_Model.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "User doesn't exitst." });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.json({ success: false, message: "Invalid Password." });
    }

    const token = Create(user.id);
    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Found." });
  }
};

const Create = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

// Customer Register
const RegisterTo = async (req, res) => {
  const { name, password, email } = req.body;
  try {
    // Existed Users Check
    const Exists = await Customer_Model.findOne({ email });

    if (Exists) {
      return res.json({ success: false, message: "Already Exists User." });
    }

    // Email Check
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Enter Valid Email." });
    }

    if (password.length < 8) {
      return res.json({ success: false, message: "Enter Strong Password." });
    }

    const HashPw = await bcrypt.genSalt(10);

    const hashedPw = await bcrypt.hash(password, HashPw);

    const newLogin = new Customer_Model({
      name: name,
      email: email,
      password: hashedPw,
    });

    const User = await newLogin.save();
    const token = Create(User.id);
    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Try Again." });
  }
};

export { LoginTo, RegisterTo };
