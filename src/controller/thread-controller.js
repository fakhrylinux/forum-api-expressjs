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

const get = async (req, res, next) => {
  try {
    const result = await threadService.get(req.params.threadId);
    res.status(200).json({
      status: "success",
      data: {
        thread: result,
      },
    });
  } catch (e) {
    next(e);
  }
};

export default { create, get };
