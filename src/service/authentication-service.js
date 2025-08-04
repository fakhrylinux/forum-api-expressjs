import { validate } from "../validation/validation.js";
import { prismaClient } from "../application/database.js";
import { ResponseError } from "../error/response-error.js";
import * as bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {
  loginUserValidation,
  tokenValidation,
} from "../validation/auth-validation.js";
import { TokenManager } from "../tokenize/TokenManager.js";
import { logger } from "../application/logging.js";

const login = async (request) => {
  const loginRequest = validate(loginUserValidation, request);

  const user = await prismaClient.user.findUnique({
    where: {
      username: loginRequest.username,
    },
    select: {
      id: true,
      username: true,
      password: true,
    },
  });

  if (!user) {
    throw new ResponseError(400, "Username or password incorrect");
  }

  const isPasswordValid = await bcrypt.compare(
    loginRequest.password,
    user.password,
  );
  if (!isPasswordValid) {
    throw new ResponseError(401, "Username or password incorrect");
  }

  // const accessToken = jwt.sign(
  //   { id: user.id, username: user.username },
  //   "secret-key",
  //   {
  //     expiresIn: "30m",
  //     algorithm: "HS256",
  //   },
  // );
  //
  // const refreshToken = jwt.sign(
  //   { id: user.id, username: user.username },
  //   "secret-key",
  //   {
  //     expiresIn: "30m",
  //     algorithm: "HS256",
  //   },
  // );
  const accessToken = TokenManager.generateAccessToken({
    id: user.id,
    username: user.username,
  });

  const refreshToken = TokenManager.generateRefreshToken({
    id: user.id,
    username: user.username,
  });

  await prismaClient.authentication.create({
    data: {
      token: refreshToken,
    },
    select: {
      token: true,
    },
  });

  return {
    accessToken,
    refreshToken,
  };
};

const refreshToken = async (request) => {
  const tokenRequest = validate(tokenValidation, request);

  const tokenInDb = await prismaClient.authentication.findUnique({
    where: {
      token: tokenRequest.refreshToken,
    },
    select: {
      token: true,
    },
  });

  if (!tokenInDb) {
    throw new ResponseError(400, "database: refresh token tidak valid");
  }

  const decoded = TokenManager.verifyRefreshToken(tokenInDb.token);

  return TokenManager.generateAccessToken({
    id: decoded.id,
    username: decoded.username,
  });
};

export default { login, refreshToken };
