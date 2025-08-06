import {
  getCommentValidation,
  getThreadValidation,
} from "../validation/thread-validation.js";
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

const verifyCommentIsExist = async (commentId) => {
  commentId = validate(getCommentValidation, commentId);

  const totalCommentInDb = await prismaClient.$queryRaw`
    SELECT COUNT(*)::int AS "count"
    FROM  "comments"
    WHERE id::text = ${commentId}
  `;

  if (totalCommentInDb[0].count !== 1) {
    throw new ResponseError(404, "comment is not found");
  }

  return commentId;
};

const verifyCommentOwner = async (commentId, userId) => {
  const comment = await prismaClient.comment.findFirst({
    where: {
      id: commentId,
      owner: userId,
    },
  });

  if (!comment) {
    throw new ResponseError(
      403,
      "You do not authorized to delete this comment",
    );
  }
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

const remove = async (user, thread, comment) => {
  await verifyThreadIsExist(thread);
  comment = await verifyCommentIsExist(comment);
  await verifyCommentOwner(comment, user);

  await prismaClient.comment.update({
    where: {
      id: comment,
    },
    data: {
      is_delete: true,
    },
  });
};

export default { create, remove };
