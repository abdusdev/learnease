import * as service from "../services/userRecommendation.service.js";
import { withErrorMessage } from "../utils/httpError.js";

export const getAll = withErrorMessage(async (req, res) => {
  res.json(await service.getAll());
});

export const add = withErrorMessage(async (req, res) => {
  res.status(201).json(await service.add(req.body));
});

export const remove = withErrorMessage(async (req, res) => {
  res.json(await service.remove(req.params.id, req.params.userId));
});
