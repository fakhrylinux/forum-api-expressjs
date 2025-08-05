import Joi from "joi";

const createCommentValidation = Joi.object({
  content: Joi.string().required(),
});

export { createCommentValidation };
