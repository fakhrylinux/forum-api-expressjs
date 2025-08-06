import { web } from "./application/web.js";
import { logger } from "./application/logging.js";
import { config } from "./utils/config.js";

const port = config.app.port;

web.listen(port, () => {
  logger.info(`App listening on port ${port}`);
});
