import Joi from "joi";

const registerUserValidation = Joi.object({
  username: Joi.string()
    .max(50)
    .pattern(new RegExp("^[\\w]+$"))
    .required()
    .messages({
      "string.pattern.base":
        "tidak dapat membuat user baru karena username mengandung karakter terlarang",
    }),
  password: Joi.string().required(),
  fullname: Joi.string().required(),
});

const loginUserValidation = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required(),
});

export { registerUserValidation, loginUserValidation };
