import jwt from "jsonwebtoken";
import { config } from "../utils/config.js";
import { ResponseError } from "../error/response-error.js";

export const TokenManager = {
  generateAccessToken: (payload) =>
    jwt.sign(payload, config.jwt.accessTokenKey, {
      expiresIn: "30m",
      algorithm: config.jwt.algorithm,
    }),
  generateRefreshToken: (payload) =>
    jwt.sign(payload, config.jwt.refreshTokenKey, {
      expiresIn: "30m",
      algorithm: config.jwt.algorithm,
    }),
  verifyRefreshToken: (refreshToken) => {
    try {
      return jwt.verify(refreshToken, config.jwt.refreshTokenKey);
    } catch (e) {
      throw new ResponseError(400, "token manager: refresh token tidak valid");
    }
  },
};
