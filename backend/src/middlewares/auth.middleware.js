const jwt = require("jsonwebtoken");
const tokenBlackListModel = require("../models/blacklist.model");

const auth = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "Token not provided" });
  }

  const istTokenBlacklisted = await tokenBlackListModel.findOne({ token });

  if (istTokenBlacklisted) {
    return res.status(401).json({ message: "Token is invalid" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = { auth };
