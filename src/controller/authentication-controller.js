import authenticationService from "../service/authentication-service.js";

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

const refreshToken = async (req, res, next) => {
  try {
    const result = await authenticationService.refreshToken(req.body);
    res.status(200).json({
      status: "success",
      data: {
        accessToken: result,
      },
    });
  } catch (e) {
    next(e);
  }
};

const logout = async (req, res, next) => {
  try {
    await authenticationService.logout(req.body);
    res.status(200).json({ status: "success" });
  } catch (e) {
    next(e);
  }
};

export default { login, refreshToken, logout };
