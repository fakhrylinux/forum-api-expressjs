import Joi from "joi";

const loginUserValidation = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required(),
});

const tokenValidation = Joi.object({
  refreshToken: Joi.string().required(),
});

export { loginUserValidation, tokenValidation };
