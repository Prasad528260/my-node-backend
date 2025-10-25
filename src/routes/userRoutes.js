import express from "express"
import {
  loginUser,
  logoutUser,
  refreshAccessToken,
  registerUser,
} from "../controllers/userController.js"
import validateRequest, { ValidationSource } from "../helpers/validator.js"
import { userLoginSchema, userRegisterSchema, refreshTokenSchema } from "./userSchema.js"

const router = express.Router()

router.route("/login").post(validateRequest(userLoginSchema, "body"), loginUser)
router.route("/register").post(validateRequest(userRegisterSchema, "body"), registerUser)
router.route("/refresh").get(validateRequest(refreshTokenSchema,ValidationSource.BODY),refreshAccessToken)
router.route("/logout").get(logoutUser)

export default router
