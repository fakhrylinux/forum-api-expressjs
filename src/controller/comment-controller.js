import commentService from "../service/comment-service.js";

const create = async (req, res, next) => {
  try {
    const user = req.auth.id;
    const thread = req.params.threadId;
    const result = await commentService.create(user, thread, req.body);
    res.status(201).json({
      status: "success",
      data: {
        addedComment: {
          id: result.id,
          content: result.content,
          owner: result.owner,
        },
      },
    });
  } catch (e) {
    next(e);
  }
};

export default { create };
