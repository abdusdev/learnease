import * as service from "../services/attendance.service.js";
import { withErrorMessage } from "../utils/httpError.js";

export const getToday = withErrorMessage(async (req, res) => {
  res.json(await service.getToday(req.params.userId));
});

export const getSummary = withErrorMessage(async (req, res) => {
  res.json(await service.getSummary(req.params.userId));
});

export const mark = withErrorMessage(async (req, res) => {
  res.json(await service.mark(req.body));
});
