import User from "../models/userModel.js";
import asyncHandler from "express-async-handler";
import generateToken from "../utils/generateToken.js";
import { getAccessToken } from "../auth/utils.js";
import { BadRequestError } from "../core/CustomError.js";
import { userLoginSchema } from "../routes/userSchema.js";
import crypto from "crypto";
import { create } from "../controllers/keyStoreController.js";
import { validateTokenData } from "../auth/utils.js";
import { encode, decode, validate } from "../core/jwt.js";

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { success, error, data } = userLoginSchema.safeParse({
    email,
    password,
  });

  if (!success) {
    throw new BadRequestError("Invalid User Credentials");
  }

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    const accessTokenKey = crypto.randomBytes(64).toString("hex");
    const refreshTokenKey = crypto.randomBytes(64).toString("hex");
    const tokens = await create(user, accessTokenKey, refreshTokenKey);
    res.cookie("accessToken", tokens.accessTokenKey, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000,
    });
    res.cookie("refreshToken", tokens.refreshTokenKey, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
    });
  } else {
    throw new BadRequestError("Invalid User Credentials");
  }
});

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    throw new BadRequestError("User already Exists");
  }

  const user = await User.create({
    name,
    email,
    password,
    roles: [await getRole(RoleCode.USER)],
  });

  if (user) {
    generateToken(res, user._id);
    res.status(201);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
    });
  } else {
    throw new BadRequestError("Invalid User Credentials");
  }
});

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    throw new BadRequestError("User Not Found");
  }

  const resetToken = user.createPasswordResetToken();
  user.save();

  const resetUrl = `${req.protocol}://localhost:3000/reset-password/${resetToken}`;

  const message = `Forgot Password? Click on this this link to reset your Password: ${resetUrl}`;

  try {
    await sendEmail({
      email: user.email,
      subject: "Your Password reset token. (valid for 10mins)",
      message,
    });

    res.status(200).json({
      message: "Token Sent to email!",
    });
  } catch (error) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    user.save();
    console.log(error);

    throw new InternalServerError(
      "There was an error in sending the email. Please Try again later"
    );
  }
});

const resetPassword = asyncHandler(async (req, res) => {
  const hashedToken = crypto
    .createHash("sha256")
    .update(req.params.resetToken)
    .digest("hex");

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  });

  if (!user) {
    throw new BadRequestError("Token is invalid or has expired");
  }

  user.password = req.body.password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  user.save();

  generateToken(res, user._id);

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin,
  });
});

const logoutUser = asyncHandler(async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({
    message: "Logged Out Successfully",
  });
});

export const refreshAccessToken = asyncHandler(async (req, res) => {
  req.accessToken = req.cookies.accessToken;
  const accessTokenPayload = await decode(req.accessToken);
  validateTokenData(accessTokenPayload);
  const user = await User.findById(
    new mongoose.Types.ObjectId(accessTokenPayload.sub)
  );
  if (!user) {
    throw new BadRequestError("User not found");
  }
  req.user = user;
  const refreshTokenPayload = await validate(
    req.cookies.refreshToken,
    tokenInfo.secret
  );
  validateTokenData(refreshTokenPayload);

  // if (refreshTokenPayload.prm !== accessTokenPayload.prm) {
  //   throw new BadRequestError("Invalid refresh token")
  // }
  const keyStore = await keyStoreModel.findOne({
    client: req.user,
    primaryKey: accessTokenPayload.prm,
    secondaryKey: refreshTokenPayload.prm,
  });
  if (!keyStore) {
    throw new BadRequestError("Invalid refresh token");
  }
  await keyStoreModel.deleteOne({
    client: req.user,
    primaryKey: accessTokenPayload.prm,
    secondaryKey: refreshTokenPayload.prm,
  });

  const accessTokenKey = crypto.randomBytes(64).toString("hex");
  const refreshTokenKey = crypto.randomBytes(64).toString("hex");
  const tokens = await create(req.user, accessTokenKey, refreshTokenKey);
  // ? one methos createToken calling is missing here

  res.cookie("accessToken", tokens.accessToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000,
  });
  res.json({ message: "Access token refreshed successfully" });
});

export { loginUser, registerUser, logoutUser, forgotPassword, resetPassword };
