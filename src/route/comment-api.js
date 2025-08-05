import express from "express";
import { authMiddleware } from "../middleware/auth-middleware.js";
import commentController from "../controller/comment-controller.js";

const commentRouter = express.Router();
commentRouter.use(authMiddleware);

commentRouter.post("/threads/:threadId/comments", commentController.create);

export { commentRouter };
