import threadService from "../service/thread-service.js";

const create = async (req, res, next) => {
  try {
    const user = req.auth.id;
    const result = await threadService.create(user, req.body);
    res.status(201).json({
      status: "success",
      data: {
        addedThread: {
          id: result.id,
          title: result.title,
          owner: result.owner,
        },
      },
    });
  } catch (e) {
    next(e);
  }
};

export default { create };
