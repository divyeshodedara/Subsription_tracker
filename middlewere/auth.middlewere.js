import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
const authorize = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.user || decoded.userId);
    if (!user) return res.status(401).json({ message: "unauthorized" });

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: "unauthorized", error: error.message });
  }
};

export default authorize;
