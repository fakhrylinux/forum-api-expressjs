import Joi from "joi";

const createThreadValidation = Joi.object({
  title: Joi.string().required().max(100),
  body: Joi.string().required(),
});

const getThreadValidation = Joi.string().required();
const getCommentValidation = Joi.string().required();

export { createThreadValidation, getThreadValidation, getCommentValidation };
