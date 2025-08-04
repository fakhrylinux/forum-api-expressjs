import userService from "../service/user-service.js";
import authenticationService from "../service/authentication-service.js";

const register = async (req, res, next) => {
  try {
    const result = await userService.register(req.body);
    res.status(201).json({
      status: "success",
      data: {
        addedUser: result,
      },
    });
  } catch (e) {
    next(e);
  }
};

export default { register };
