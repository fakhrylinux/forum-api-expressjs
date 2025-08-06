import { validate } from "../validation/validation.js";
import { createThreadValidation } from "../validation/thread-validation.js";
import { prismaClient } from "../application/database.js";
import { ResponseError } from "../error/response-error.js";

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

const get = async (threadId) => {
  const thread = await prismaClient.thread.findFirst({
    where: {
      id: threadId,
    },
    include: {
      comments: {
        include: {
          user: {
            select: {
              username: true,
            },
          },
        },
        omit: {
          thread: true,
          owner: true,
          created_at: true,
        },
      },
      user: {
        select: {
          username: true,
        },
      },
    },
    omit: {
      created_at: true,
      owner: true,
    },
  });

  if (!thread) {
    throw new ResponseError(404, "thread not found");
  }

  const comments = thread.comments.map((comment) => ({
    id: comment.id,
    username: comment.user.username,
    date: comment.updated_at,
    content: comment.is_delete ? "**komentar telah dihapus**" : comment.content,
  }));

  return {
    id: thread.id,
    title: thread.title,
    body: thread.body,
    date: thread.updated_at,
    username: thread.user.username,
    comments: comments,
  };
};

export default { create, get };
