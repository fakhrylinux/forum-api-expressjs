import express from "express";
import authenticationController from "../controller/authentication-controller.js";

const authenticationRouter = express.Router();

authenticationRouter.post("/authentications", authenticationController.login);
authenticationRouter.put(
  "/authentications",
  authenticationController.refreshToken,
);
authenticationRouter.delete(
  "/authentications",
  authenticationController.logout,
);

export { authenticationRouter };
