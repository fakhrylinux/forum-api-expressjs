import express from "express";
import threadController from "../controller/thread-controller.js";
import { authMiddleware } from "../middleware/auth-middleware.js";

const threadRouter = express.Router();
threadRouter.use(authMiddleware);

threadRouter.post("/threads", threadController.create);

export { threadRouter };
