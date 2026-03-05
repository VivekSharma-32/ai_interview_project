const { Router } = require("express");
const {
  registerUserController,
  loginUserController,
  logoutUserController,
  getMeController,
} = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const authRouter = Router();

/**
 * @route POST /api/auth/register
 * @description Register a user
 * @access Public
 */
authRouter.post("/register", registerUserController);

/**
 * @route POST /api/auth/login
 * @description Login user with email and password
 * @access Public
 */
authRouter.post("/login", loginUserController);

/**
 * @route POST /api/auth/logout
 * @description clear token from cookie and add the token in the blocklist
 * @access Public
 */
authRouter.get("/logout", logoutUserController);

/**
 * @route POST /api/auth/get-me
 * @description Get the current logged in user details
 * @access Protected
 */
authRouter.get("/get-me", authMiddleware.auth, getMeController);

module.exports = authRouter;
