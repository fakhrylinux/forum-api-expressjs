import { validate } from "../validation/validation.js";
import { createThreadValidation } from "../validation/thread-validation.js";
import { prismaClient } from "../application/database.js";

const create = async (user, request) => {
  const thread = validate(createThreadValidation, request);
  thread.owner = user;

  return prismaClient.thread.create({
    data: thread,
    select: {
      id: true,
      title: true,
      owner: true,
    },
  });
};

export default { create };
