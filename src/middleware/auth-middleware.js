import { expressjwt as jwt } from "express-jwt";
import { config } from "../utils/config.js";
import { ResponseError } from "../error/response-error.js";

const authMiddleware = [
  jwt({
    secret: config.jwt.accessTokenKey,
    algorithms: [config.jwt.algorithm],
    // }).unless({ path: [{ url: "/threads", methods: ["GET"] }] }),
  }).unless({ path: [{ url: /^\/threads\/.*/, methods: ["GET"] }] }),

  (err, req, res, next) => {
    if (err.name === "UnauthorizedError") {
      return res.status(401).json({
        message: "Missing authentication",
      });
    }
    next(err);
  },
];

export { authMiddleware };
