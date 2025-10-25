import {encode,decode,validate} from "../core/jwt.js";
import { tokenInfo } from "../../config.js";
import { InternalServerError } from "../core/CustomError.js";
export const Header = {
  API_KEY: "x-api-key",
};
export async function createToken(user, accessTokenKey, refreshTokenKey) {
  const accessToken = await encode(
    new JwtPayload(
      tokenInfo.issuer,
      tokenInfo.audience,
      user._id.toString(),
      accessTokenKey,
      tokenInfo.accessTokenValidity
    ),
    tokenInfo.secret
  );
  if (!accessToken) {
    throw new InternalServerError("Failed to generate access token");
  }
  const refreshToken = await encode(
    new JwtPayload(
      tokenInfo.issuer,
      tokenInfo.audience,
      user._id.toString(),
      refreshTokenKey,
      tokenInfo.refreshTokenValidity
    ),
    tokenInfo.secret
  );
  if (!refreshToken) {
    throw new InternalServerError("Failed to generate refresh token");
  }
  return { accessToken, refreshToken };
}

export const getAccessToken = (authorization) => {
    if (!authorization) {
        throw new BadRequestError("Authorization header is required")
    }
    if (!authorization.startsWith("Bearer ")) {
        throw new BadRequestError("Invalid authorization header")
    }
    return authorization.split(" ")[1]
};
 export const validateTokenData =(payload)=>{
    if (!payload||!payload.sub||!payload.prm || payload.iss !== tokenInfo.issuer || !payload.aud !== tokenInfo.audience || !payload.exp || !payload.iat) {
        throw new BadRequestError("Payload is required")
    }
    return true
 }