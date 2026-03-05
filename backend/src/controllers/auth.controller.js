const UserModel = require("../models/user.model");
const tokenBlackListModel = require("../models/blacklist.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
/**
 * @method registerUserController
 * @description Register a new user, expects username, email and password in the req body
 * @access public
 */
const registerUserController = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide username, email and password",
      });
    }

    const isUserAlreadyExists = await UserModel.findOne({
      $or: [{ username }, { email }],
    });

    if (isUserAlreadyExists) {
      return res.status(400).json({
        success: false,
        message: "Account already exists with this email or username",
      });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await UserModel.create({
      username,
      email,
      password: hash,
    });

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );
    res.cookie("token", token);
    res.status(201).json({
      message: "User registered successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * @method loginUserController
 * @description Login a user, expects  email and password in the req body
 * @access public
 */
const loginUserController = async (req, res) => {
  const { email, password } = req.body;
  const user = await UserModel.findOne({ email });
  if (!user) {
    return res.status(400).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );
  res.cookie("token", token);
  res.status(200).json({
    message: "User logged in successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
};

/**
 * @method logoutUserController
 * @description Logout a user and clear the cookies
 * @access public
 */

const logoutUserController = async (req, res) => {
  const token = req.cookies.token;
  if (token) {
    await tokenBlackListModel.create({ token });
  }

  res.clearCookie("token");
  res.status(200).json({
    message: "User logged out successfully",
  });
};

const getMeController = async (req, res) => {
  const user = await UserModel.findById(req.user.id);

  res.status(200).json({
    message: "User details fetched successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
};

module.exports = {
  registerUserController,
  loginUserController,
  logoutUserController,
  getMeController,
};
