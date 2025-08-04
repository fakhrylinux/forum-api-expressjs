import { expressjwt as jwt } from "express-jwt";

const authMiddleware = async (req, res, next) => {
  jwt({ secret: "secret-key", algorithms: ["HS256"] });
};

export { authMiddleware };
