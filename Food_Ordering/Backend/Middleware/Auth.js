import jwt from "jsonwebtoken";

const Auth_Middleware = async (req, res, next) => {
  const { token } = req.headers;

  if (!token) {
    return res.json({ success: false, message: "Log In Again." });
  }
  try {
    const decode_token = jwt.verify(token, process.env.JWT_SECRET);
    req.body.userId = decode_token.id;
    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Found." });
  }
};

export default Auth_Middleware;
