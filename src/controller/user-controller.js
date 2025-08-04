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

const login = async (req, res, next) => {
  try {
    const result = await authenticationService.login(req.body);
    res.status(201).json({
      status: "success",
      data: {
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
      },
    });
  } catch (e) {
    next(e);
  }
};

export default { register, login };
