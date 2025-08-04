import { ResponseError } from "../error/response-error.js";

const errorMiddleware = async (err, req, res, next) => {
  if (!err) {
    next();
    return;
  }

  if (err instanceof ResponseError) {
    res
      .status(err.status)
      .json({
        status: "fail",
        message: err.message,
      })
      .end();
  } else {
    res
      .status(500)
      .json({
        status: "fail",
      })
      .json({
        status: "fail",
        message: err.message,
      })
      .end();
  }

  if (err.name === "UnauthorizedError") {
    res
      .status(400)
      .json({
        status: "fail",
        message: "refresh token tidak valid",
      })
      .end();
  }
};

export { errorMiddleware };
