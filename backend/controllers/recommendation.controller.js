import * as service from "../services/recommendation.service.js";
import { withErrorMessage } from "../utils/httpError.js";

export const getAll = withErrorMessage(async (req, res) => {
  res.json(await service.getAll());
});
