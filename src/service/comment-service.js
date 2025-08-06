import { getThreadValidation } from "../validation/thread-validation.js";
import { validate } from "../validation/validation.js";
import { prismaClient } from "../application/database.js";
import { ResponseError } from "../error/response-error.js";
import { createCommentValidation } from "../validation/comment-validation.js";

const verifyThreadIsExist = async (threadId) => {
  threadId = validate(getThreadValidation, threadId);

  const totalThreadInDb = await prismaClient.$queryRaw`
    SELECT COUNT(*)::int AS "count"
    FROM  "threads"
    WHERE id::text = ${threadId}
  `;

  if (totalThreadInDb[0].count !== 1) {
    throw new ResponseError(404, "thread is not found");
  }

  return threadId;
};
const create = async (user, thread, request) => {
  thread = await verifyThreadIsExist(thread);

  const comment = validate(createCommentValidation, request);
  comment.thread = thread;
  comment.owner = user;

  return prismaClient.comment.create({
    data: comment,
    select: {
      id: true,
      content: true,
      owner: true,
    },
  });
};

export default { create };
