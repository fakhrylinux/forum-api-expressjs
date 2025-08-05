import express from "express";
import { publicRouter } from "../route/public-api.js";
import { errorMiddleware } from "../middleware/error-middleware.js";
import { authenticationRouter } from "../route/authentications-api.js";
import { threadRouter } from "../route/threads-api.js";
import { commentRouter } from "../route/comment-api.js";

export const web = express();
web.use(express.json());

web.use(publicRouter);
web.use(authenticationRouter);
web.use(threadRouter);
web.use(commentRouter);

web.use(errorMiddleware);
