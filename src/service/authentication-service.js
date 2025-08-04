import { validate } from "../validation/validation.js";
import { loginUserValidation } from "../validation/user-validation.js";
import { prismaClient } from "../application/database.js";
import { ResponseError } from "../error/response-error.js";
import * as bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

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

  const accessToken = jwt.sign(
    { id: user.id, username: user.username },
    "secret-key",
    {
      expiresIn: "30m",
    },
  );

  const refreshToken = jwt.sign(
    { id: user.id, username: user.username },
    "secret-key",
    {
      expiresIn: "30m",
    },
  );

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

export default { login };
